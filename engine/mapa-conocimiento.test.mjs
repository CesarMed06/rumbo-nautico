import { describe, expect, it } from 'vitest'
import { cargarHechos } from './conocimiento-verificado.mjs'
import {
  TITULACIONES,
  cargarMapaTitulaciones,
  evaluarCobertura,
  resumenMapaCobertura,
  validarMapaTitulaciones,
} from './mapa-conocimiento.mjs'

describe('mapa nacional de conocimiento', () => {
  it('carga la matriz de las cinco titulaciones con sus unidades', async () => {
    const mapa = await cargarMapaTitulaciones()
    expect(mapa.titulaciones.map((titulacion) => titulacion.id)).toEqual(TITULACIONES)
    const unidades = Object.fromEntries(
      mapa.titulaciones.map((titulacion) => [titulacion.id, titulacion.unidades.length])
    )
    expect(unidades).toEqual({ ln: 1, pnb: 6, per: 11, py: 4, cy: 4 })
    for (const titulacion of mapa.titulaciones) {
      for (const unidad of titulacion.unidades) {
        expect(unidad.conceptos.length, unidad.id).toBeGreaterThan(0)
        expect(unidad.fuentesOficiales.length, unidad.id).toBeGreaterThan(0)
        expect(['bajo', 'medio', 'alto']).toContain(unidad.riesgo)
      }
    }
  })

  it('rechaza una matriz incompleta o con titulaciones repetidas', () => {
    const incompleta = validarMapaTitulaciones({ titulaciones: [{ id: 'pnb', unidades: [] }] })
    expect(incompleta.errores.length).toBeGreaterThan(0)
  })

  it('cada hecho de la base pertenece al menos a una unidad de su titulación', async () => {
    const mapa = await cargarMapaTitulaciones()
    const hechos = await cargarHechos()
    const porTitulacion = new Map(
      mapa.titulaciones.map((titulacion) => [titulacion.id, new Set(titulacion.unidades.map((unidad) => unidad.id))])
    )
    for (const hecho of hechos.hechos) {
      const encaja = hecho.titulaciones.some((titulacion) => {
        const unidades = porTitulacion.get(titulacion)
        return unidades && hecho.unidades.some((unidad) => unidades.has(unidad))
      })
      expect(encaja, hecho.id).toBe(true)
    }
  })

  it('calcula cobertura honesta: ninguna unidad se declara completa', async () => {
    const mapa = await cargarMapaTitulaciones()
    const hechos = await cargarHechos()
    const cobertura = evaluarCobertura(mapa, hechos)
    expect(cobertura.resumen.unidades).toBe(26)
    expect(cobertura.resumen.unidadesConHechos).toBeGreaterThan(0)
    expect(cobertura.resumen.unidadesSinHechos).toBeGreaterThan(0)
    expect(cobertura.resumen.conceptosCubiertos).toBeLessThan(cobertura.resumen.conceptosTotal)
    for (const titulacion of cobertura.titulaciones) {
      expect(titulacion.resumen.completa).toBe(false)
      for (const unidad of titulacion.unidades) {
        expect(unidad.cobertura.completa, unidad.id).toBe(false)
        expect(unidad.cobertura.nivel, unidad.id).not.toBe('completa')
        expect(unidad.cobertura.conceptosCubiertos).toBeLessThanOrEqual(unidad.cobertura.conceptosTotal)
        expect(unidad.lagunas.length).toBe(unidad.conceptos.length - unidad.cobertura.conceptosCubiertos)
        expect(unidad.fuentesOficiales.length).toBeGreaterThan(0)
        expect(unidad.riesgo).toBeTruthy()
      }
    }
    const sinHechos = cobertura.titulaciones
      .flatMap((titulacion) => titulacion.unidades)
      .filter((unidad) => unidad.hechos.length === 0)
    for (const unidad of sinHechos) {
      expect(unidad.cobertura.nivel).toBe('sin-hechos')
      expect(unidad.lagunas).toEqual(unidad.conceptos)
    }
  })

  it('no mezcla temarios: un hecho de PNB no cubre la unidad de PY', async () => {
    const mapa = await cargarMapaTitulaciones()
    const hechos = await cargarHechos()
    const cobertura = evaluarCobertura(mapa, hechos, { titulaciones: ['pnb', 'py'] })
    const py = cobertura.titulaciones.find((titulacion) => titulacion.id === 'py')
    const seguridadPY = py.unidades.find((unidad) => unidad.id === 'py-seguridad')
    const seguridadPNB = cobertura.titulaciones
      .find((titulacion) => titulacion.id === 'pnb')
      .unidades.find((unidad) => unidad.id === 'seguridad')
    expect(seguridadPNB.hechos).toContain('seguridad-chaleco')
    expect(seguridadPY.hechos).toContain('seguridad-chaleco')
    // Los hechos de RIPA son de PNB/PER/LN y no deben aparecer en PY.
    expect(seguridadPY.hechos.some((id) => id.startsWith('ripa-'))).toBe(false)
    expect(py.unidades.flatMap((unidad) => unidad.hechos).some((id) => id.startsWith('ripa-'))).toBe(false)
  })

  it('el resumen para el panel conserva lagunas y fuentes oficiales', async () => {
    const mapa = await cargarMapaTitulaciones()
    const hechos = await cargarHechos()
    const resumen = resumenMapaCobertura(evaluarCobertura(mapa, hechos))
    expect(resumen.metodoCobertura).toBe('coincidencia-lexica')
    expect(resumen.advertencia).toMatch(/No se declara|nunca se marca|no equivalent/i)
    const unidad = resumen.titulaciones[0].unidades[0]
    expect(unidad.lagunas).toBeInstanceOf(Array)
    expect(unidad.fuentesOficiales.length).toBeGreaterThan(0)
    expect(unidad.cobertura.completa).toBe(false)
  })
})
