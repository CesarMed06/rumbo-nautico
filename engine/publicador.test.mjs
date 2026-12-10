import { describe, expect, it } from 'vitest'
import {
  aplicarPublicacion,
  datosVacios,
  historialVacio,
  planificarPublicacion,
  registrarOperacion,
  revertirUltimaPublicacion,
} from './publicador.mjs'

function pregunta(id, extra = {}) {
  return {
    id,
    unidadId: 'teoria-navegacion',
    enunciado: `Pregunta ${id}`,
    opciones: ['a', 'b', 'c', 'd'],
    correcta: 0,
    fuente: 'Conversión de unidades',
    tarjetaId: 'distancia-velocidad-tiempo',
    ...extra,
  }
}

function auditoria({ aprobadas = [], cuarentena = [] } = {}) {
  return { aprobadas, cuarentena }
}

describe('publicación controlada', () => {
  it('publica solo las aprobadas por el auditor', () => {
    const plan = planificarPublicacion({
      auditoria: auditoria({
        aprobadas: [pregunta('a')],
        cuarentena: [{ pregunta: pregunta('b'), informe: { errores: ['cuarentena: sin revisar'] } }],
      }),
    })
    expect(plan.aprobadas.map((item) => item.id)).toEqual(['a'])
    expect(plan.cuarentena[0].motivos).toContain('cuarentena: sin revisar')
  })

  it('no vuelve a publicar una pregunta ya presente', () => {
    const plan = planificarPublicacion({
      auditoria: auditoria({ aprobadas: [pregunta('a'), pregunta('b')] }),
      publicadas: [pregunta('a')],
    })
    expect(plan.aprobadas.map((item) => item.id)).toEqual(['b'])
    expect(plan.omitidas[0]).toMatchObject({ id: 'a', motivo: 'ya publicada' })
  })

  it('respeta el límite total', () => {
    const publicadas = [pregunta('a'), pregunta('b')]
    const plan = planificarPublicacion({
      auditoria: auditoria({ aprobadas: [pregunta('c')] }),
      publicadas,
      maximo: 2,
    })
    expect(plan.aprobadas).toHaveLength(0)
    expect(plan.omitidas[0].motivo).toBe('límite de preguntas publicadas')
  })

  it('aplica la publicación con historial y huellas', () => {
    const { datos, operacion } = aplicarPublicacion(datosVacios(), [pregunta('a'), pregunta('b')], {
      ahora: '2026-12-10T09:00:00.000Z',
    })
    expect(datos.preguntas).toHaveLength(2)
    expect(datos.actualizado).toBe('2026-12-10')
    expect(operacion).toMatchObject({ tipo: 'publicacion', ids: ['a', 'b'] })
    expect(operacion.despues.total).toBe(2)
    expect(operacion.antes.huella).not.toBe(operacion.despues.huella)
  })

  it('no genera operación si no hay nada nuevo', () => {
    const { operacion } = aplicarPublicacion({ ...datosVacios(), preguntas: [pregunta('a')] }, [pregunta('a')])
    expect(operacion).toBeNull()
  })

  it('revierte la última publicación y deja rastro', () => {
    const primera = aplicarPublicacion(datosVacios(), [pregunta('a'), pregunta('b')], { ahora: '2026-12-10T09:00:00.000Z' })
    let historial = registrarOperacion(historialVacio(), primera.operacion)
    const segunda = aplicarPublicacion(primera.datos, [pregunta('c')], { ahora: '2026-12-11T09:00:00.000Z' })
    historial = registrarOperacion(historial, segunda.operacion)

    const reversion = revertirUltimaPublicacion(segunda.datos, historial, { ahora: '2026-12-12T09:00:00.000Z' })
    expect(reversion.datos.preguntas.map((item) => item.id).sort()).toEqual(['a', 'b'])
    expect(reversion.operacion.tipo).toBe('reversion')
    expect(reversion.historial.operaciones[0].tipo).toBe('reversion')
    expect(reversion.historial.operaciones).toHaveLength(3)
  })

  it('no revierte si no hay publicaciones', () => {
    const resultado = revertirUltimaPublicacion(datosVacios(), historialVacio())
    expect(resultado.operacion).toBeNull()
    expect(resultado.datos.preguntas).toEqual([])
  })

  it('conserva las operaciones anteriores y limita el historial', () => {
    let historial = historialVacio()
    for (let i = 0; i < 205; i += 1) {
      historial = registrarOperacion(historial, { id: `op-${i}`, fecha: '2026-12-10T00:00:00.000Z', tipo: 'publicacion', ids: [] })
    }
    expect(historial.operaciones).toHaveLength(200)
    expect(historial.operaciones[0].id).toBe('op-204')
  })
})
