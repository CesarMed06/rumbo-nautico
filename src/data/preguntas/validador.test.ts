import { describe, expect, it } from 'vitest'
import { preguntasPorUnidad, todasLasPreguntas, totalPreguntas } from './index'
import { TOTAL_PREGUNTAS } from './contador'
import { validarBanco, validarCobertura } from './validador'
import type { Pregunta } from './tipos'
import { titulaciones, unidadesPnb } from '../titulaciones'

const base: Pregunta = {
  id: 'prueba-1',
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
}

function crear(cambios: Partial<Pregunta> = {}): Pregunta {
  return { ...base, ...cambios }
}

describe('banco publicado', () => {
  const informe = validarBanco(todasLasPreguntas)

  it('no tiene errores de estructura ni de contenido', () => {
    expect(informe.errores.map((problema) => `${problema.id}: ${problema.detalle}`)).toEqual([])
  })

  it('cubre todas las unidades de las cinco titulaciones', () => {
    const unidades = titulaciones.flatMap((titulo) =>
      titulo.modulos.flatMap((modulo) => modulo.unidades.map((unidad) => unidad.id))
    )
    const problemas = validarCobertura(preguntasPorUnidad, unidades, unidadesPnb)
    expect(problemas.map((problema) => `${problema.id}: ${problema.detalle}`)).toEqual([])
  })

  it('el contador de la portada coincide con el banco', () => {
    expect(TOTAL_PREGUNTAS).toBe(todasLasPreguntas.length)
    expect(totalPreguntas).toBe(todasLasPreguntas.length)
  })
})

describe('el validador detecta errores', () => {
  function reglas(preguntas: Pregunta[]) {
    return validarBanco(preguntas).errores.map((problema) => problema.regla)
  }

  it('detecta opciones repetidas', () => {
    expect(reglas([crear({ opciones: ['Sí', 'No', 'No', 'Tal vez'] })])).toContain('opciones-repetidas')
  })

  it('detecta un número de opciones distinto de cuatro', () => {
    expect(reglas([crear({ opciones: ['Sí', 'No', 'Tal vez'] })])).toContain('opciones')
  })

  it('detecta una respuesta correcta fuera de rango', () => {
    expect(reglas([crear({ correcta: 4 })])).toContain('correcta')
  })

  it('detecta que la explicación correcta está desplazada', () => {
    const desplazada = crear({
      explicaciones: [
        'Incorrecto. Esta opción no es la que corresponde.',
        'Correcto. Esta es la buena, pero no está marcada.',
        'Incorrecto. Esta tampoco es la respuesta.',
        'Incorrecto. Ni esta.',
      ],
    })
    expect(reglas([desplazada])).toContain('correcto-desplazado')
  })

  it('detecta dos explicaciones marcadas como correctas', () => {
    const doble = crear({
      explicaciones: [
        'Correcto. Una.',
        'Correcto. Dos.',
        'Incorrecto. Tres.',
        'Incorrecto. Cuatro.',
      ],
    })
    expect(reglas([doble])).toContain('correcto')
  })

  it('detecta identificadores repetidos', () => {
    expect(reglas([crear(), crear()])).toContain('id-repetido')
  })

  it('detecta una explicación general demasiado corta', () => {
    expect(reglas([crear({ explicacion: 'Muy corta.' })])).toContain('explicacion-general')
  })

  it('avisa de preguntas casi iguales', () => {
    const informe = validarBanco([
      crear(),
      crear({ id: 'prueba-2', opciones: ['A', 'B', 'C', 'D'] }),
    ])
    expect(informe.avisos.map((problema) => problema.regla)).toContain('duplicado-aproximado')
  })
})

describe('cobertura de titulaciones', () => {
  it('detecta una unidad vacía y una unidad del PNB inexistente', () => {
    const problemas = validarCobertura({ ripa: [crear()] }, ['nomenclatura', 'ripa'], ['ripa', 'inventada'])
    const reglas = problemas.map((problema) => problema.regla)
    expect(reglas).toContain('unidad-vacia')
    expect(reglas).toContain('pnb-desconocida')
  })
})
