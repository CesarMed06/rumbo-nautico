import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { auditarLote, auditarPregunta } from './auditor.mjs'
import { tarjetaPorId } from './conocimiento.mjs'
import { construirPregunta, generarLote } from './generador.mjs'
import { semillaDe } from './lib/aleatorio.mjs'

const MAPA = JSON.parse(readFileSync('analisis/mapa-conceptos.json', 'utf8'))

function preguntaDe(tarjetaId, extra = '') {
  return construirPregunta(tarjetaPorId(tarjetaId), semillaDe(`${tarjetaId}|${extra}`))
}

describe('auditor', () => {
  it('aprueba preguntas de tarjetas revisadas', () => {
    const pregunta = preguntaDe('distancia-velocidad-tiempo')
    const informe = auditarPregunta(pregunta, { mapa: MAPA })
    expect(informe.errores).toEqual([])
    expect(informe.aprobada).toBe(true)
    expect(informe.comprobaciones).toMatchObject({ recalculada: true, conocimientoRevisado: true })
  })

  it('manda a cuarentena el conocimiento sin revisar', () => {
    const pregunta = preguntaDe('ripa-vuelta-encontrada')
    const informe = auditarPregunta(pregunta, { mapa: MAPA })
    expect(informe.aprobada).toBe(false)
    expect(informe.errores.some((error) => error.startsWith('cuarentena:'))).toBe(true)
  })

  it('detecta una respuesta manipulada', () => {
    const pregunta = preguntaDe('velocidad-media')
    const copia = { ...pregunta, correcta: (pregunta.correcta + 1) % 4 }
    const informe = auditarPregunta(copia, { mapa: MAPA })
    expect(informe.aprobada).toBe(false)
    expect(informe.errores.some((error) => error.startsWith('recalculo:'))).toBe(true)
  })

  it('rechaza una fuente caducada', () => {
    const pregunta = preguntaDe('distancia-velocidad-tiempo')
    const antigua = auditarPregunta({ ...pregunta, fechaComprobacion: '2015-01-01' }, { mapa: MAPA })
    expect(antigua.errores.some((error) => error.startsWith('vigencia:'))).toBe(true)
    const fuera = auditarPregunta({ ...pregunta, vigenciaHasta: '2020-01-01' }, { mapa: MAPA })
    expect(fuera.errores.some((error) => error.includes('fuera de vigencia'))).toBe(true)
  })

  it('detecta un enunciado manipulado y una fuente cambiada', () => {
    const pregunta = preguntaDe('milla-nautica-metros')
    const informe = auditarPregunta({ ...pregunta, enunciado: '¿Cuántos metros hay en una milla?' }, { mapa: MAPA })
    expect(informe.errores.some((error) => error.startsWith('recalculo:'))).toBe(true)

    const fuente = auditarPregunta({ ...pregunta, fuente: 'Mi libro de clase' }, { mapa: MAPA })
    expect(fuente.errores.some((error) => error.startsWith('fuente:'))).toBe(true)
  })

  it('detecta dos opciones con la misma cifra', () => {
    const pregunta = preguntaDe('consumo-combustible')
    const opciones = [...pregunta.opciones]
    opciones[1] = opciones[0].replace(/\d+/, (numero) => String(Number(numero) + 0))
    const informe = auditarPregunta({ ...pregunta, opciones }, { mapa: MAPA })
    expect(informe.errores.some((error) => error.startsWith('opciones:'))).toBe(true)
  })

  it('detecta duplicados semánticos frente al banco', () => {
    const pregunta = preguntaDe('escala-carta')
    const informe = auditarPregunta(pregunta, {
      mapa: MAPA,
      existentes: [{ id: 'banco-9', enunciado: pregunta.enunciado }],
    })
    expect(informe.errores.some((error) => error.startsWith('duplicado:'))).toBe(true)
  })

  it('detecta una unidad que no existe', () => {
    const pregunta = preguntaDe('escala-carta')
    const informe = auditarPregunta({ ...pregunta, unidadId: 'unidad-inventada' }, { mapa: MAPA })
    expect(informe.aprobada).toBe(false)
    expect(informe.errores.some((error) => error.startsWith('unidad:'))).toBe(true)
  })

  it('separa aprobadas y cuarentena en un lote', () => {
    const { generadas } = generarLote({ semilla: 'auditoria', maximo: 8 })
    const resultado = auditarLote(generadas, { mapa: MAPA })
    expect(resultado.resumen.total).toBe(8)
    expect(resultado.resumen.aprobadas).toBe(7)
    expect(resultado.resumen.cuarentena).toBe(1)
    expect(resultado.cuarentena[0].pregunta.tarjetaId).toBe('ripa-vuelta-encontrada')
    expect(resultado.cuarentena[0].informe.errores[0]).toContain('cuarentena')
  })

  it('no aprueba por la confianza declarada: recalcula', () => {
    const pregunta = { ...preguntaDe('distancia-velocidad-tiempo'), confianza: 'alta' }
    const falsa = { ...pregunta, semilla: 123, opciones: ['1', '2', '3', '4'], correcta: 0 }
    expect(auditarPregunta(falsa, { mapa: MAPA }).aprobada).toBe(false)
  })
})
