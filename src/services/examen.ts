import type { Pregunta } from '../data/preguntas/tipos'
import { preguntasPorUnidad } from '../data/preguntas'
import type { ExamenOficial } from '../data/examenes'
import { barajar, mezclarOpciones } from './tests'

export type PreguntaExamen = Pregunta & { unidadId: string }

export type ResultadoBloque = {
  unidadId: string
  nombre: string
  total: number
  fallos: number
  maxErrores?: number
}

export type ResultadoExamen = {
  aciertos: number
  total: number
  aprobado: boolean
  motivos: string[]
  bloques: ResultadoBloque[]
}

export function generarExamen(examen: ExamenOficial): PreguntaExamen[] {
  const elegidas: PreguntaExamen[] = []
  for (const bloque of examen.bloques) {
    const banco = barajar(preguntasPorUnidad[bloque.unidadId] ?? [])
    const seleccion = banco.slice(0, bloque.preguntas)
    elegidas.push(...seleccion.map((p) => ({ ...mezclarOpciones(p), unidadId: bloque.unidadId })))
  }
  return barajar(elegidas)
}

export function corregirExamen(
  examen: ExamenOficial,
  preguntas: PreguntaExamen[],
  respuestas: (number | null)[]
): ResultadoExamen {
  let aciertos = 0
  const fallosPorUnidad = new Map<string, number>()

  preguntas.forEach((pregunta, i) => {
    if (respuestas[i] === pregunta.correcta) aciertos += 1
    else fallosPorUnidad.set(pregunta.unidadId, (fallosPorUnidad.get(pregunta.unidadId) ?? 0) + 1)
  })

  const bloques: ResultadoBloque[] = examen.bloques.map((bloque) => ({
    unidadId: bloque.unidadId,
    nombre: bloque.nombre,
    total: bloque.preguntas,
    fallos: fallosPorUnidad.get(bloque.unidadId) ?? 0,
    maxErrores: bloque.maxErrores,
  }))

  const motivos: string[] = []
  if (aciertos < examen.aciertosMinimos) {
    const faltan = examen.aciertosMinimos - aciertos
    motivos.push(
      `Faltan ${faltan} ${faltan === 1 ? 'acierto' : 'aciertos'} para llegar a ${examen.aciertosMinimos}.`
    )
  }
  for (const bloque of bloques) {
    if (bloque.maxErrores !== undefined && bloque.fallos > bloque.maxErrores) {
      motivos.push(
        `${bloque.nombre}: ${bloque.fallos} fallos, y el máximo es ${bloque.maxErrores}.`
      )
    }
  }

  return {
    aciertos,
    total: preguntas.length,
    aprobado: motivos.length === 0,
    motivos,
    bloques,
  }
}
