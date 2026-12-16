import { describe, expect, it, vi } from 'vitest'
import { cargarHechos } from '../conocimiento-verificado.mjs'
import { adjuntarRevisiones, ejecutarMotorIA } from './motor-ia.mjs'
import { ErrorIA } from './proveedor.mjs'
import { verificarLote } from '../verificador.mjs'

const CONFIG = {
  disponible: true,
  motivo: null,
  proveedor: 'compatible',
  baseUrl: 'https://ia.example.org/v1',
  modelo: 'modelo-prueba',
  clave: 'clave-secreta',
  maxPeticiones: 20,
  maxTokens: 1200,
  maxTokensTotales: 20000,
  maxRespuestaBytes: 200000,
  timeoutMs: 5000,
  temperatura: 0.2,
}

const PREGUNTA_VALIDA = {
  preguntas: [
    {
      enunciado: '¿Qué período abarca la navegación nocturna según el Real Decreto 875/2014?',
      opciones: [
        'Toda navegación que se realiza entre el ocaso y el orto.',
        'Toda navegación que se realiza entre el orto y el ocaso.',
        'La navegación realizada con luz artificial.',
        'La navegación realizada con visibilidad reducida.',
      ],
      correcta: 0,
      explicaciones: [
        'Correcto: el artículo 3 define la navegación nocturna entre el ocaso y el orto.',
        'No es correcto: entre el orto y el ocaso es la navegación diurna.',
        'No es correcto: la norma no define la navegación nocturna por la luz artificial.',
        'No es correcto: la visibilidad reducida no determina la navegación nocturna.',
      ],
      hechos: ['navegacion-nocturna'],
    },
  ],
}

function clienteGuion(guion = {}) {
  const llamadas = []
  const consumo = { peticiones: 0, tokensEntrada: 0, tokensSalida: 0, tokensTotales: 0, errores: 0 }
  const porDefecto = {
    generacion: PREGUNTA_VALIDA,
    clasificacion: { clasificacion: [{ indice: 0, unidadId: 'ripa', motivo: 'trata de maniobras' }] },
    revision: { coincide: true, problemas: [], confianza: 'alta' },
    contradicciones: { contradicciones: [{ hechoId: 'milla-nautica-metros', motivo: 'dice otra cifra' }], confianza: 'media' },
    originalidad: { original: true, parecidoCon: null, motivo: 'enunciado distinto', confianza: 'alta' },
  }
  const respuestas = { ...porDefecto, ...guion }
  return {
    llamadas,
    consumo,
    configuracion: { proveedor: 'compatible', modelo: 'modelo-prueba' },
    async completar({ usuario }) {
      llamadas.push(usuario)
      consumo.peticiones += 1
      consumo.tokensEntrada += 10
      consumo.tokensSalida += 5
      consumo.tokensTotales += 15
      const tipo = /^Genera \d+ preguntas/m.test(usuario)
        ? 'generacion'
        : /^Clasifica cada fragmento/m.test(usuario)
          ? 'clasificacion'
          : /^Revisa si la pregunta/m.test(usuario)
            ? 'revision'
            : /^Compara el hecho nuevo/m.test(usuario)
              ? 'contradicciones'
              : /^Compara la pregunta nueva/m.test(usuario)
                ? 'originalidad'
                : 'desconocida'
      const respuesta = respuestas[tipo] ?? respuestas.desconocida
      if (typeof respuesta === 'function') return respuesta(usuario)
      if (respuesta instanceof Error) throw respuesta
      return { texto: typeof respuesta === 'string' ? respuesta : JSON.stringify(respuesta), modelo: 'modelo-prueba', consumo: { ...consumo } }
    },
  }
}

describe('motor de IA integrado', () => {
  it('sin proveedor queda desactivado y no ejecuta ninguna tarea', async () => {
    const hechos = await cargarHechos()
    const resultado = await ejecutarMotorIA({
      configuracion: { disponible: false, motivo: 'sin proveedor configurado', proveedor: null },
      hechos,
      preguntas: [],
      fragmentos: ['texto externo de prueba'],
      unidades: ['ripa'],
    })
    expect(resultado.estado).toBe('desactivada')
    expect(resultado.llamadas).toBe(0)
    expect(resultado.consumo.peticiones).toBe(0)
    expect(resultado.preguntasIA).toEqual([])
    for (const tarea of Object.values(resultado.tareas)) {
      expect(tarea.ejecutada).toBe(false)
    }
  })

  it('ejecuta realmente las cinco tareas con un proveedor activado', async () => {
    const hechos = await cargarHechos()
    const cliente = clienteGuion()
    const baseAntes = JSON.stringify(hechos)
    const resultado = await ejecutarMotorIA({
      configuracion: CONFIG,
      hechos,
      cliente,
      unidadId: 'legislacion',
      existentes: [{ id: 'banco-1', enunciado: '¿Cuántos metros tiene una milla?' }],
      fragmentos: ['Un buque debe mantenerse apartado cuando alcanza a otro.'],
      unidades: ['ripa', 'legislacion'],
      propuestasHechos: [{ id: 'propuesta-milla', concepto: 'Milla', enunciado: 'Una milla náutica serían 1000 metros.' }],
      ahora: '2026-12-16T10:00:00.000Z',
      hoy: '2026-12-16',
    })

    expect(resultado.estado).toBe('disponible')
    for (const nombre of ['generacion', 'clasificacion', 'revision', 'contradicciones', 'originalidad']) {
      expect(resultado.tareas[nombre].ejecutada, nombre).toBe(true)
      expect(resultado.tareas[nombre].exitos, nombre).toBeGreaterThan(0)
      expect(resultado.tareas[nombre].fallos, nombre).toBe(0)
    }
    expect(resultado.preguntasIA).toHaveLength(1)
    const pregunta = resultado.preguntasIA[0]
    expect(pregunta.origenGeneracion).toBe('ia')
    expect(pregunta.tipoGeneracion).toBe('ia-asistida')
    expect(pregunta.modeloIA).toBe('modelo-prueba')
    expect(pregunta.proveedorIA).toBe('compatible')
    expect(pregunta.hechos).toEqual(['navegacion-nocturna'])
    expect(pregunta.revisionIA.coincide).toBe(true)
    expect(pregunta.originalidadIA.original).toBe(true)
    expect(resultado.clasificaciones[0].unidadId).toBe('ripa')
    expect(resultado.contradicciones[0]).toMatchObject({
      hechoPropuesto: 'propuesta-milla',
      hechoComprobado: 'milla-nautica-metros',
      estado: 'propuesta',
    })
    // La IA no añade hechos verificados ni modifica la base.
    expect(resultado.propuestasHechos[0].estadoVerificacion).toBe('propuesta')
    expect(JSON.stringify(hechos)).toBe(baseAntes)
    // La pregunta de IA pasa el verificador determinista, pero su riesgo es C.
    const verificacion = verificarLote(resultado.preguntasIA, { hechos, existentes: [] })
    expect(verificacion.aprobadas).toHaveLength(1)
    // El consumo se registra y la clave nunca aparece.
    expect(resultado.consumo.peticiones).toBe(resultado.llamadas)
    expect(resultado.consumo.tokensTotales).toBe(15 * resultado.llamadas)
    expect(JSON.stringify(resultado)).not.toContain('clave-secreta')
  })

  it('revisa preguntas deterministas sin modificar el original', async () => {
    const hechos = await cargarHechos()
    const cliente = clienteGuion({ generacion: new ErrorIA('omitir generación', { codigo: 'formato' }) })
    const determinista = {
      id: 'det-1',
      unidadId: 'legislacion',
      enunciado: '¿Cómo se define la navegación nocturna?',
      opciones: ['Entre el ocaso y el orto.', 'Entre el orto y el ocaso.', 'Con luz artificial.', 'Con niebla.'],
      correcta: 0,
      explicaciones: ['Correcto: entre el ocaso y el orto.', 'No es correcto: es diurna.', 'No es correcto: no depende de la luz.', 'No es correcto: no depende de la niebla.'],
      tipo: 'conceptual',
      hechos: ['navegacion-nocturna'],
    }
    const resultado = await ejecutarMotorIA({
      configuracion: CONFIG,
      hechos,
      cliente,
      unidadId: 'legislacion',
      preguntas: [determinista],
    })
    expect(resultado.preguntasRevisadas).toHaveLength(1)
    expect(resultado.preguntasRevisadas[0].revisionIA.coincide).toBe(true)
    expect(determinista.revisionIA).toBeUndefined()
    const revisadas = adjuntarRevisiones([determinista], resultado)
    expect(revisadas[0].revisionIA.coincide).toBe(true)
    expect(determinista.revisionIA).toBeUndefined()
  })

  it('descarta una respuesta que no cumple el contrato y registra el fallo', async () => {
    const hechos = await cargarHechos()
    const cliente = clienteGuion({ generacion: 'esto no es JSON' })
    const resultado = await ejecutarMotorIA({
      configuracion: CONFIG,
      hechos,
      cliente,
      unidadId: 'legislacion',
    })
    expect(resultado.preguntasIA).toEqual([])
    expect(resultado.tareas.generacion.fallos).toBe(1)
    expect(resultado.errores[0].tarea).toBe('generacion')
    expect(resultado.errores[0].codigo).toBe('formato')
    expect(resultado.estado).toBe('fallida')
  })

  it('bloquea una pregunta que cita un hecho inventado', async () => {
    const hechos = await cargarHechos()
    const inventada = { preguntas: [{ ...PREGUNTA_VALIDA.preguntas[0], hechos: ['hecho-inventado'] }] }
    const cliente = clienteGuion({ generacion: inventada })
    const resultado = await ejecutarMotorIA({
      configuracion: CONFIG,
      hechos,
      cliente,
      unidadId: 'legislacion',
    })
    expect(resultado.preguntasIA).toEqual([])
    expect(resultado.tareas.generacion.fallos).toBe(1)
    expect(resultado.errores.some((error) => /hecho que no se le ha dado/.test(error.mensaje))).toBe(true)
  })

  it('con cuota agotada pasa a estado limitada y no rompe el pipeline', async () => {
    const hechos = await cargarHechos()
    const cliente = clienteGuion({ generacion: new ErrorIA('Cuota agotada en el proveedor', { codigo: 'cuota', reintentable: true }) })
    const resultado = await ejecutarMotorIA({
      configuracion: CONFIG,
      hechos,
      cliente,
      unidadId: 'legislacion',
    })
    expect(resultado.estado).toBe('limitada')
    expect(resultado.errores[0].codigo).toBe('cuota')
    expect(resultado.preguntasIA).toEqual([])
    // El generador determinista sigue disponible.
    const { generarDesdeHechos } = await import('../generador-conocimiento.mjs')
    expect(generarDesdeHechos(hechos, { maximo: 5 }).generadas.length).toBeGreaterThan(0)
  })

  it('con clave incorrecta pasa a fallida y no lanza la excepción al pipeline', async () => {
    const hechos = await cargarHechos()
    const cliente = clienteGuion({ generacion: new ErrorIA('La clave del proveedor no es válida', { codigo: 'clave' }) })
    const resultado = await ejecutarMotorIA({
      configuracion: CONFIG,
      hechos,
      cliente,
      unidadId: 'legislacion',
    })
    expect(resultado.estado).toBe('fallida')
    expect(resultado.motivo).toMatch(/clave/)
    expect(resultado.errores[0].codigo).toBe('clave')
    expect(resultado.tareas.clasificacion.ejecutada).toBe(false)
  })

  it('un fallo de red tampoco interrumpe el pipeline', async () => {
    const hechos = await cargarHechos()
    const cliente = clienteGuion({ generacion: new ErrorIA('Fallo de red con el proveedor: ECONNRESET', { codigo: 'red', reintentable: true }) })
    const resultado = await ejecutarMotorIA({
      configuracion: CONFIG,
      hechos,
      cliente,
      unidadId: 'legislacion',
    })
    expect(resultado.estado).toBe('fallida')
    expect(resultado.errores[0].codigo).toBe('red')
  })

  it('no envía la clave en el estado público ni en los errores', async () => {
    const hechos = await cargarHechos()
    const cliente = clienteGuion({ generacion: new ErrorIA('Fallo de red con el proveedor: timeout', { codigo: 'red' }) })
    const resultado = await ejecutarMotorIA({
      configuracion: { ...CONFIG, clave: 'NO-DEBE-SALIR-123' },
      hechos,
      cliente,
      unidadId: 'legislacion',
    })
    expect(JSON.stringify(resultado)).not.toContain('NO-DEBE-SALIR-123')
  })
})
