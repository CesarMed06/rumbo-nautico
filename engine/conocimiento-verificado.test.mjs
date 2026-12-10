import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
import {
  cargarHechos,
  hechoPorId,
  hechosComprobados,
  hechosParaUnidad,
  huellaEvidencia,
  resumenHechos,
  validarHechos,
} from './conocimiento-verificado.mjs'

async function base() {
  return JSON.parse(await readFile('normativa/conocimiento/hechos.json', 'utf8'))
}

describe('base de conocimiento verificado', () => {
  it('la base real es válida y tiene hechos comprobados', async () => {
    const datos = await cargarHechos()
    expect(datos.hechos.length).toBeGreaterThan(0)
    expect(datos.informe.errores).toEqual([])
    expect(hechosComprobados(datos).length).toBeGreaterThan(0)
  })

  it('cada hecho tiene fuente, referencia, evidencia y fechas', async () => {
    const datos = await cargarHechos()
    for (const hecho of datos.hechos) {
      expect(hecho.fuente.url).toMatch(/^https:\/\//)
      expect(hecho.fuente.referencia.length).toBeGreaterThan(3)
      expect(hecho.evidencia.length).toBeGreaterThan(30)
      expect(hecho.fechaConsulta).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(hecho.fechaRevision).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(hecho.huellaDocumento).toBe(huellaEvidencia(hecho.evidencia))
    }
  })

  it('detecta una evidencia manipulada', async () => {
    const datos = await base()
    datos.hechos[0].evidencia = 'Texto cambiado sin recalcular la huella.'
    const informe = validarHechos(datos)
    expect(informe.errores.some((error) => error.campo === 'huellaDocumento')).toBe(true)
  })

  it('rechaza un estado desconocido y un riesgo desconocido', async () => {
    const datos = await base()
    datos.hechos[0].estadoVerificacion = 'verificado-por-una-regex'
    datos.hechos[0].riesgo = 'altísimo'
    const informe = validarHechos(datos)
    expect(informe.errores.map((error) => error.campo)).toEqual(
      expect.arrayContaining(['estadoVerificacion', 'riesgo'])
    )
  })

  it('exige el hecho nuevo cuando un hecho está sustituido', async () => {
    const datos = await base()
    datos.hechos[0].estadoVerificacion = 'sustituido'
    const informe = validarHechos(datos)
    expect(informe.errores.some((error) => error.campo === 'sustituidoPor')).toBe(true)
  })

  it('filtra hechos por unidad y titulación', async () => {
    const datos = await cargarHechos()
    const navegacion = hechosParaUnidad(datos, 'teoria-navegacion', { titulacion: 'per' })
    expect(navegacion.length).toBeGreaterThan(0)
    expect(navegacion.every((hecho) => hecho.estadoVerificacion === 'comprobado')).toBe(true)
    expect(hechosParaUnidad(datos, 'meteorologia')).toEqual([])
  })

  it('encuentra un hecho por identificador y resume el estado', async () => {
    const datos = await cargarHechos()
    expect(hechoPorId(datos, 'ripa-vuelta-encontrada')?.riesgo).toBe('alto')
    const resumen = resumenHechos(datos)
    expect(resumen.total).toBe(datos.hechos.length)
    expect(resumen.comprobados).toBeGreaterThan(0)
    expect(resumen.porRiesgo.alto).toBeGreaterThan(0)
  })
})
