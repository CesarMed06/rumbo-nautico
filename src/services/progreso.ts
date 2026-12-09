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
const MAXIMO_CLAVES_COPIA = 200
const MAXIMO_POR_INTENTO = 200
const MAXIMO_SEGUNDOS = 86_400
const MAXIMO_ID = 64
const MINIMO_FECHA = Date.parse('2000-01-01T00:00:00.000Z')
const MARGEN_FUTURO = 24 * 60 * 60 * 1000

// Claves que forman parte de la copia de seguridad: mejores marcas, tests y
// simulacros a medias y preguntas recientes. Todo lo demás no se toca.
const PREFIJOS_COPIA = [
  'nautema:test:',
  'nautema:simulacro:',
  'nautema:sesion:',
  'nautema:recientes:',
  'nautema:favoritos:',
  'nautema:repaso:',
  'nautema:plan:',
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

function enteroEnRango(valor: unknown, minimo: number, maximo: number): number | null {
  if (typeof valor !== 'number' || !Number.isInteger(valor)) return null
  return valor >= minimo && valor <= maximo ? valor : null
}

function textoBreve(valor: unknown, maximo: number): string | null {
  if (typeof valor !== 'string') return null
  const limpio = valor.trim()
  if (limpio.length === 0 || limpio.length > maximo) return null
  return limpio
}

function normalizarCondiciones(valor: unknown): CondicionesExamen | undefined {
  if (!valor || typeof valor !== 'object' || Array.isArray(valor)) return undefined
  const datos = valor as Record<string, unknown>
  const condiciones: CondicionesExamen = {}
  const minutos = enteroEnRango(datos.minutos, 0, 600)
  if (minutos !== null) condiciones.minutos = minutos
  const aciertosMinimos = enteroEnRango(datos.aciertosMinimos, 0, MAXIMO_POR_INTENTO)
  if (aciertosMinimos !== null) condiciones.aciertosMinimos = aciertosMinimos
  if (Array.isArray(datos.bloques)) {
    const bloques = datos.bloques
      .slice(0, 20)
      .map((bloque) => {
        if (!bloque || typeof bloque !== 'object') return null
        const datosBloque = bloque as Record<string, unknown>
        const unidadId = textoBreve(datosBloque.unidadId, 40)
        if (!unidadId) return null
        const maxErrores = enteroEnRango(datosBloque.maxErrores, 0, MAXIMO_POR_INTENTO)
        return maxErrores === null ? { unidadId } : { unidadId, maxErrores }
      })
      .filter((bloque): bloque is { unidadId: string; maxErrores?: number } => bloque !== null)
    if (bloques.length > 0) condiciones.bloques = bloques
  }
  return Object.keys(condiciones).length > 0 ? condiciones : undefined
}

function normalizarIntento(item: unknown): Intento | null {
  if (!item || typeof item !== 'object') return null
  const datos = item as Record<string, unknown>

  const total = enteroEnRango(datos.total, 1, MAXIMO_POR_INTENTO)
  if (total === null) return null
  const aciertos = enteroEnRango(datos.aciertos, 0, total)
  if (aciertos === null) return null

  if (typeof datos.fecha !== 'string') return null
  const fecha = Date.parse(datos.fecha)
  if (!Number.isFinite(fecha) || fecha < MINIMO_FECHA || fecha > Date.now() + MARGEN_FUTURO) {
    return null
  }

  const segundosBrutos = datos.segundos
  const segundos =
    segundosBrutos === undefined ? 0 : enteroEnRango(segundosBrutos, 0, MAXIMO_SEGUNDOS)
  if (segundos === null) return null

  if (!Array.isArray(datos.preguntas) || datos.preguntas.length > total) return null
  const preguntas: string[] = []
  for (const valor of datos.preguntas) {
    const id = textoBreve(valor, MAXIMO_ID)
    if (!id) return null
    preguntas.push(id)
  }

  const respuestas: (number | null)[] = []
  const guardadas = Array.isArray(datos.respuestas)
    ? datos.respuestas.slice(0, preguntas.length)
    : []
  for (const valor of guardadas) {
    if (valor === null || valor === undefined) {
      respuestas.push(null)
      continue
    }
    const indice = enteroEnRango(valor, 0, 3)
    if (indice === null) return null
    respuestas.push(indice)
  }
  while (respuestas.length < preguntas.length) respuestas.push(null)

  return {
    id:
      textoBreve(datos.id, MAXIMO_ID) ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    fecha: datos.fecha,
    titulacion: textoBreve(datos.titulacion, 20) ?? 'per',
    ambito: ambitoValido(datos.ambito),
    nombre: textoBreve(datos.nombre, 120) ?? 'Intento',
    unidadId: textoBreve(datos.unidadId, 40) ?? undefined,
    aciertos,
    total,
    segundos,
    aprobado: typeof datos.aprobado === 'boolean' ? datos.aprobado : undefined,
    preguntas,
    respuestas,
    condiciones: normalizarCondiciones(datos.condiciones),
  }
}

export function leerResultado(clave: string): Resultado | null {
  const guardado =
    leer(`nautema:test:${clave}`) ?? (clave.startsWith('per:') ? leer(`rumbo:test:${clave.slice(4)}`) : null)
  if (!guardado) return null
  try {
    const resultado = JSON.parse(guardado) as Record<string, unknown>
    const total = enteroEnRango(resultado.total, 1, MAXIMO_POR_INTENTO)
    if (total === null) return null
    const aciertos = enteroEnRango(resultado.aciertos, 0, total)
    if (aciertos === null) return null
    if (typeof resultado.fecha !== 'string' || resultado.fecha.length === 0) return null
    return { aciertos, total, fecha: resultado.fecha }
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

function aplicarCambios(cambios: { clave: string; valor: string }[]): boolean {
  const previos = cambios.map(({ clave }) => [clave, leer(clave)] as const)
  for (let i = 0; i < cambios.length; i += 1) {
    if (escribir(cambios[i].clave, cambios[i].valor)) continue
    for (let j = i; j >= 0; j -= 1) {
      const [clave, anterior] = previos[j]
      if (anterior === null) borrarClave(clave)
      else escribir(clave, anterior)
    }
    return false
  }
  return true
}

export function importarHistorial(texto: string): ResultadoImportacion {
  let datos: unknown
  try {
    datos = JSON.parse(texto)
  } catch {
    throw new Error('El archivo no es un JSON válido.')
  }

  if (Array.isArray(datos)) {
    const validos = listaDeIntentos(datos.slice(0, MAXIMO))
    if (validos.length === 0) throw new Error('El archivo no tiene intentos válidos.')
    const combinado = combinar(leerHistorial(), validos, MAXIMO)
    if (!aplicarCambios([{ clave: HISTORIAL, valor: JSON.stringify(combinado) }])) {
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

  const intentos = listaDeIntentos(copia.intentos).slice(0, MAXIMO)
  const archivados = listaDeIntentos(copia.archivados).slice(0, MAXIMO_ARCHIVO)
  const almacen =
    copia.almacen && typeof copia.almacen === 'object' && !Array.isArray(copia.almacen)
      ? (copia.almacen as Record<string, unknown>)
      : {}

  if (intentos.length === 0 && archivados.length === 0 && Object.keys(almacen).length === 0) {
    throw new Error('El archivo no contiene datos de NAUTEMA que se puedan restaurar.')
  }

  const cambios: { clave: string; valor: string }[] = []
  let total = leerHistorial().length

  if (intentos.length > 0) {
    const combinado = combinar(leerHistorial(), intentos, MAXIMO)
    total = combinado.length
    cambios.push({ clave: HISTORIAL, valor: JSON.stringify(combinado) })
  }

  if (archivados.length > 0) {
    const combinadoArchivo = combinar(leerArchivo(), archivados, MAXIMO_ARCHIVO)
    cambios.push({ clave: ARCHIVO, valor: JSON.stringify(combinadoArchivo) })
  }

  // Las marcas y sesiones se restauran solo si esa clave no existe ya en este
  // dispositivo: una copia antigua nunca debe pisar datos más recientes.
  for (const [clave, valor] of Object.entries(almacen).slice(0, MAXIMO_CLAVES_COPIA)) {
    if (clave.length > 200) continue
    if (!PREFIJOS_COPIA.some((prefijo) => clave.startsWith(prefijo))) continue
    if (typeof valor !== 'string' || valor.length > MAXIMO_CLAVE) continue
    try {
      JSON.parse(valor)
    } catch {
      continue
    }
    if (leer(clave) !== null) continue
    cambios.push({ clave, valor })
  }

  if (!aplicarCambios(cambios)) {
    throw new Error(
      'No se pudo guardar la copia completa. No se ha modificado nada en este dispositivo.'
    )
  }

  return {
    importados: intentos.length,
    total,
    archivados: archivados.length,
    claves: cambios.filter(({ clave }) => !clave.startsWith('nautema:historial:')).length,
  }
}
