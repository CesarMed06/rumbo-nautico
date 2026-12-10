import { describe, expect, it } from 'vitest'
import { elegirEstado, ejecucionValida, huellaEstado, prepararEstado, validarEstado } from './cache-estado.mjs'

function estado({ actualizado = '2026-12-01', guardado = null, documentos = 1 } = {}) {
  return {
    version: 1,
    actualizado,
    guardado,
    ejecuciones: [{ inicio: `${actualizado}T05:45:00.000Z`, estado: 'correcta' }],
    fuentes: { ejemplo: { estado: 'accesible', documentos: new Array(documentos).fill({}) } },
  }
}

describe('estado en caché', () => {
  it('valida esquema y fecha', () => {
    expect(validarEstado(estado()).valido).toBe(true)
    expect(validarEstado({ ...estado(), version: 2 })).toMatchObject({ valido: false })
    expect(validarEstado({ ...estado(), fuentes: [] })).toMatchObject({ valido: false })
    expect(validarEstado({ ...estado(), actualizado: 'sin fecha' })).toMatchObject({ valido: false })
    expect(validarEstado(null)).toMatchObject({ valido: false })
  })

  it('calcula una huella estable', () => {
    const primero = prepararEstado(estado(), '2026-12-10T00:00:00.000Z')
    const segundo = prepararEstado(estado(), '2026-12-10T10:00:00.000Z')
    expect(primero.huella).toBe(huellaEstado({ ...primero }))
    expect(primero.huella).toHaveLength(24)
    expect(primero.huella).not.toBe(segundo.huella)
  })

  it('prefiere el repositorio cuando la caché es más antigua', () => {
    const eleccion = elegirEstado({
      repositorio: estado({ actualizado: '2026-12-09' }),
      cache: estado({ actualizado: '2026-11-01' }),
    })
    expect(eleccion.origen).toBe('repositorio')
  })

  it('usa la caché solo si es más reciente y válida', () => {
    const eleccion = elegirEstado({
      repositorio: estado({ actualizado: '2026-12-01' }),
      cache: estado({ actualizado: '2026-12-08' }),
    })
    expect(eleccion.origen).toBe('cache')
  })

  it('descarta una caché con esquema desconocido', () => {
    const eleccion = elegirEstado({
      repositorio: estado({ actualizado: '2026-12-01' }),
      cache: { ...estado({ actualizado: '2026-12-09' }), version: 99 },
    })
    expect(eleccion.origen).toBe('repositorio')
  })

  it('funciona sin estado en el repositorio', () => {
    const eleccion = elegirEstado({ cache: estado({ actualizado: '2026-12-08' }) })
    expect(eleccion.origen).toBe('cache')
  })

  it('no acepta una ejecución fallida como estado válido', () => {
    expect(ejecucionValida({ estado: 'correcta' })).toBe(true)
    expect(ejecucionValida({ estado: 'fallida' })).toBe(false)
    expect(ejecucionValida({ estado: 'correcta', terminada: false })).toBe(false)
    expect(ejecucionValida(null)).toBe(false)
  })
})
