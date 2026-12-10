import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { construirPregunta } from './generador.mjs'
import { tarjetaPorId } from './conocimiento.mjs'
import { semillaDe } from './lib/aleatorio.mjs'
import {
  aplicarPublicacion,
  datosVacios,
  ErrorPublicacion,
  historialVacio,
  planificarPublicacion,
  registrarOperacion,
  revertirUltimaPublicacion,
} from './publicador.mjs'

const MAPA = JSON.parse(readFileSync('analisis/mapa-conceptos.json', 'utf8'))
const TARJETAS = [
  'distancia-velocidad-tiempo',
  'tiempo-en-minutos',
  'milla-nautica-metros',
  'escala-carta',
  'consumo-combustible',
  'rumbo-reciproco',
  'velocidad-media',
]

function pregunta(id, indice = 0) {
  const base = construirPregunta(tarjetaPorId(TARJETAS[indice % TARJETAS.length]), semillaDe(`publicador|${id}`))
  return { ...base, id }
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
      auditoria: auditoria({ aprobadas: [pregunta('a'), pregunta('b', 1)] }),
      publicadas: [pregunta('a')],
    })
    expect(plan.aprobadas.map((item) => item.id)).toEqual(['b'])
    expect(plan.omitidas[0]).toMatchObject({ id: 'a', motivo: 'ya publicada' })
  })

  it('respeta el límite total', () => {
    const publicadas = [pregunta('a'), pregunta('b', 1)]
    const plan = planificarPublicacion({
      auditoria: auditoria({ aprobadas: [pregunta('c', 2)] }),
      publicadas,
      maximo: 2,
    })
    expect(plan.aprobadas).toHaveLength(0)
    expect(plan.omitidas[0].motivo).toBe('límite de preguntas publicadas')
  })

  it('aplica la publicación con historial y huellas', () => {
    const { datos, operacion } = aplicarPublicacion(datosVacios(), [pregunta('a'), pregunta('b', 1)], {
      ahora: '2026-12-10T09:00:00.000Z',
      mapa: MAPA,
    })
    expect(datos.preguntas).toHaveLength(2)
    expect(datos.actualizado).toBe('2026-12-10')
    expect(operacion).toMatchObject({ tipo: 'publicacion', ids: ['a', 'b'] })
    expect(operacion.despues.total).toBe(2)
    expect(operacion.antes.huella).not.toBe(operacion.despues.huella)
  })

  it('exige el mapa para volver a auditar', () => {
    expect(() => aplicarPublicacion(datosVacios(), [pregunta('a')])).toThrow(ErrorPublicacion)
  })

  it('rechaza una pregunta defectuosa aunque quien llama diga que está aprobada', () => {
    const defectuosa = pregunta('a')
    defectuosa.correcta = (defectuosa.correcta + 1) % 4
    expect(() => aplicarPublicacion(datosVacios(), [defectuosa], { mapa: MAPA })).toThrow(ErrorPublicacion)
    expect(datosVacios().preguntas).toHaveLength(0)
  })

  it('rechaza una pregunta marcada en cuarentena sin abrir una ruta alternativa', () => {
    const bloqueada = { ...pregunta('a'), estado: 'cuarentena' }
    try {
      aplicarPublicacion(datosVacios(), [bloqueada], { mapa: MAPA })
      throw new Error('No debería publicarse')
    } catch (error) {
      expect(error).toBeInstanceOf(ErrorPublicacion)
      expect(error.rechazadas[0].errores[0]).toContain('cuarentena')
    }
  })

  it('no publica nada si una sola pregunta del lote falla', () => {
    const buena = pregunta('a')
    const mala = pregunta('b', 1)
    mala.opciones[1] = mala.opciones[0]
    expect(() => aplicarPublicacion(datosVacios(), [buena, mala], { mapa: MAPA })).toThrow(ErrorPublicacion)
  })

  it('no genera operación si no hay nada nuevo', () => {
    const publicada = pregunta('a')
    const { operacion } = aplicarPublicacion({ ...datosVacios(), preguntas: [publicada] }, [publicada], { mapa: MAPA })
    expect(operacion).toBeNull()
  })

  it('revierte la última publicación y deja rastro', () => {
    const primera = aplicarPublicacion(datosVacios(), [pregunta('a'), pregunta('b', 1)], {
      ahora: '2026-12-10T09:00:00.000Z',
      mapa: MAPA,
    })
    let historial = registrarOperacion(historialVacio(), primera.operacion)
    const segunda = aplicarPublicacion(primera.datos, [pregunta('c', 2)], {
      ahora: '2026-12-11T09:00:00.000Z',
      mapa: MAPA,
    })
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
