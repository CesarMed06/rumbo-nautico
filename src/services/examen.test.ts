import { describe, expect, it } from 'vitest'
import { examenDe, examenes } from '../data/examenes'
import { preguntasPorUnidad } from '../data/preguntas'
import { corregirExamen, generarExamen } from './examen'
import type { PreguntaExamen } from './examen'

function fallar(
  preguntas: PreguntaExamen[],
  respuestas: (number | null)[],
  unidadId: string,
  cuantos: number
) {
  let restantes = cuantos
  preguntas.forEach((pregunta, indice) => {
    if (pregunta.unidadId === unidadId && restantes > 0) {
      respuestas[indice] = (pregunta.correcta + 1) % 4
      restantes -= 1
    }
  })
  return respuestas
}

describe('configuración de los exámenes', () => {
  it('el PER tiene 45 preguntas, 90 minutos y 32 aciertos mínimos', () => {
    const per = examenDe('per')
    expect(per).toBeDefined()
    expect(per?.bloques.reduce((suma, bloque) => suma + bloque.preguntas, 0)).toBe(45)
    expect(per?.minutos).toBe(90)
    expect(per?.aciertosMinimos).toBe(32)
  })

  it('el PNB tiene 27 preguntas, 45 minutos y 17 aciertos mínimos', () => {
    const pnb = examenDe('pnb')
    expect(pnb?.bloques.reduce((suma, bloque) => suma + bloque.preguntas, 0)).toBe(27)
    expect(pnb?.minutos).toBe(45)
    expect(pnb?.aciertosMinimos).toBe(17)
  })

  it('el PER reducido tiene 18 preguntas y 45 minutos', () => {
    const reducido = examenDe('per-reducido')
    expect(reducido?.bloques.reduce((suma, bloque) => suma + bloque.preguntas, 0)).toBe(18)
    expect(reducido?.minutos).toBe(45)
    expect(reducido?.aciertosMinimos).toBe(15)
  })

  it('cada bloque tiene preguntas suficientes en el banco', () => {
    for (const examen of examenes) {
      for (const bloque of examen.bloques) {
        const banco = preguntasPorUnidad[bloque.unidadId] ?? []
        expect(banco.length).toBeGreaterThanOrEqual(bloque.preguntas)
      }
    }
  })
})

describe('generarExamen', () => {
  it('respeta la distribución y no repite preguntas', () => {
    for (const examen of examenes) {
      const preguntas = generarExamen(examen)
      const total = examen.bloques.reduce((suma, bloque) => suma + bloque.preguntas, 0)
      expect(preguntas).toHaveLength(total)
      expect(new Set(preguntas.map((pregunta) => pregunta.id)).size).toBe(total)

      for (const bloque of examen.bloques) {
        const deBloque = preguntas.filter((pregunta) => pregunta.unidadId === bloque.unidadId)
        expect(deBloque).toHaveLength(bloque.preguntas)
      }
    }
  })

  it('cada pregunta generada conserva una respuesta correcta válida', () => {
    for (const pregunta of generarExamen(examenDe('per')!)) {
      expect(pregunta.correcta).toBeGreaterThanOrEqual(0)
      expect(pregunta.correcta).toBeLessThan(pregunta.opciones.length)
      expect(pregunta.opciones).toHaveLength(4)
      expect(pregunta.explicaciones).toHaveLength(4)
    }
  })
})

describe('corregirExamen', () => {
  const examen = examenDe('per')!

  it('suspende si no se llega a los aciertos mínimos', () => {
    const preguntas = generarExamen(examen)
    const resultado = corregirExamen(examen, preguntas, preguntas.map(() => null))
    expect(resultado.aciertos).toBe(0)
    expect(resultado.aprobado).toBe(false)
    expect(resultado.motivos.length).toBeGreaterThan(0)
  })

  it('aprueba con 32 aciertos si no se pasa de fallos por bloque', () => {
    const preguntas = generarExamen(examen)
    const respuestas = preguntas.map((pregunta) => pregunta.correcta)
    fallar(preguntas, respuestas, 'balizamiento', 2)
    fallar(preguntas, respuestas, 'carta-navegacion', 2)
    fallar(preguntas, respuestas, 'ripa', 5)
    fallar(preguntas, respuestas, 'nomenclatura', 4)

    const resultado = corregirExamen(examen, preguntas, respuestas)
    expect(resultado.aciertos).toBe(32)
    expect(resultado.motivos).toEqual([])
    expect(resultado.aprobado).toBe(true)
  })

  it('suspende aunque haya aciertos de sobra si se supera el límite de un bloque', () => {
    const preguntas = generarExamen(examen)
    const respuestas = preguntas.map((pregunta) => pregunta.correcta)
    fallar(preguntas, respuestas, 'ripa', 6)

    const resultado = corregirExamen(examen, preguntas, respuestas)
    expect(resultado.aciertos).toBe(39)
    expect(resultado.aprobado).toBe(false)
    expect(resultado.motivos.some((motivo) => motivo.includes('Reglamento'))).toBe(true)
  })
})
