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
    typeof datos.total !== 'number' ||
    datos.total <= 0 ||
    typeof datos.fecha !== 'string' ||
    !Array.isArray(datos.preguntas)
  ) {
    return null
  }
  const respuestas = Array.isArray(datos.respuestas)
    ? datos.respuestas.map((valor) => (typeof valor === 'number' ? valor : null))
    : []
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
    preguntas: datos.preguntas.filter((id): id is string => typeof id === 'string'),
    respuestas,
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
  const bruto = leer(ARCHIVO)
  let anteriores: Intento[] = []
  if (bruto) {
    try {
      const lista = JSON.parse(bruto)
      if (Array.isArray(lista)) {
        anteriores = lista.map(normalizarIntento).filter((item): item is Intento => item !== null)
      }
    } catch {
      anteriores = []
    }
  }
  const combinado = [...intentos, ...anteriores].slice(0, MAXIMO_ARCHIVO)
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
  const prefijos = [
    'nautema:test:',
    'nautema:simulacro:',
    'nautema:sesion:',
    'nautema:recientes:',
    'rumbo:test:',
  ]
  try {
    for (const clave of Object.keys(localStorage)) {
      if (prefijos.some((prefijo) => clave.startsWith(prefijo))) {
        localStorage.removeItem(clave)
      }
    }
  } catch {
    return
  }
}

export function exportarHistorial(): string {
  return JSON.stringify(
    {
      version: 2,
      exportado: new Date().toISOString(),
      intentos: leerHistorial(),
    },
    null,
    2
  )
}

export function importarHistorial(texto: string): { importados: number; total: number } {
  let datos: unknown
  try {
    datos = JSON.parse(texto)
  } catch {
    throw new Error('El archivo no es un JSON válido.')
  }
  const lista =
    Array.isArray(datos) ? datos : (datos as { intentos?: unknown })?.intentos
  if (!Array.isArray(lista)) {
    throw new Error('El archivo no contiene un historial de NAUTEMA.')
  }
  const validos = lista
    .map(normalizarIntento)
    .filter((item): item is Intento => item !== null)
  if (validos.length === 0) {
    throw new Error('El archivo no tiene intentos válidos.')
  }
  const mapa = new Map(leerHistorial().map((intento) => [intento.id, intento]))
  for (const intento of validos) {
    if (!mapa.has(intento.id)) mapa.set(intento.id, intento)
  }
  const combinado = Array.from(mapa.values())
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .slice(0, MAXIMO)
  if (!escribir(HISTORIAL, JSON.stringify(combinado))) {
    throw new Error('No se pudo guardar el historial importado en este dispositivo.')
  }
  return { importados: validos.length, total: combinado.length }
}
