import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'
import { generarDesdeHechos } from './generador-conocimiento.mjs'
import { clasificarRiesgo, puedePublicarAutomaticamente } from './riesgo.mjs'
import { verificarLote, verificarPregunta } from './verificador.mjs'

async function hechos() {
  return JSON.parse(await readFile('normativa/conocimiento/hechos.json', 'utf8'))
}

async function generadas() {
  const base = await hechos()
  return generarDesdeHechos(base, { semilla: '2026-12-10', maximo: 200 }).generadas
}

describe('generador desde hechos verificados', () => {
  it('genera preguntas solo con hechos comprobados y las hace trazables', async () => {
    const lista = await generadas()
    expect(lista.length).toBeGreaterThan(4)
    for (const pregunta of lista) {
      expect(pregunta.procedencia).toBe('conocimiento-verificado')
      expect(pregunta.hechos.length).toBeGreaterThan(0)
      expect(pregunta.fuenteUrl).toMatch(/^https:\/\/(www\.)?(boe\.es|www\.aemet\.es)\//)
      expect(pregunta.origenGeneracion).toBe('determinista')
      expect(pregunta.modeloIA).toBeNull()
      expect(new Set(pregunta.opciones).size).toBe(4)
    }
  })

  it('varía el contexto y no repite cifras idénticas', async () => {
    const lista = await generadas()
    const deMilla = lista.filter((pregunta) => pregunta.hechos.includes('milla-nautica-metros'))
    const enunciados = new Set(deMilla.map((pregunta) => pregunta.enunciado))
    expect(enunciados.size).toBe(deMilla.length)
  })

  it('no usa hechos pendientes o sustituidos', async () => {
    const base = await hechos()
    const pendiente = {
      ...base.hechos[0],
      id: 'hecho-pendiente',
      estadoVerificacion: 'pendiente',
      huellaDocumento: base.hechos[0].huellaDocumento,
    }
    const resultado = generarDesdeHechos({ ...base, hechos: [pendiente] })
    expect(resultado.generadas).toEqual([])
  })
})

describe('verificador semántico', () => {
  it('aprueba las preguntas bien construidas', async () => {
    const base = await hechos()
    const lista = await generadas()
    const informe = verificarLote(lista, { hechos: base, hoy: '2026-12-10' })
    expect(informe.resumen.rechazadas).toBe(0)
    expect(informe.aprobadas.length).toBe(lista.length)
  })

  it('detecta una respuesta alterada', async () => {
    const base = await hechos()
    const [pregunta] = (await generadas()).filter((item) => item.tipo === 'calculo')
    const rota = { ...pregunta, correcta: (pregunta.correcta + 1) % 4 }
    const informe = verificarPregunta(rota, { hechos: base, hoy: '2026-12-10' })
    expect(informe.aprobada).toBe(false)
    expect(informe.errores.some((error) => error.startsWith('calculo:'))).toBe(true)
  })

  it('detecta una fuente falsa', async () => {
    const base = await hechos()
    const [pregunta] = await generadas()
    const informe = verificarPregunta({ ...pregunta, fuenteUrl: 'https://ejemplo-falso.org/norma' }, { hechos: base })
    expect(informe.errores.some((error) => error.startsWith('fuente:'))).toBe(true)
  })

  it('detecta un hecho sustituido o contradictorio', async () => {
    const base = await hechos()
    const [pregunta] = await generadas()
    const hechosRotos = {
      ...base,
      hechos: base.hechos.map((hecho) =>
        hecho.id === pregunta.hechos[0] ? { ...hecho, estadoVerificacion: 'sustituido', sustituidoPor: 'otro' } : hecho
      ),
    }
    const informe = verificarPregunta(pregunta, { hechos: hechosRotos })
    expect(informe.errores.some((error) => /sustituido/.test(error))).toBe(true)
  })

  it('detecta un duplicado semántico', async () => {
    const base = await hechos()
    const [primera] = await generadas()
    const informe = verificarPregunta(primera, { hechos: base, existentes: [primera] })
    expect(informe.aprobada).toBe(true) // mismo id no cuenta como duplicado
    const copia = { ...primera, id: 'copia' }
    const segundo = verificarPregunta(copia, { hechos: base, existentes: [primera] })
    expect(segundo.errores.some((error) => error.startsWith('duplicado:'))).toBe(true)
  })

  it('detecta una explicación incoherente', async () => {
    const base = await hechos()
    const [pregunta] = await generadas()
    const explicaciones = [...pregunta.explicaciones]
    const correcta = explicaciones[pregunta.correcta]
    explicaciones[pregunta.correcta] = 'No es correcto: esta opción no es la buena.'
    explicaciones[(pregunta.correcta + 1) % 4] = correcta
    const informe = verificarPregunta({ ...pregunta, explicaciones }, { hechos: base })
    expect(informe.errores.some((error) => error.startsWith('explicaciones:'))).toBe(true)
  })

  it('marca una pregunta sin hecho citado', async () => {
    const base = await hechos()
    const [pregunta] = await generadas()
    const informe = verificarPregunta({ ...pregunta, hechos: [] }, { hechos: base })
    expect(informe.errores.some((error) => /no cita ningún hecho/.test(error))).toBe(true)
  })
})

describe('niveles de riesgo', () => {
  it('un cálculo con un hecho de riesgo bajo es nivel A, pero no publicable', async () => {
    const base = await hechos()
    const lista = await generadas()
    const pregunta = lista.find((item) => item.tipo === 'calculo' && item.hechos[0] === 'milla-nautica-metros')
    const informe = verificarPregunta(pregunta, { hechos: base })
    const nivel = clasificarRiesgo(pregunta, { informe, hechos: base.hechos })
    expect(nivel.nivel).toBe('A')
    expect(puedePublicarAutomaticamente(nivel)).toEqual({
      permitido: false,
      motivo: expect.stringContaining('desactivada'),
    })
  })

  it('el RIPA de riesgo alto queda en cuarentena', async () => {
    const base = await hechos()
    const lista = await generadas()
    const pregunta = lista.find((item) => item.hechos.includes('ripa-vuelta-encontrada'))
    const informe = verificarPregunta(pregunta, { hechos: base })
    const nivel = clasificarRiesgo(pregunta, { informe, hechos: base.hechos })
    expect(nivel.nivel).toBe('C')
    expect(nivel.publicable).toBe(false)
  })

  it('una pregunta rechazada es siempre nivel C', async () => {
    const nivel = clasificarRiesgo({}, { informe: { aprobada: false, errores: ['x'], avisos: [] }, hechos: [] })
    expect(nivel.nivel).toBe('C')
  })

  it('una pregunta asistida por IA nunca es nivel A', async () => {
    const base = await hechos()
    const lista = await generadas()
    const determinista = lista.find((item) => item.tipo === 'calculo' && item.hechos[0] === 'milla-nautica-metros')
    const ia = { ...determinista, id: 'ia-milla', origenGeneracion: 'ia', modeloIA: 'modelo-prueba' }
    const informe = verificarPregunta(ia, { hechos: base })
    const nivel = clasificarRiesgo(ia, { informe, hechos: base.hechos })
    expect(nivel.nivel).toBe('B')
    expect(nivel.publicable).toBe(false)
  })
})

describe('verificador: procedencia, vigencia y revisión de IA', () => {
  it('rechaza una pregunta cuya revisión de IA discrepa', async () => {
    const base = await hechos()
    const [pregunta] = await generadas()
    const informe = verificarPregunta(
      { ...pregunta, origenGeneracion: 'ia', modeloIA: 'm', revisionIA: { coincide: false, problemas: ['x'], confianza: 'alta' } },
      { hechos: base }
    )
    expect(informe.aprobada).toBe(false)
    expect(informe.errores.some((error) => error.startsWith('revision-ia:'))).toBe(true)
  })

  it('manda a cuarentena una respuesta numérica de IA sin recálculo verificable', async () => {
    const base = await hechos()
    const lista = await generadas()
    const numerica = lista.find((item) => item.tipo === 'calculo')
    const ia = {
      ...numerica,
      origenGeneracion: 'ia',
      tipo: 'conceptual',
      modeloIA: 'm',
      opciones: ['1852 metros', '1609 metros', '1000 metros', '1500 metros'],
    }
    const informe = verificarPregunta(ia, { hechos: base })
    expect(informe.errores.some((error) => /no se puede recalcular/.test(error))).toBe(true)
  })

  it('rechaza un hecho que no está vigente', async () => {
    const base = await hechos()
    const [pregunta] = await generadas()
    const baseVieja = {
      ...base,
      hechos: base.hechos.map((hecho) =>
        hecho.id === pregunta.hechos[0] ? { ...hecho, estadoVigencia: 'modificada' } : hecho
      ),
    }
    const informe = verificarPregunta(pregunta, { hechos: baseVieja })
    expect(informe.errores.some((error) => error.startsWith('vigencia:'))).toBe(true)
  })

  it('rechaza una evidencia manipulada en el hecho citado', async () => {
    const base = await hechos()
    const [pregunta] = await generadas()
    const baseRota = {
      ...base,
      hechos: base.hechos.map((hecho) =>
        hecho.id === pregunta.hechos[0] ? { ...hecho, evidencia: `${hecho.evidencia} alterada` } : hecho
      ),
    }
    const informe = verificarPregunta(pregunta, { hechos: baseRota })
    expect(informe.errores.some((error) => /no coincide con su huella/.test(error))).toBe(true)
  })

  it('rechaza un hecho derivado si falta una dependencia comprobada', async () => {
    const base = await hechos()
    const [pregunta] = (await generadas()).filter((item) => item.hechos[0] === 'distancia-velocidad-tiempo')
    const baseRota = {
      ...base,
      hechos: base.hechos.map((hecho) =>
        hecho.id === 'nudo-milla-por-hora' ? { ...hecho, estadoVerificacion: 'pendiente' } : hecho
      ),
    }
    const informe = verificarPregunta(pregunta, { hechos: baseRota })
    expect(informe.aprobada).toBe(false)
    expect(informe.errores.some((error) => /dependencia/.test(error))).toBe(true)
  })
})
