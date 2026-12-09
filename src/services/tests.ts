import type { Pregunta } from '../data/preguntas/tipos'

export function barajar<T>(lista: T[]): T[] {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temporal = copia[i]
    copia[i] = copia[j]
    copia[j] = temporal
  }
  return copia
}

export function mezclarOpciones(pregunta: Pregunta): Pregunta {
  const orden = barajar(pregunta.opciones.map((_, i) => i))
  return {
    ...pregunta,
    opciones: orden.map((i) => pregunta.opciones[i]),
    explicaciones: orden.map((i) => pregunta.explicaciones[i]),
    correcta: orden.indexOf(pregunta.correcta),
  }
}

export function esPreguntaValida(valor: unknown): valor is Pregunta {
  if (!valor || typeof valor !== 'object') return false
  const pregunta = valor as Record<string, unknown>
  return (
    typeof pregunta.id === 'string' &&
    pregunta.id.length > 0 &&
    typeof pregunta.enunciado === 'string' &&
    Array.isArray(pregunta.opciones) &&
    pregunta.opciones.length === 4 &&
    pregunta.opciones.every((opcion) => typeof opcion === 'string') &&
    Array.isArray(pregunta.explicaciones) &&
    pregunta.explicaciones.length === 4 &&
    pregunta.explicaciones.every((explicacion) => typeof explicacion === 'string') &&
    typeof pregunta.correcta === 'number' &&
    Number.isInteger(pregunta.correcta) &&
    pregunta.correcta >= 0 &&
    pregunta.correcta < pregunta.opciones.length &&
    typeof pregunta.explicacion === 'string' &&
    typeof pregunta.fuente === 'string'
  )
}

export function prepararPreguntas(base: Pregunta[], cuantas: number, mezclar: boolean): Pregunta[] {
  if (!mezclar) return base.slice(0, cuantas)
  return barajar(base).slice(0, cuantas).map(mezclarOpciones)
}

const RECIENTES = 'nautema:recientes:v1'
const MAXIMO_RECIENTES = 80

export function leerRecientes(): string[] {
  let bruto: string | null = null
  try {
    bruto = localStorage.getItem(RECIENTES)
  } catch {
    return []
  }
  if (!bruto) return []
  try {
    const lista = JSON.parse(bruto)
    return Array.isArray(lista) ? lista.filter((id): id is string => typeof id === 'string') : []
  } catch {
    return []
  }
}

export function recordarVistas(ids: string[]) {
  const vistas = Array.from(new Set([...ids, ...leerRecientes()])).slice(0, MAXIMO_RECIENTES)
  try {
    localStorage.setItem(RECIENTES, JSON.stringify(vistas))
  } catch {
    return
  }
}

export function borrarRecientes() {
  try {
    localStorage.removeItem(RECIENTES)
  } catch {
    return
  }
}
