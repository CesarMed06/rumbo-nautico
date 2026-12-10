import datos from './generadas.json'
import type { Pregunta } from './tipos'

type Generada = {
  id: string
  unidadId: string
  enunciado: string
  opciones: string[]
  correcta: number
  explicaciones: string[]
  explicacion: string
  fuente: string
}

type Archivo = {
  version?: number
  actualizado?: string | null
  preguntas?: Generada[]
}

const archivo = datos as Archivo

// Las preguntas generadas se cargan desde JSON para que el motor pueda
// publicarlas sin recompilar el banco escrito a mano.
export const preguntasGeneradas: { unidadId: string; pregunta: Pregunta }[] = (
  Array.isArray(archivo.preguntas) ? archivo.preguntas : []
)
  .filter(
    (pregunta) =>
      typeof pregunta?.id === 'string' &&
      typeof pregunta.unidadId === 'string' &&
      Array.isArray(pregunta.opciones) &&
      pregunta.opciones.length === 4 &&
      Number.isInteger(pregunta.correcta) &&
      Array.isArray(pregunta.explicaciones) &&
      pregunta.explicaciones.length === 4
  )
  .map(({ unidadId, ...pregunta }) => ({
    unidadId,
    pregunta: {
      id: pregunta.id,
      enunciado: pregunta.enunciado,
      opciones: pregunta.opciones,
      correcta: pregunta.correcta,
      explicaciones: pregunta.explicaciones,
      explicacion: pregunta.explicacion,
      fuente: pregunta.fuente,
    },
  }))

export const actualizadoGeneradas: string | null = archivo.actualizado ?? null
