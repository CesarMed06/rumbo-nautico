export type Resultado = {
  aciertos: number
  total: number
  fecha: string
}

export type Ambito = 'test' | 'practica' | 'repaso' | 'simulacro' | 'historico'

export type CondicionesExamen = {
  minutos?: number
  aciertosMinimos?: number
  bloques?: { unidadId: string; maxErrores?: number }[]
}

export type Intento = {
  id: string
  fecha: string
  titulacion: string
  ambito: Ambito
  nombre: string
  unidadId?: string
  aciertos: number
  total: number
  segundos: number
  aprobado?: boolean
  preguntas: string[]
  respuestas: (number | null)[]
  condiciones?: CondicionesExamen
}

const HISTORIAL = 'nautema:historial:v2'
const HISTORIAL_ANTIGUO = 'nautema:historial:v1'
const ARCHIVO = 'nautema:historial:archivo:v1'
const MAXIMO = 1000
const MAXIMO_ARCHIVO = 3000
const VERSION_COPIA = 3
const MAXIMO_CLAVE = 200_000

// Claves que forman parte de la copia de seguridad: mejores marcas, tests y
// simulacros a medias y preguntas recientes. Todo lo demás no se toca.
const PREFIJOS_COPIA = [
  'nautema:test:',
  'nautema:simulacro:',
  'nautema:sesion:',
  'nautema:recientes:',
  'rumbo:test:',
]

function leer(clave: string): string | null {
  try {
    return localStorage.getItem(clave)
  } catch {
    return null
  }
}

function escribir(clave: string, valor: string): boolean {
  try {
    localStorage.setItem(clave, valor)
    return true
  } catch {
    return false
  }
}

function borrarClave(clave: string) {
  try {
    localStorage.removeItem(clave)
  } catch {
    return
  }
}

function clavesAlmacen(): string[] {
  try {
    const claves: string[] = []
    for (let i = 0; i < localStorage.length; i += 1) {
      const clave = localStorage.key(i)
      if (typeof clave === 'string') claves.push(clave)
    }
    return claves
  } catch {
    return []
  }
}

function ambitoValido(valor: unknown): Ambito {
  if (
    valor === 'practica' ||
    valor === 'repaso' ||
    valor === 'simulacro' ||
    valor === 'historico'
  ) {
    return valor
  }
  return 'test'
}

function normalizarIntento(item: unknown): Intento | null {
  if (!item || typeof item !== 'object') return null
  const datos = item as Record<string, unknown>
  if (
    typeof datos.aciertos !== 'number' ||
    !Number.isFinite(datos.aciertos) ||
    typeof datos.total !== 'number' ||
    !Number.isFinite(datos.total) ||
    datos.total <= 0 ||
    typeof datos.fecha !== 'string' ||
    Number.isNaN(Date.parse(datos.fecha)) ||
    !Array.isArray(datos.preguntas)
  ) {
    return null
  }
  const preguntas = datos.preguntas.filter((id): id is string => typeof id === 'string')
  const respuestasValidas = Array.isArray(datos.respuestas)
    ? datos.respuestas
        .slice(0, preguntas.length)
        .map((valor) => (typeof valor === 'number' && valor >= 0 ? Math.floor(valor) : null))
    : []
  // Si la copia trae menos respuestas que preguntas, se completan con null en
  // lugar de dejar una sesión con longitudes distintas.
  while (respuestasValidas.length < preguntas.length) respuestasValidas.push(null)
  return {
    id:
      typeof datos.id === 'string' && datos.id.length > 0
        ? datos.id
        : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    fecha: datos.fecha,
    titulacion: typeof datos.titulacion === 'string' ? datos.titulacion : 'per',
    ambito: ambitoValido(datos.ambito),
    nombre: typeof datos.nombre === 'string' ? datos.nombre : 'Intento',
    unidadId: typeof datos.unidadId === 'string' ? datos.unidadId : undefined,
    aciertos: Math.max(0, Math.min(datos.aciertos, datos.total)),
    total: datos.total,
    segundos: typeof datos.segundos === 'number' && datos.segundos >= 0 ? datos.segundos : 0,
    aprobado: typeof datos.aprobado === 'boolean' ? datos.aprobado : undefined,
    preguntas,
    respuestas: respuestasValidas,
    condiciones:
      datos.condiciones && typeof datos.condiciones === 'object'
        ? (datos.condiciones as CondicionesExamen)
        : undefined,
  }
}

export function leerResultado(clave: string): Resultado | null {
  const guardado =
    leer(`nautema:test:${clave}`) ?? (clave.startsWith('per:') ? leer(`rumbo:test:${clave.slice(4)}`) : null)
  if (!guardado) return null
  try {
    const resultado = JSON.parse(guardado) as Resultado
    if (
      !resultado ||
      typeof resultado.aciertos !== 'number' ||
      typeof resultado.total !== 'number' ||
      resultado.total <= 0
    ) {
      return null
    }
    return resultado
  } catch {
    return null
  }
}

export function guardarResultado(clave: string, resultado: Resultado) {
  if (resultado.total <= 0) return
  const anterior = leerResultado(clave)
  const nuevo = resultado.aciertos / resultado.total
  const previo = anterior ? anterior.aciertos / anterior.total : -1
  const mejora =
    !anterior ||
    nuevo > previo ||
    (nuevo === previo && resultado.total > anterior.total)
  if (mejora) {
    escribir(`nautema:test:${clave}`, JSON.stringify(resultado))
  }
}

function archivar(intentos: Intento[]) {
  if (intentos.length === 0) return
  const combinado = [...intentos, ...leerArchivo()].slice(0, MAXIMO_ARCHIVO)
  escribir(ARCHIVO, JSON.stringify(combinado))
}

export function leerHistorial(): Intento[] {
  const bruto = leer(HISTORIAL) ?? leer(HISTORIAL_ANTIGUO)
  if (!bruto) return []
  try {
    const lista = JSON.parse(bruto)
    if (!Array.isArray(lista)) return []
    return lista
      .map(normalizarIntento)
      .filter((item): item is Intento => item !== null)
      .sort((a, b) => b.fecha.localeCompare(a.fecha))
  } catch {
    return []
  }
}

export function leerArchivo(): Intento[] {
  const bruto = leer(ARCHIVO)
  if (!bruto) return []
  try {
    const lista = JSON.parse(bruto)
    if (!Array.isArray(lista)) return []
    return lista
      .map(normalizarIntento)
      .filter((item): item is Intento => item !== null)
      .sort((a, b) => b.fecha.localeCompare(a.fecha))
  } catch {
    return []
  }
}

export function leerHistorialCompleto(): Intento[] {
  const mapa = new Map<string, Intento>()
  for (const intento of [...leerHistorial(), ...leerArchivo()]) {
    if (!mapa.has(intento.id)) mapa.set(intento.id, intento)
  }
  return Array.from(mapa.values()).sort((a, b) => b.fecha.localeCompare(a.fecha))
}

export function registrarIntento(datos: Omit<Intento, 'id' | 'fecha'>): Intento {
  const intento: Intento = {
    ...datos,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    fecha: new Date().toISOString(),
  }
  const historial = [intento, ...leerHistorial()]
  if (historial.length > MAXIMO) {
    archivar(historial.slice(MAXIMO))
    historial.length = MAXIMO
  }
  if (!escribir(HISTORIAL, JSON.stringify(historial))) {
    if (!escribir(HISTORIAL, JSON.stringify(historial.slice(0, 100)))) {
      return intento
    }
  }
  return intento
}

export function borrarHistorial() {
  borrarClave(HISTORIAL)
  borrarClave(HISTORIAL_ANTIGUO)
}

export function borrarTodoProgreso() {
  borrarClave(HISTORIAL)
  borrarClave(HISTORIAL_ANTIGUO)
  borrarClave(ARCHIVO)
  for (const clave of clavesAlmacen()) {
    if (PREFIJOS_COPIA.some((prefijo) => clave.startsWith(prefijo))) {
      borrarClave(clave)
    }
  }
}

function leerAlmacen(): Record<string, string> {
  const datos: Record<string, string> = {}
  for (const clave of clavesAlmacen()) {
    if (!PREFIJOS_COPIA.some((prefijo) => clave.startsWith(prefijo))) continue
    const valor = leer(clave)
    if (typeof valor === 'string' && valor.length <= MAXIMO_CLAVE) {
      datos[clave] = valor
    }
  }
  return datos
}

export function exportarHistorial(): string {
  return JSON.stringify(
    {
      version: VERSION_COPIA,
      exportado: new Date().toISOString(),
      intentos: leerHistorial(),
      archivados: leerArchivo(),
      almacen: leerAlmacen(),
    },
    null,
    2
  )
}

type ResultadoImportacion = {
  importados: number
  total: number
  archivados: number
  claves: number
}

function listaDeIntentos(valor: unknown): Intento[] {
  if (!Array.isArray(valor)) return []
  return valor.map(normalizarIntento).filter((item): item is Intento => item !== null)
}

function combinar(actuales: Intento[], nuevos: Intento[], maximo: number): Intento[] {
  const mapa = new Map(actuales.map((intento) => [intento.id, intento]))
  for (const intento of nuevos) {
    if (!mapa.has(intento.id)) mapa.set(intento.id, intento)
  }
  return Array.from(mapa.values())
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .slice(0, maximo)
}

export function importarHistorial(texto: string): ResultadoImportacion {
  let datos: unknown
  try {
    datos = JSON.parse(texto)
  } catch {
    throw new Error('El archivo no es un JSON válido.')
  }

  if (Array.isArray(datos)) {
    const validos = listaDeIntentos(datos)
    if (validos.length === 0) throw new Error('El archivo no tiene intentos válidos.')
    const combinado = combinar(leerHistorial(), validos, MAXIMO)
    if (!escribir(HISTORIAL, JSON.stringify(combinado))) {
      throw new Error('No se pudo guardar el historial importado en este dispositivo.')
    }
    return { importados: validos.length, total: combinado.length, archivados: 0, claves: 0 }
  }

  if (!datos || typeof datos !== 'object') {
    throw new Error('El archivo no contiene una copia de seguridad de NAUTEMA.')
  }

  const copia = datos as {
    version?: unknown
    intentos?: unknown
    archivados?: unknown
    almacen?: unknown
  }

  const version = copia.version
  if (version !== undefined) {
    if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) {
      throw new Error('La copia no indica una versión de formato válida.')
    }
    if (version > VERSION_COPIA) {
      throw new Error(
        `La copia es de un formato más nuevo (versión ${version}) que esta versión de NAUTEMA (versión ${VERSION_COPIA}). Actualiza la web antes de restaurarla.`
      )
    }
  }

  const intentos = listaDeIntentos(copia.intentos)
  const archivados = listaDeIntentos(copia.archivados)
  const almacen =
    copia.almacen && typeof copia.almacen === 'object'
      ? (copia.almacen as Record<string, unknown>)
      : {}

  if (intentos.length === 0 && archivados.length === 0 && Object.keys(almacen).length === 0) {
    throw new Error('El archivo no contiene datos de NAUTEMA que se puedan restaurar.')
  }

  const combinado = combinar(leerHistorial(), intentos, MAXIMO)
  if (intentos.length > 0 && !escribir(HISTORIAL, JSON.stringify(combinado))) {
    throw new Error('No se pudo guardar el historial importado en este dispositivo.')
  }

  let archivadosRestaurados = 0
  if (archivados.length > 0) {
    const combinadoArchivo = combinar(leerArchivo(), archivados, MAXIMO_ARCHIVO)
    if (!escribir(ARCHIVO, JSON.stringify(combinadoArchivo))) {
      throw new Error('No se pudo guardar el historial archivado en este dispositivo.')
    }
    archivadosRestaurados = archivados.length
  }

  // Las marcas y sesiones se restauran solo si esa clave no existe ya en este
  // dispositivo: una copia antigua nunca debe pisar datos más recientes.
  let claves = 0
  for (const [clave, valor] of Object.entries(almacen)) {
    if (!PREFIJOS_COPIA.some((prefijo) => clave.startsWith(prefijo))) continue
    if (typeof valor !== 'string' || valor.length > MAXIMO_CLAVE) continue
    try {
      JSON.parse(valor)
    } catch {
      continue
    }
    if (leer(clave) !== null) continue
    if (escribir(clave, valor)) claves += 1
  }

  return {
    importados: intentos.length,
    total: combinado.length,
    archivados: archivadosRestaurados,
    claves,
  }
}
