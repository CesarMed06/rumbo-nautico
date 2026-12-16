import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
import {
  cargarHechos,
  esHechoDerivado,
  hechoPorId,
  hechosComprobados,
  hechosParaUnidad,
  huellaEvidencia,
  resumenHechos,
  urlOficialPermitida,
  validarHechos,
} from './conocimiento-verificado.mjs'

async function base() {
  return JSON.parse(await readFile('normativa/conocimiento/hechos.json', 'utf8'))
}

describe('base de conocimiento verificado', () => {
  it('la base real es válida y tiene hechos comprobados', async () => {
    const datos = await cargarHechos()
    expect(datos.hechos.length).toBeGreaterThan(20)
    expect(datos.informe.errores).toEqual([])
    expect(hechosComprobados(datos).length).toBe(datos.hechos.length)
  })

  it('separa huella del documento y del fragmento en los hechos literales', async () => {
    const datos = await cargarHechos()
    const literales = datos.hechos.filter((hecho) => !esHechoDerivado(hecho))
    expect(literales.length).toBeGreaterThan(20)
    for (const hecho of literales) {
      expect(urlOficialPermitida(hecho.fuente.url), hecho.id).toBe(true)
      expect(hecho.fuente.referencia.length).toBeGreaterThan(3)
      expect(hecho.evidencia.length).toBeGreaterThan(20)
      expect(hecho.fechaConsulta).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(hecho.fechaRevision).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(hecho.fechaDescarga).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(hecho.huellaDocumento).toMatch(/^[0-9a-f]{64}$/)
      expect(hecho.huellaFragmento).toBe(huellaEvidencia(hecho.evidencia))
      // La huella del documento no es la del fragmento.
      expect(hecho.huellaDocumento).not.toBe(huellaEvidencia(hecho.evidencia))
      expect(hecho.metodoExtraccion).not.toBe('manual')
      expect(hecho.estadoVigencia).toBe('vigente')
    }
  })

  it('los hechos derivados no son citas literales y conservan sus dependencias', async () => {
    const datos = await cargarHechos()
    const derivados = datos.hechos.filter((hecho) => esHechoDerivado(hecho))
    expect(derivados.length).toBeGreaterThanOrEqual(3)
    for (const hecho of derivados) {
      expect(hecho.evidencia).toBeUndefined()
      expect(hecho.derivacion.length).toBeGreaterThan(20)
      expect(hecho.dependeDe.length).toBeGreaterThan(0)
      for (const id of hecho.dependeDe) {
        expect(hechoPorId(datos, id)?.estadoVerificacion).toBe('comprobado')
      }
    }
  })

  it('detecta una evidencia manipulada', async () => {
    const datos = await base()
    datos.hechos[0].evidencia = 'Texto cambiado sin recalcular la huella.'
    const informe = validarHechos(datos)
    expect(informe.errores.some((error) => error.campo === 'huellaFragmento')).toBe(true)
  })

  it('detecta una huella de documento mal formada', async () => {
    const datos = await base()
    datos.hechos[0].huellaDocumento = 'no-es-sha256'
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

  it('rechaza un hecho comprobado con extracción manual', async () => {
    const datos = await base()
    datos.hechos[0].metodoExtraccion = 'manual'
    const informe = validarHechos(datos)
    expect(informe.errores.some((error) => error.campo === 'metodoExtraccion')).toBe(true)
  })

  it('exige el hecho nuevo cuando un hecho está sustituido', async () => {
    const datos = await base()
    datos.hechos[0].estadoVerificacion = 'sustituido'
    const informe = validarHechos(datos)
    expect(informe.errores.some((error) => error.campo === 'sustituidoPor')).toBe(true)
  })

  it('exige que las dependencias existan y estén comprobadas', async () => {
    const datos = await base()
    const derivado = datos.hechos.find((hecho) => esHechoDerivado(hecho))
    derivado.dependeDe = ['no-existe']
    const informe = validarHechos(datos)
    expect(informe.errores.some((error) => error.campo === 'dependeDe')).toBe(true)
  })

  it('filtra hechos por unidad y titulación sin mezclar temarios', async () => {
    const datos = await cargarHechos()
    const navegacion = hechosParaUnidad(datos, 'teoria-navegacion', { titulacion: 'per' })
    expect(navegacion.length).toBeGreaterThan(0)
    expect(navegacion.every((hecho) => hecho.estadoVerificacion === 'comprobado')).toBe(true)
    const meteorologia = hechosParaUnidad(datos, 'meteorologia', { titulacion: 'per' })
    expect(meteorologia.length).toBeGreaterThan(0)
    expect(meteorologia.every((hecho) => hecho.unidades.includes('meteorologia'))).toBe(true)
    expect(hechosParaUnidad(datos, 'cy-ingles', { titulacion: 'cy' })).toEqual([])
    expect(hechosParaUnidad(datos, 'ripa', { titulacion: 'py' })).toEqual([])
  })

  it('encuentra un hecho por identificador y resume el estado', async () => {
    const datos = await cargarHechos()
    expect(hechoPorId(datos, 'ripa-vuelta-encontrada')?.riesgo).toBe('alto')
    const resumen = resumenHechos(datos)
    expect(resumen.total).toBe(datos.hechos.length)
    expect(resumen.comprobados).toBe(datos.hechos.length)
    expect(resumen.derivados).toBe(3)
    expect(resumen.porRiesgo.alto).toBeGreaterThan(0)
    expect(resumen.porTitulacion.py).toBeGreaterThan(0)
  })
})
