import { describe, expect, it } from 'vitest'
import type { Pregunta } from '../data/preguntas/tipos'
import type { Intento } from './progreso'
import {
  analizarDominio,
  construirIndice,
  resumenDominio,
  seleccionarAdaptativo,
  tasaAjustada,
} from './adaptativo'

function pregunta(id: string, correcta = 0): Pregunta {
  return {
    id,
    enunciado: `Pregunta ${id} con un enunciado suficientemente largo.`,
    opciones: ['a', 'b', 'c', 'd'],
    correcta,
    explicaciones: ['Correcto.', 'No.', 'No.', 'No.'],
    explicacion: 'Explicación general de la pregunta.',
    fuente: 'UT1',
  }
}

function intento(id: string, preguntas: string[], respuestas: (number | null)[]): Intento {
  return {
    id,
    fecha: '2026-12-10T10:00:00.000Z',
    titulacion: 'per',
    ambito: 'practica',
    nombre: 'Prueba',
    aciertos: respuestas.filter((respuesta, i) => respuesta === 0 && preguntas[i]).length,
    total: preguntas.length,
    segundos: 60,
    preguntas,
    respuestas,
  }
}

const BANCO = { ripa: [pregunta('r1'), pregunta('r2')], seguridad: [pregunta('s1'), pregunta('s2')] }
const INDICE = construirIndice(BANCO)

describe('dominio adaptativo', () => {
  it('descuenta el acierto por azar', () => {
    expect(tasaAjustada(4, 10)).toBeCloseTo(0.2, 3)
    expect(tasaAjustada(10, 10)).toBe(1)
    expect(tasaAjustada(0, 10)).toBe(0)
    expect(tasaAjustada(1, 4)).toBe(0)
    expect(tasaAjustada(0, 0)).toBe(0)
  })

  it('pide cinco respuestas antes de dar un nivel', () => {
    const dominio = analizarDominio([intento('a', ['r1', 'r1', 'r2', 'r2'], [0, 0, 0, 0])], INDICE, ['ripa', 'seguridad'])
    const ripa = dominio.find((item) => item.unidadId === 'ripa')
    expect(ripa?.respuestas).toBe(4)
    expect(ripa?.nivel).toBe('sin-datos')
    expect(ripa?.confianza).toBe('baja')
  })

  it('marca una unidad débil con evidencia suficiente', () => {
    const historial = [
      intento('a', ['r1', 'r2', 'r1', 'r2', 'r1', 'r2'], [1, 1, 1, 2, 1, 1]),
    ]
    const dominio = analizarDominio(historial, INDICE, ['ripa', 'seguridad'])
    const ripa = dominio.find((item) => item.unidadId === 'ripa')
    expect(ripa?.nivel).toBe('debil')
    expect(ripa?.confianza).toBe('media')
    expect(dominio.find((item) => item.unidadId === 'seguridad')?.nivel).toBe('sin-datos')
  })

  it('ignora respuestas en blanco y preguntas desconocidas', () => {
    const dominio = analizarDominio(
      [intento('a', ['r1', 'desconocida'], [null, 0])],
      INDICE,
      ['ripa']
    )
    expect(dominio[0].respuestas).toBe(0)
  })

  it('elige el número pedido sin repetir preguntas', () => {
    const dominio = analizarDominio([], INDICE, ['ripa', 'seguridad'])
    const seleccion = seleccionarAdaptativo({
      unidades: ['ripa', 'seguridad'],
      indice: INDICE,
      dominio,
      intentos: [],
      cantidad: 3,
      azar: () => 0.5,
    })
    expect(seleccion.ids).toHaveLength(3)
    expect(new Set(seleccion.ids).size).toBe(3)
  })

  it('carga más preguntas de la unidad débil', () => {
    const bancoGrande: Record<string, Pregunta[]> = { ripa: [], seguridad: [] }
    for (let i = 0; i < 10; i += 1) {
      bancoGrande.ripa.push(pregunta(`r${i}`))
      bancoGrande.seguridad.push(pregunta(`s${i}`))
    }
    const indice = construirIndice(bancoGrande)
    const dominio = [
      { unidadId: 'ripa', respuestas: 10, aciertos: 2, tasaBruta: 0.2, tasaAjustada: 0, confianza: 'media' as const, nivel: 'debil' as const },
      { unidadId: 'seguridad', respuestas: 10, aciertos: 10, tasaBruta: 1, tasaAjustada: 1, confianza: 'media' as const, nivel: 'fuerte' as const },
    ]
    let semilla = 7
    const azar = () => {
      semilla = (semilla * 1103515245 + 12345) % 2147483648
      return semilla / 2147483648
    }
    const seleccion = seleccionarAdaptativo({
      unidades: ['ripa', 'seguridad'],
      indice,
      dominio,
      intentos: [],
      cantidad: 10,
      azar,
    })
    expect(seleccion.porUnidad.ripa).toBeGreaterThan(seleccion.porUnidad.seguridad)
  })

  it('evita las preguntas de los dos últimos intentos', () => {
    const vistos = new Set(['r1', 'r2', 's1', 's2'])
    const historial = [intento('a', ['r1', 'r2', 's1', 's2'], [1, 1, 1, 1])]
    const seleccion = seleccionarAdaptativo({
      unidades: ['ripa', 'seguridad'],
      indice: INDICE,
      dominio: analizarDominio(historial, INDICE, ['ripa', 'seguridad']),
      intentos: historial,
      cantidad: 2,
      azar: () => 0.1,
    })
    expect(seleccion.ids.every((id) => vistos.has(id))).toBe(true)
  })

  it('resume el dominio sin contar dos veces la misma pregunta', () => {
    const historial = [
      intento('a', ['r1', 'r1', 'r1', 'r1', 'r1'], [0, 0, 0, 1, 1]),
      intento('b', ['r2', 'r2'], [0, 0]),
    ]
    const dominio = analizarDominio(historial, INDICE, ['ripa', 'seguridad'])
    const resumen = resumenDominio(dominio)
    expect(resumen.respuestas).toBe(7)
    expect(resumen.aciertos).toBe(5)
    expect(resumen.mediaBruta).toBeCloseTo(5 / 7, 3)
    expect(resumen.unidadesConDatos).toBe(1)
  })
})
