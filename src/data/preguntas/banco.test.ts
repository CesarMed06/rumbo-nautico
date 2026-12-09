import { describe, expect, it } from 'vitest'
import { todasLasPreguntas, totalPreguntas } from './index'
import { TOTAL_PREGUNTAS } from './contador'
import { mezclarOpciones } from '../../services/tests'

describe('banco de preguntas', () => {
  it('tiene al menos 179 preguntas y el contador de la portada coincide', () => {
    expect(totalPreguntas).toBe(todasLasPreguntas.length)
    expect(totalPreguntas).toBeGreaterThanOrEqual(179)
    expect(TOTAL_PREGUNTAS).toBe(totalPreguntas)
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

  it('la pregunta de seguridad s3-3 deja la costa a barlovento como respuesta correcta', () => {
    const pregunta = todasLasPreguntas.find((item) => item.id === 's3-3')
    expect(pregunta).toBeDefined()
    expect(pregunta?.opciones[pregunta.correcta]).toBe('A barlovento')
    expect(pregunta?.explicaciones[pregunta.correcta]).toContain('sopla desde tierra')
  })

  it('n25 distingue la caña de los brazos del ancla', () => {
    const ancla = todasLasPreguntas.find((item) => item.id === 'n25')
    expect(ancla).toBeDefined()
    const brazos = ancla!.opciones.findIndex((opcion) => opcion.startsWith('El brazo'))
    expect(brazos).toBeGreaterThanOrEqual(0)
    expect(ancla!.explicaciones[brazos]).toContain('brazos salen de la cruz')
    expect(ancla!.explicaciones[brazos]).not.toContain('brazo del ancla es la caña')
    expect(ancla!.explicacion).toContain('la caña va del arganeo a la cruz')
  })

  it('mantiene corregidas la sentina y la longitud de fondeo', () => {
    const sentina = todasLasPreguntas.find((item) => item.id === 'n24')
    expect(sentina?.explicacion).toContain('bombas de achique')
    expect(sentina?.explicacion).not.toContain('se vacía al exterior por los grifos de fondo')

    const fondeo = todasLasPreguntas.find((item) => item.id === 'a2-x04')
    expect(fondeo).toBeDefined()
    expect(fondeo!.opciones[fondeo!.correcta]).toContain('con cabo, más')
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
