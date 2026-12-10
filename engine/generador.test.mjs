import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { TARJETAS, tarjetaPorId } from './conocimiento.mjs'
import { construirPregunta, generarLote, similitud } from './generador.mjs'
import { semillaDe } from './lib/aleatorio.mjs'

const MAPA = JSON.parse(readFileSync('analisis/mapa-conceptos.json', 'utf8'))

describe('generador determinista', () => {
  it('genera la misma pregunta con la misma semilla', () => {
    const tarjeta = tarjetaPorId('distancia-velocidad-tiempo')
    const semilla = semillaDe('prueba|distancia|0')
    const una = construirPregunta(tarjeta, semilla, '2026-12-10T00:00:00.000Z')
    const otra = construirPregunta(tarjeta, semilla, '2026-12-10T00:00:00.000Z')
    expect(una).toEqual(otra)
  })

  it('siempre da cuatro opciones únicas y una correcta', () => {
    for (const tarjeta of TARJETAS) {
      for (let indice = 0; indice < 25; indice += 1) {
        const pregunta = construirPregunta(tarjeta, semillaDe(`${tarjeta.id}|${indice}`))
        expect(pregunta.opciones).toHaveLength(4)
        expect(new Set(pregunta.opciones).size).toBe(4)
        expect(pregunta.correcta).toBeGreaterThanOrEqual(0)
        expect(pregunta.correcta).toBeLessThan(4)
        expect(pregunta.explicaciones.filter((texto) => /^correcto/i.test(texto))).toHaveLength(1)
      }
    }
  })

  it('genera un lote con tope y sin repetir enunciados', () => {
    const { generadas, descartadas } = generarLote({ semilla: '2026-12-10', maximo: 5 })
    expect(generadas).toHaveLength(5)
    expect(descartadas).toEqual([])
    expect(new Set(generadas.map((pregunta) => pregunta.enunciado)).size).toBe(5)
    expect(new Set(generadas.map((pregunta) => pregunta.id)).size).toBe(5)
  })

  it('descarta un enunciado ya existente en el banco', () => {
    const primera = generarLote({ semilla: 'repeticion', maximo: 1 }).generadas[0]
    const { generadas } = generarLote({
      semilla: 'repeticion',
      maximo: 8,
      existentes: [{ id: 'banco-1', enunciado: primera.enunciado }],
    })
    expect(generadas.some((pregunta) => pregunta.id === primera.id)).toBe(false)
  })

  it('marca la confianza según la revisión de la tarjeta', () => {
    const revisada = generarLote({ semilla: 'confianza', maximo: 1, tarjetas: [tarjetaPorId('milla-nautica-metros')] })
    const pendiente = generarLote({ semilla: 'confianza', maximo: 1, tarjetas: [tarjetaPorId('ripa-vuelta-encontrada')] })
    expect(revisada.generadas[0].confianza).toBe('alta')
    expect(pendiente.generadas[0].confianza).toBe('baja')
  })

  it('todas las tarjetas apuntan a una unidad del mapa', () => {
    const unidades = new Set(MAPA.unidades.map((unidad) => unidad.id))
    for (const tarjeta of TARJETAS) {
      expect(unidades.has(tarjeta.unidadId)).toBe(true)
      expect(tarjeta.fuente.length).toBeGreaterThan(10)
      expect(tarjeta.referencia.length).toBeGreaterThan(10)
      expect(tarjeta.titulaciones.length).toBeGreaterThan(0)
    }
  })

  it('mide la similitud de dos enunciados', () => {
    expect(similitud('Una embarcación navega a 6 nudos durante 3 horas', 'Una embarcación navega a 6 nudos durante 3 horas')).toBe(1)
    expect(similitud('Una embarcación navega a 6 nudos', 'La presión atmosférica baja')).toBeLessThan(0.2)
  })
})
