import { describe, expect, it } from 'vitest'
import propuestas from '../../../revision/preguntas/propuestas.json'
import { validarPropuestas } from './propuestas'
import { todasLasPreguntas } from './index'
import { titulaciones } from '../titulaciones'

const contexto = {
  unidades: titulaciones.flatMap((titulo) =>
    titulo.modulos.flatMap((modulo) => modulo.unidades.map((unidad) => unidad.id))
  ),
  idsDelBanco: new Set(todasLasPreguntas.map((pregunta) => pregunta.id)),
}

function propuestaValida() {
  return {
    id: 'p-ripa-25-velero',
    unidadId: 'ripa',
    titulaciones: ['per', 'pnb'],
    enunciado: '¿Qué luces lleva un velero de 12 metros navegando a vela de noche?',
    opciones: [
      'Luces de costado y de alcance',
      'Una blanca todo horizonte',
      'Dos luces rojas',
      'Una amarilla en el tope',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. A vela se muestran las luces de costado y la de alcance, sin luz blanca en el tope.',
      'Incorrecto. La blanca todo horizonte es de un buque fondeado o sin gobierno.',
      'Incorrecto. Dos luces rojas no son la señal de un velero.',
      'Incorrecto. El amarillo se usa para el remolque, no para un velero.',
    ],
    explicacion:
      'Un velero a vela enciende las luces de costado y la de alcance. La blanca de tope se enciende cuando navega a motor.',
    fuente: 'RIPA, regla 25 · UT6',
    referencia: 'Regla 25, apartado b',
    fechaComprobacion: '2026-11-30',
    estado: 'pendiente',
  }
}

describe('propuestas de preguntas', () => {
  it('el archivo de revisión pasa el validador', () => {
    const problemas = validarPropuestas(propuestas, contexto).map(
      (problema) => `${problema.id}: ${problema.detalle}`
    )
    expect(problemas).toEqual([])
  })

  it('una propuesta completa no tiene problemas', () => {
    const problemas = validarPropuestas({ version: 1, propuestas: [propuestaValida()] }, contexto)
    expect(problemas).toEqual([])
  })

  it('rechaza una propuesta que usa un identificador ya publicado', () => {
    const problemas = validarPropuestas(
      { version: 1, propuestas: [{ ...propuestaValida(), id: 'r6-2' }] },
      contexto
    )
    expect(problemas.map((problema) => problema.regla)).toContain('id-en-el-banco')
  })

  it('rechaza una propuesta sin fuente, sin estado o con fecha futura', () => {
    const problemas = validarPropuestas(
      {
        version: 1,
        propuestas: [
          {
            ...propuestaValida(),
            fuente: '',
            estado: 'publicada',
            fechaComprobacion: '2099-01-01',
            referencia: '',
          },
        ],
      },
      contexto
    )
    const reglas = problemas.map((problema) => problema.regla)
    expect(reglas).toContain('estado')
    expect(reglas).toContain('fecha')
    expect(reglas).toContain('referencia')
    expect(reglas).toContain('fuente')
  })

  it('rechaza una unidad que no existe en el temario', () => {
    const problemas = validarPropuestas(
      { version: 1, propuestas: [{ ...propuestaValida(), unidadId: 'inventada' }] },
      contexto
    )
    expect(problemas.map((problema) => problema.regla)).toContain('unidad')
  })
})
