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

export function prepararPreguntas(base: Pregunta[], cuantas: number, mezclar: boolean): Pregunta[] {
  if (!mezclar) return base.slice(0, cuantas)
  return barajar(base).slice(0, cuantas).map(mezclarOpciones)
}
