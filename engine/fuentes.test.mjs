import { describe, expect, it } from 'vitest'
import { normalizarFuente, resumenRegistro, validarRegistro } from './fuentes.mjs'

function fuente(extra = {}) {
  return {
    id: 'dgmm-examenes',
    organismo: 'Dirección General de la Marina Mercante',
    territorio: 'Estado',
    categorias: ['examenes', 'convocatorias'],
    titulaciones: ['pnb', 'per', 'py', 'cy'],
    url: 'https://www.transportes.gob.es/examenes',
    metodo: 'html-enlaces',
    frecuencia: 'diaria',
    estado: 'sin-comprobar',
    fiabilidad: 'alta',
    ...extra,
  }
}

function registro(fuentes) {
  return { version: 1, fuentes }
}

describe('registro de fuentes', () => {
  it('acepta una fuente completa', () => {
    const informe = validarRegistro(registro([fuente()]))
    expect(informe.errores).toEqual([])
    expect(informe.fuentes).toHaveLength(1)
    expect(informe.fuentes[0].metodo).toBe('html-enlaces')
  })

  it('rechaza identificadores repetidos', () => {
    const informe = validarRegistro(registro([fuente(), fuente({ url: 'https://example.org/a' })]))
    expect(informe.errores.some((error) => error.campo === 'id')).toBe(true)
  })

  it('rechaza la misma URL en dos fuentes', () => {
    const informe = validarRegistro(registro([fuente(), fuente({ id: 'otra' })]))
    expect(informe.errores.some((error) => error.campo === 'url')).toBe(true)
  })

  it('exige https y una URL bien formada', () => {
    const informe = validarRegistro(registro([fuente({ url: 'http://example.org' })]))
    expect(informe.errores.some((error) => error.campo === 'url')).toBe(true)
  })

  it('rechaza categorías, métodos y frecuencias desconocidas', () => {
    const informe = validarRegistro(
      registro([
        fuente({
          categorias: ['examenes', 'inventada'],
          metodo: 'telepatia',
          frecuencia: 'cada-luna-llena',
        }),
      ])
    )
    const campos = informe.errores.map((error) => error.campo)
    expect(campos).toContain('categorias')
    expect(campos).toContain('metodo')
    expect(campos).toContain('frecuencia')
  })

  it('rechaza titulaciones desconocidas', () => {
    const informe = validarRegistro(registro([fuente({ titulaciones: ['per', 'capitan'] })]))
    expect(informe.errores.some((error) => error.campo === 'titulaciones')).toBe(true)
  })

  it('avisa si una fuente accesible no tiene fecha de comprobación', () => {
    const informe = validarRegistro(registro([fuente({ estado: 'accesible' })]))
    expect(informe.errores).toEqual([])
    expect(informe.avisos.some((aviso) => aviso.campo === 'ultimaComprobacion')).toBe(true)
  })

  it('valida el formato de la fecha', () => {
    const informe = validarRegistro(
      registro([fuente({ estado: 'accesible', ultimaComprobacion: '9/12/2026' })])
    )
    expect(informe.errores.some((error) => error.campo === 'ultimaComprobacion')).toBe(true)
  })

  it('rechaza un registro sin fuentes o con versión distinta', () => {
    expect(validarRegistro({ version: 1, fuentes: [] }).errores).not.toHaveLength(0)
    expect(validarRegistro({ version: 2, fuentes: [fuente()] }).errores).not.toHaveLength(0)
  })

  it('normaliza los campos opcionales', () => {
    const normalizada = normalizarFuente(fuente())
    expect(normalizada.urlsAlternativas).toEqual([])
    expect(normalizada.ultimaComprobacion).toBeNull()
    expect(normalizada.estado).toBe('sin-comprobar')
  })

  it('resume por estado, territorio y categoría', () => {
    const resumen = resumenRegistro([
      normalizarFuente(fuente()),
      normalizarFuente(fuente({ id: 'boe', url: 'https://www.boe.es', territorio: 'Estado', categorias: ['normativa'], estado: 'accesible' })),
    ])
    expect(resumen.total).toBe(2)
    expect(resumen.porEstado['sin-comprobar']).toBe(1)
    expect(resumen.porEstado.accesible).toBe(1)
    expect(resumen.porCategoria.normativa).toBe(1)
    expect(resumen.porTerritorio.Estado).toBe(2)
  })
})
