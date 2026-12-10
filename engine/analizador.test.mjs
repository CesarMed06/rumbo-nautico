import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  analizarDocumentos,
  analizarTextoExamen,
  calcularTendencias,
  clasificarPregunta,
  extraerPreguntas,
  generarInformeAnalisis,
} from './analizador.mjs'

const MAPA = JSON.parse(readFileSync('analisis/mapa-conceptos.json', 'utf8'))

function examen() {
  return `
29 En una situación de vuelta encontrada, ¿qué buque debe caer a estribor?
a) El que lleva el viento por la aleta
b) Ambos buques deben caer a estribor
c) El buque de mayor eslora
d) El que navega a motor

30 ¿Qué indica una boya cardinal norte?
a) Aguas navegables al norte de la marca
b) Peligro aislado
c) Canal principal a estribor
d) Zona de fondeo prohibida

31 La presión atmosférica desciende rápidamente. ¿Qué es probable?
a) Un anticiclón estable
b) La llegada de una borrasca con viento fuerte
c) Niebla persistente sin viento
d) Marea muerta

32 ¿Qué indica una marca de peligro aislado?
a) Aguas navegables alrededor de la marca
b) Un peligro rodeado de aguas navegables
c) El eje de un canal

d) Una zona de baño

33 En una situación de cruce, ¿qué buque cede el paso?
a) El que tiene el otro por su costado de estribor
b) El de mayor eslora
c) El que navega más rápido
d) El que lleva el viento por la popa
`
}

describe('extracción de preguntas', () => {
  it('lee preguntas numeradas con cuatro opciones', () => {
    const preguntas = extraerPreguntas(examen())
    expect(preguntas).toHaveLength(5)
    expect(preguntas[0].numero).toBe(29)
    expect(preguntas[0].opciones).toHaveLength(4)
    expect(preguntas[0].enunciado).toContain('vuelta encontrada')
  })

  it('descarta bloques sin cuatro opciones', () => {
    expect(extraerPreguntas('1 ¿Qué es la proa?\na) La parte delantera\nb) La trasera')).toHaveLength(0)
  })

  it('no confunde los números de las opciones con preguntas', () => {
    const preguntas = extraerPreguntas(examen())
    expect(preguntas.map((pregunta) => pregunta.numero)).toEqual([29, 30, 31, 32, 33])
  })

  it('no confunde cifras del enunciado con números de pregunta', () => {
    const texto = `
1 Una embarcación tarda 14 segundos en recorrer 20 metros. ¿Cuál es su velocidad?
a) 1,4 nudos
b) 2,8 nudos
c) 4,2 nudos
d) 5,6 nudos

2 La presión es de 983 milibares y baja. ¿Qué tiempo se espera?
a) Estable
b) Borrasca
c) Niebla

d) Calma

3 Según el artículo 12 del RIPA, ¿qué luz debe mostrar?
a) Roja
b) Verde
c) Blanca
d) Amarilla

4 ¿Qué distancia hay si se navega a 6 nudos durante 3 horas?
a) 9 millas
b) 18 millas
c) 24 millas
d) 36 millas

5 ¿Cuál es el rumbo recíproco de 090°?
a) 180°
b) 270°
c) 000°
d) 090°
`
    const preguntas = extraerPreguntas(texto)
    expect(preguntas.map((pregunta) => pregunta.numero)).toEqual([1, 2, 3, 4, 5])
    expect(preguntas[0].enunciado).toContain('14 segundos')
    expect(preguntas[1].enunciado).toContain('983 milibares')
  })

  it('reconoce preguntas que continúan en otra página', () => {
    const texto = `
1 ¿Qué significa la marca cardinal este?
a) Aguas navegables al este
b) Peligro al oeste
c) Canal al norte

d) Zona prohibida
\f
2 ¿Qué indica una luz blanca centelleante?
a) Un buque de pesca
b) Un buque de vela
c) Un buque remolcador
d) Una marca de peligro
`
    const preguntas = extraerPreguntas(texto)
    expect(preguntas).toHaveLength(2)
    expect(preguntas[1].pagina).toBe(2)
  })

  it('admite numeración reiniciada en otro modelo del mismo PDF', () => {
    const bloque = (desde) =>
      Array.from({ length: 5 }, (_, i) =>
        `${desde + i} Pregunta número ${desde + i} del modelo.\na) Uno\nb) Dos\nc) Tres\nd) Cuatro`
      ).join('\n')
    const preguntas = extraerPreguntas(`${bloque(1)}\n${bloque(1)}`)
    expect(preguntas).toHaveLength(10)
    expect(new Set(preguntas.map((pregunta) => pregunta.secuencia)).size).toBe(2)
  })

  it('marca como dudoso un bloque demasiado corto y no lo usa en estadísticas', () => {
    const analisis = analizarTextoExamen(examen().split('\n\n').slice(0, 2).join('\n\n'), MAPA)
    expect(analisis.total).toBe(0)
    expect(analisis.dudosas).toBeGreaterThan(0)
  })

  it('devuelve cero con un documento escaneado sin texto', () => {
    expect(extraerPreguntas('')).toEqual([])
    expect(analizarTextoExamen('   ', MAPA).total).toBe(0)
  })
})

describe('clasificación por concepto', () => {
  it('asigna la unidad más probable', () => {
    const preguntas = extraerPreguntas(examen())
    expect(clasificarPregunta(preguntas[0], MAPA).unidadId).toBe('ripa')
    expect(clasificarPregunta(preguntas[1], MAPA).unidadId).toBe('balizamiento')
    expect(clasificarPregunta(preguntas[2], MAPA).unidadId).toBe('meteorologia')
  })

  it('deja sin clasificar una pregunta sin pistas', () => {
    const resultado = clasificarPregunta({ enunciado: '¿Cuál es la respuesta correcta?', opciones: ['a', 'b', 'c', 'd'] }, MAPA)
    expect(resultado.unidadId).toBeNull()
  })

  it('cuenta las preguntas sin clasificar', () => {
    const analisis = analizarTextoExamen(examen(), MAPA)
    expect(analisis.total).toBe(5)
    expect(analisis.sinClasificar).toBe(0)
    expect(analisis.porUnidad.ripa).toBe(1)
  })
})

function observacion(id, porUnidad, total, extra = {}) {
  return {
    id,
    territorio: extra.territorio ?? 'Estado',
    titulacion: extra.titulacion ?? 'PER',
    anio: 2026,
    fecha: extra.fecha ?? '2026-11-20',
    total,
    porUnidad,
  }
}

describe('tendencias', () => {
  it('avisa cuando hay datos insuficientes', () => {
    const tendencias = calcularTendencias([observacion('a', { ripa: 3 }, 3)], { mapa: MAPA, hoy: '2026-12-10' })
    expect(tendencias.suficiente).toBe(false)
    expect(tendencias.insuficiente).toContain('Datos insuficientes')
  })

  it('calcula frecuencias con denominador y confianza', () => {
    const observaciones = Array.from({ length: 6 }, (_, i) =>
      observacion(`doc-${i}`, { ripa: 4, meteorologia: 1, balizamiento: 1 }, 6, { fecha: `2026-0${i + 1}-15` })
    )
    const tendencias = calcularTendencias(observaciones, { mapa: MAPA, hoy: '2026-12-10' })
    expect(tendencias.suficiente).toBe(true)
    expect(tendencias.totalPreguntas).toBe(36)
    const ripa = tendencias.conceptos.find((concepto) => concepto.unidadId === 'ripa')
    expect(ripa.apariciones).toBe(24)
    expect(ripa.coberturaPreguntas).toBeCloseTo(24 / 36, 3)
    expect(ripa.nivel).toBe('alta')
  })

  it('baja la confianza con datos antiguos y escasos', () => {
    const recientes = calcularTendencias(
      Array.from({ length: 6 }, (_, i) => observacion(`r-${i}`, { ripa: 5 }, 5, { fecha: '2026-11-01' })),
      { mapa: MAPA, hoy: '2026-12-10' }
    )
    const antiguos = calcularTendencias(
      Array.from({ length: 6 }, (_, i) => observacion(`a-${i}`, { ripa: 5 }, 5, { fecha: '2022-01-01' })),
      { mapa: MAPA, hoy: '2026-12-10' }
    )
    const nivel = (tendencias) => tendencias.conceptos.find((concepto) => concepto.unidadId === 'ripa')
    expect(nivel(antiguos).confianza).toBeLessThan(nivel(recientes).confianza)
    expect(nivel(antiguos).antiguedadMeses).toBeGreaterThan(36)
  })

  it('detecta huecos frente al banco propio', () => {
    const observaciones = Array.from({ length: 5 }, (_, i) =>
      observacion(`doc-${i}`, { meteorologia: 8, nomenclatura: 2 }, 10)
    )
    const tendencias = calcularTendencias(observaciones, {
      mapa: MAPA,
      hoy: '2026-12-10',
      bancoPorUnidad: { meteorologia: 10, nomenclatura: 40 },
    })
    const hueco = tendencias.huecos.find((item) => item.unidadId === 'meteorologia')
    expect(hueco.cuotaExamen).toBeCloseTo(0.8, 2)
    expect(hueco.cuotaBanco).toBeCloseTo(0.2, 2)
    // Nomenclatura sobra en el banco: no es un hueco.
    expect(tendencias.huecos.find((item) => item.unidadId === 'nomenclatura')).toBeUndefined()
  })

  it('solo analiza documentos cuyo texto está permitido', () => {
    const documentos = [
      { id: 'a', territorio: 'Estado', titulacion: 'PER', anio: 2026, fecha: '2026-11-01', texto: examen() },
      { id: 'b', territorio: 'Estado', titulacion: 'PER', anio: 2026, fecha: '2026-11-01', texto: examen() },
      { id: 'c', territorio: 'Andalucía', titulacion: 'PY', anio: 2026, fecha: '2026-11-01', texto: '' },
    ]
    const resultado = analizarDocumentos(documentos, {
      mapa: MAPA,
      hoy: '2026-12-10',
      permitirTexto: (documento) => documento.id !== 'b',
    })
    expect(resultado.observaciones).toHaveLength(1)
    expect(resultado.descartados.map((item) => item.id)).toEqual(['b', 'c'])
  })

  it('no guarda enunciados en el resultado', () => {
    const resultado = analizarDocumentos(
      [{ id: 'a', territorio: 'Estado', titulacion: 'PER', anio: 2026, fecha: '2026-11-01', texto: examen() }],
      { mapa: MAPA, hoy: '2026-12-10', permitirTexto: () => true }
    )
    expect(JSON.stringify(resultado.tendencias)).not.toContain('vuelta encontrada')
    expect(JSON.stringify(resultado.observaciones)).not.toContain('vuelta encontrada')
  })

  it('genera un informe que recuerda que no son predicciones', () => {
    const tendencias = calcularTendencias(
      Array.from({ length: 5 }, (_, i) => observacion(`doc-${i}`, { ripa: 5 }, 5)),
      { mapa: MAPA, hoy: '2026-12-10' }
    )
    const informe = generarInformeAnalisis(tendencias)
    expect(informe).toContain('No son predicciones')
    expect(informe).toContain('ripa')
  })
})
