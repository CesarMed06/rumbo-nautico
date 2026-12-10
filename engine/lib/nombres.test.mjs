import { describe, expect, it } from 'vitest'
import {
  claveEmparejamiento,
  clasificarDocumento,
  deducirAnio,
  deducirModulo,
  deducirTitulacion,
  esDocumentoRelevante,
  esPdf,
} from './nombres.mjs'

const base = 'https://cdn.transportes.gob.es/examenes-teoricos/'

describe('clasificación de documentos', () => {
  it('reconoce cuestionarios', () => {
    expect(clasificarDocumento(`${base}enunciados_examenes_abril_2026.pdf`)).toBe('cuestionario')
    expect(clasificarDocumento(`${base}EXAMEN-PNB-23_11_26.pdf`)).toBe('cuestionario')
    expect(clasificarDocumento(`${base}PER_modelo_A.pdf`)).toBe('cuestionario')
  })

  it('reconoce plantillas', () => {
    expect(clasificarDocumento(`${base}plantillas_respuestas_abril_2026.pdf`)).toBe('plantilla')
    expect(clasificarDocumento(`${base}SOL_PNB_modelo_A.pdf`)).toBe('plantilla')
    expect(clasificarDocumento(`${base}20261114_GC-PNB_Plantilla_Correctora.pdf`)).toBe('plantilla')
  })

  it('distingue una rectificación de una plantilla normal', () => {
    expect(
      clasificarDocumento(`${base}modificacion-plantilla-respuestas-examenes-per-pnb-abril-2025.pdf`)
    ).toBe('correccion')
    expect(clasificarDocumento(`${base}anulacion_pregunta_py_17.pdf`)).toBe('anulacion')
  })

  it('descarta documentos administrativos', () => {
    expect(clasificarDocumento(`${base}listado_admitidos_2026.pdf`)).toBe('informativo')
    expect(esDocumentoRelevante(`${base}listado_admitidos_2026.pdf`)).toBe(false)
    expect(esDocumentoRelevante(`${base}enunciados_examenes_junio_2026.pdf`)).toBe(true)
  })

  it('devuelve desconocido cuando no hay pistas', () => {
    expect(clasificarDocumento(`${base}documento123.pdf`)).toBe('desconocido')
    expect(clasificarDocumento('no es una url')).toBe('desconocido')
  })

  it('deduce la titulación sin confundir siglas', () => {
    expect(deducirTitulacion(`${base}EXAMEN-P.-YATE-MODULO-GENERICO-25_11_26.pdf`)).toBe('PY')
    expect(deducirTitulacion(`${base}Examen-teorico-CY-Modulo-Generico.pdf`)).toBe('CY')
    expect(deducirTitulacion(`${base}PER_modelo_A.pdf`)).toBe('PER')
    expect(deducirTitulacion(`${base}PNB_modelo_B.pdf`)).toBe('PNB')
    expect(deducirTitulacion(`${base}documento.pdf`)).toBeNull()
  })

  it('deduce módulo, año y extensión', () => {
    expect(deducirModulo(`${base}PY_modulo_navegacion.pdf`)).toBe('navegación')
    expect(deducirModulo(`${base}PY_modulo_generico.pdf`)).toBe('genérico')
    expect(deducirAnio(`${base}examen_2023.pdf`)).toBe(2023)
    expect(deducirAnio('https://example.org/2022/09/examen.pdf')).toBe(2022)
    expect(esPdf(`${base}x.PDF`)).toBe(true)
    expect(esPdf(`${base}x.docx`)).toBe(false)
  })

  it('agrupa cuestionario y plantilla de la misma convocatoria', () => {
    const cuestionario = claveEmparejamiento('https://cdn.gob.es/2025/04/PER_modelo_A.pdf')
    const plantilla = claveEmparejamiento('https://cdn.gob.es/2025/04/SOL_PER_modelo_A.pdf')
    expect(cuestionario).toBe(plantilla)
  })

  it('no empareja titulaciones distintas', () => {
    const per = claveEmparejamiento('https://cdn.gob.es/2025/04/PER_modelo_A.pdf')
    const pnb = claveEmparejamiento('https://cdn.gob.es/2025/04/PNB_modelo_A.pdf')
    expect(per).not.toBe(pnb)
  })
})
