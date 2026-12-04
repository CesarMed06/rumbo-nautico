import { describe, expect, it } from 'vitest'
import {
  calcularVdt,
  correccionTotal,
  formatearCorreccion,
  normalizarRumbo,
  rumboVerdadero,
} from './navegacion'

describe('corrección total', () => {
  it('suma declinación y desvío con signo Este positivo y Oeste negativo', () => {
    expect(correccionTotal(3, 'W', 1, 'W')).toBe(-4)
    expect(correccionTotal(3, 'E', 1, 'E')).toBe(4)
    expect(correccionTotal(3, 'E', 1, 'W')).toBe(2)
  })

  it('muestra la corrección con magnitud y dirección, sin normalizarla como rumbo', () => {
    expect(formatearCorreccion(-4)).toBe('4° W')
    expect(formatearCorreccion(4)).toBe('4° E')
    expect(formatearCorreccion(0)).toBe('0°')
  })

  it('normaliza solo el rumbo verdadero final', () => {
    expect(rumboVerdadero(45, -4)).toBe(41)
    expect(rumboVerdadero(350, 15)).toBe(5)
    expect(rumboVerdadero(10, -20)).toBe(350)
    expect(normalizarRumbo(-10)).toBe(350)
    expect(normalizarRumbo(370)).toBe(10)
  })
})

describe('velocidad, tiempo y distancia', () => {
  it('calcula cada variable cuando se elige explícitamente', () => {
    expect(calcularVdt('distancia', { distancia: null, velocidad: 6, tiempo: 2 })).toEqual({
      valor: 12,
      texto: '12 millas náuticas',
    })
    expect(calcularVdt('velocidad', { distancia: 12, velocidad: null, tiempo: 2 })).toEqual({
      valor: 6,
      texto: '6 nudos',
    })
    expect(calcularVdt('tiempo', { distancia: 12, velocidad: 6, tiempo: null })).toEqual({
      valor: 2,
      texto: '2 horas (120 minutos)',
    })
  })

  it('avisa de datos imposibles en vez de devolver un resultado raro', () => {
    expect(
      'error' in calcularVdt('distancia', { distancia: null, velocidad: null, tiempo: null })
    ).toBe(true)
    expect(
      'error' in calcularVdt('velocidad', { distancia: 12, velocidad: null, tiempo: 0 })
    ).toBe(true)
    expect(
      'error' in calcularVdt('tiempo', { distancia: -1, velocidad: 6, tiempo: null })
    ).toBe(true)
  })
})
