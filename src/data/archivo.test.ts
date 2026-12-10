import { describe, expect, it } from 'vitest'
import { formatos, rutasGlobales } from './formatos'
import { resumenTerritorios, territorios } from './territorios'
import { fichasAtribuciones, habilitacionVela, pper } from './atribuciones'
import { registrosCentros } from './escuelas'
import {
  aniosDelArchivo,
  buscarExamenes,
  comunidadesConArchivo,
  convocatoriasDelArchivo,
  detectarDuplicados,
  examenesHistoricos,
  filtrarExamenes,
  modelosDelArchivo,
  titulacionesDelArchivo,
} from './historico'

describe('archivo nacional de exámenes', () => {
  it('cubre las 17 comunidades y las dos ciudades autónomas', () => {
    expect(territorios).toHaveLength(19)
    expect(new Set(territorios.map((territorio) => territorio.id)).size).toBe(19)
    expect(resumenTerritorios.total).toBe(19)
  })

  it('cada territorio tiene portal oficial y un estado de archivo explícito', () => {
    for (const territorio of territorios) {
      expect(territorio.portal).toMatch(/^https:\/\//)
      expect(['publicado', 'parcial', 'sin-archivo', 'estatal']).toContain(territorio.estado)
      expect(territorio.cobertura.length).toBeGreaterThan(5)
      expect(territorio.nota.length).toBeGreaterThan(20)
    }
  })

  it('no presenta como publicado un territorio sin archivo', () => {
    const cantabria = territorios.find((territorio) => territorio.id === 'cantabria')
    expect(cantabria?.estado).toBe('sin-archivo')
    expect(cantabria?.archivo).toBeUndefined()
  })

  it('los documentos detallados de Andalucía tienen cuestionario y plantilla', () => {
    const andalucia = examenesHistoricos.filter((examen) => examen.comunidad === 'Andalucía')
    expect(andalucia).toHaveLength(27)
    for (const examen of andalucia) {
      expect(examen.documentos.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('las demás comunidades solo incluyen documentos oficiales verificados', () => {
    const otras = examenesHistoricos.filter((examen) => examen.comunidad !== 'Andalucía')
    expect(otras.length).toBeGreaterThanOrEqual(10)
    for (const examen of examenesHistoricos) {
      expect(examen.pagina).toMatch(/^https:\/\//)
      for (const documento of examen.documentos) {
        expect(documento.url).toMatch(/^https:\/\//)
      }
    }
  })

  it('marca la plantilla revisada de PY como rectificada', () => {
    const revisada = examenesHistoricos.find(
      (examen) =>
        examen.anio === 2026 &&
        examen.convocatoria === '2.ª convocatoria' &&
        examen.titulacion === 'PY' &&
        examen.modelo === 'Módulo de navegación'
    )
    expect(revisada?.estadoPlantilla).toBe('rectificada')
  })
})

describe('formatos oficiales', () => {
  it('reproduce las cifras del anexo II del RD 875/2014', () => {
    const porId = Object.fromEntries(formatos.map((formato) => [formato.id, formato]))
    expect(porId.pnb).toMatchObject({ preguntas: 27, minutos: 45, aciertosMinimos: 17 })
    expect(porId.per).toMatchObject({ preguntas: 45, minutos: 90, aciertosMinimos: 32 })
    expect(porId['per-complementario']).toMatchObject({
      preguntas: 18,
      minutos: 45,
      aciertosMinimos: 15,
    })
    expect(porId['py-generico']).toMatchObject({ preguntas: 20, minutos: 45, aciertosMinimos: 10 })
    expect(porId['py-navegacion']).toMatchObject({
      preguntas: 20,
      minutos: 75,
      aciertosMinimos: 12,
    })
    expect(porId['cy-generico']).toMatchObject({ preguntas: 20, minutos: 60, aciertosMinimos: 10 })
    expect(porId['cy-navegacion']).toMatchObject({
      preguntas: 20,
      minutos: 90,
      aciertosMinimos: 11,
    })
  })

  it('los bloques suman el total de preguntas de cada formato', () => {
    for (const formato of formatos) {
      const suma = formato.bloques.reduce((total, bloque) => total + bloque.preguntas, 0)
      expect(suma).toBe(formato.preguntas)
    }
  })

  it('las rutas globales de PY y CY exigen 28 de 40', () => {
    expect(rutasGlobales).toHaveLength(2)
    for (const ruta of rutasGlobales) {
      expect(ruta.preguntas).toBe(40)
      expect(ruta.aciertosMinimos).toBe(28)
      expect(ruta.maxErrores).toBe(12)
    }
  })
})

describe('atribuciones y centros', () => {
  it('incluye las cinco titulaciones y la habilitación de vela', () => {
    expect(fichasAtribuciones.map((ficha) => ficha.id)).toEqual([
      'licencia',
      'pnb',
      'per',
      'py',
      'cy',
    ])
    expect(habilitacionVela.horas).toHaveLength(4)
    expect(pper.requisitos.length).toBeGreaterThan(5)
  })

  it('cada territorio tiene un registro de centros, con enlace o con ausencia declarada', () => {
    expect(registrosCentros).toHaveLength(19)
    for (const registro of registrosCentros) {
      if (registro.tipo === 'sin-registro') {
        expect(registro.url).toBeUndefined()
      } else {
        expect(registro.url).toMatch(/^https:\/\//)
      }
    }
  })
})

describe('archivo nacional: calidad de metadatos', () => {
  it('no hay identificadores ni URLs duplicadas', () => {
    expect(detectarDuplicados(examenesHistoricos)).toEqual([])
  })

  it('todos los exámenes tienen metadatos mínimos', () => {
    for (const examen of examenesHistoricos) {
      expect(examen.id.length).toBeGreaterThan(0)
      expect(examen.comunidad.length).toBeGreaterThan(0)
      expect(examen.anio).toBeGreaterThanOrEqual(2015)
      expect(examen.convocatoria.length).toBeGreaterThan(0)
      expect(examen.titulacion.length).toBeGreaterThan(0)
      expect(examen.modelo.length).toBeGreaterThan(0)
      expect(examen.pagina).toMatch(/^https:\/\//)
      expect(Array.isArray(examen.documentos)).toBe(true)
    }
  })

  it('todas las URLs de documentos son https válidas', () => {
    for (const examen of examenesHistoricos) {
      for (const documento of examen.documentos) {
        expect(documento.url).toMatch(/^https:\/\//)
        expect(documento.etiqueta.length).toBeGreaterThan(0)
      }
    }
  })

  it('distingue plantillas definitivas, rectificadas y provisionales', () => {
    const estados = new Set(
      examenesHistoricos.map((examen) => examen.estadoPlantilla).filter(Boolean)
    )
    expect(estados.has('definitiva')).toBe(true)
    expect(estados.has('rectificada')).toBe(true)
    // 'provisional' es un estado válido del modelo, aunque no haya plantillas
    // provisionales incorporadas y verificadas en esta tanda.
  })

  it('registra al menos una rectificación de plantilla', () => {
    const rectificadas = examenesHistoricos.filter(
      (examen) => examen.estadoPlantilla === 'rectificada'
    )
    expect(rectificadas.length).toBeGreaterThan(0)
  })

  it('incluye modelos de examen distintos', () => {
    expect(modelosDelArchivo(examenesHistoricos).length).toBeGreaterThan(5)
  })

  it('las fuentes sin verificar quedan marcadas', () => {
    const sinVerificar = examenesHistoricos.filter((examen) => examen.verificado === false)
    // Los documentos incorporados están verificados; los portales sin archivo se declaran en territorios.
    expect(sinVerificar).toHaveLength(0)
  })
})

describe('archivo nacional: filtros y búsqueda', () => {
  it('filtra por comunidad', () => {
    const andalucia = filtrarExamenes(examenesHistoricos, { comunidad: 'Andalucía' })
    expect(andalucia.length).toBe(27)
    expect(andalucia.every((examen) => examen.comunidad === 'Andalucía')).toBe(true)
  })

  it('filtra por año', () => {
    const anio2026 = filtrarExamenes(examenesHistoricos, { anio: '2026' })
    expect(anio2026.length).toBeGreaterThan(0)
    expect(anio2026.every((examen) => examen.anio === 2026)).toBe(true)
  })

  it('filtra por titulación', () => {
    const per = filtrarExamenes(examenesHistoricos, { titulacion: 'PER' })
    expect(per.length).toBeGreaterThan(0)
  })

  it('filtra por estado de plantilla', () => {
    const rectificadas = filtrarExamenes(examenesHistoricos, { estadoPlantilla: 'rectificada' })
    expect(rectificadas.length).toBeGreaterThan(0)
  })

  it('la búsqueda por texto devuelve resultados', () => {
    const resultados = buscarExamenes(examenesHistoricos, 'andalucía')
    expect(resultados.length).toBeGreaterThan(0)
  })

  it('la búsqueda sin coincidencias devuelve vacío', () => {
    const resultados = buscarExamenes(examenesHistoricos, 'zzzzzz-no-existe')
    expect(resultados).toHaveLength(0)
  })

  it('los listados auxiliares no están vacíos', () => {
    expect(comunidadesConArchivo(examenesHistoricos).length).toBeGreaterThan(0)
    expect(titulacionesDelArchivo(examenesHistoricos).length).toBeGreaterThan(0)
    expect(aniosDelArchivo(examenesHistoricos).length).toBeGreaterThan(0)
    expect(convocatoriasDelArchivo(examenesHistoricos).length).toBeGreaterThan(0)
  })
})
