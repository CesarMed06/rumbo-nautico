import { describe, expect, it } from 'vitest'
import { todasLasPreguntas, totalPreguntas } from './index'
import { mezclarOpciones } from '../../services/tests'

describe('banco de preguntas', () => {
  it('tiene al menos 222 preguntas', () => {
    expect(totalPreguntas).toBe(todasLasPreguntas.length)
    expect(totalPreguntas).toBeGreaterThanOrEqual(222)
  })

  it('no repite identificadores', () => {
    const ids = todasLasPreguntas.map((pregunta) => pregunta.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('cada pregunta tiene cuatro opciones, cuatro explicaciones y una correcta válida', () => {
    for (const pregunta of todasLasPreguntas) {
      expect(pregunta.opciones).toHaveLength(4)
      expect(pregunta.explicaciones).toHaveLength(4)
      expect(pregunta.correcta).toBeGreaterThanOrEqual(0)
      expect(pregunta.correcta).toBeLessThan(4)
      expect(pregunta.explicacion.trim().length).toBeGreaterThan(0)
      expect(pregunta.fuente.trim().length).toBeGreaterThan(0)
      for (const opcion of pregunta.opciones) {
        expect(opcion.trim().length).toBeGreaterThan(0)
      }
      for (const explicacion of pregunta.explicaciones) {
        expect(explicacion.trim().length).toBeGreaterThan(0)
      }
    }
  })

  it('al mezclar opciones la respuesta correcta y su explicación siguen juntas', () => {
    for (const pregunta of todasLasPreguntas.slice(0, 40)) {
      const mezclada = mezclarOpciones(pregunta)
      expect(mezclada.opciones[mezclada.correcta]).toBe(pregunta.opciones[pregunta.correcta])
      expect(mezclada.explicaciones[mezclada.correcta]).toBe(
        pregunta.explicaciones[pregunta.correcta]
      )
    }
  })
})
