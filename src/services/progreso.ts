export type Resultado = {
  aciertos: number
  total: number
  fecha: string
}

export type Ambito = 'test' | 'practica' | 'simulacro' | 'historico'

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
}

const HISTORIAL = 'nautema:historial:v1'
const MAXIMO = 300

export function leerResultado(clave: string): Resultado | null {
  const guardado =
    localStorage.getItem(`nautema:test:${clave}`) ??
    (clave.startsWith('per:') ? localStorage.getItem(`rumbo:test:${clave.slice(4)}`) : null)
  if (!guardado) return null
  try {
    const resultado = JSON.parse(guardado) as Resultado
    if (!resultado || typeof resultado.aciertos !== 'number') return null
    return resultado
  } catch {
    return null
  }
}

export function guardarResultado(clave: string, resultado: Resultado) {
  const anterior = leerResultado(clave)
  const nuevo = resultado.aciertos / resultado.total
  if (!anterior || nuevo > anterior.aciertos / anterior.total) {
    try {
      localStorage.setItem(`nautema:test:${clave}`, JSON.stringify(resultado))
    } catch {
      return
    }
  }
}

export function leerHistorial(): Intento[] {
  const bruto = localStorage.getItem(HISTORIAL)
  if (!bruto) return []
  try {
    const lista = JSON.parse(bruto)
    if (!Array.isArray(lista)) return []
    return lista.filter(
      (item): item is Intento =>
        Boolean(item) &&
        typeof item.aciertos === 'number' &&
        typeof item.total === 'number' &&
        typeof item.fecha === 'string' &&
        Array.isArray(item.preguntas)
    )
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
  const historial = [intento, ...leerHistorial()].slice(0, MAXIMO)
  try {
    localStorage.setItem(HISTORIAL, JSON.stringify(historial))
  } catch {
    try {
      localStorage.setItem(HISTORIAL, JSON.stringify(historial.slice(0, 50)))
    } catch {
      return intento
    }
  }
  return intento
}

export function borrarHistorial() {
  localStorage.removeItem(HISTORIAL)
}
