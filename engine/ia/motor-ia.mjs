// Integración real de las tareas de IA en el pipeline de NAUTEMA.
//
// - Sin proveedor disponible no se hace ninguna llamada: estado «desactivada».
// - Con proveedor configurado se ejecutan, dentro del presupuesto, las cinco
//   tareas: generación desde hechos comprobados, clasificación de fragmentos,
//   revisión semántica, detección de contradicciones y originalidad.
// - Cualquier fallo se registra y se devuelve al pipeline; nunca lanza una
//   excepción que rompa la ejecución determinista.
// - La IA no añade hechos verificados: las contradicciones y los hechos nuevos
//   quedan como propuestas separadas de la base.
import { crearCliente, ErrorIA, estadoPublico } from './proveedor.mjs'
import {
  clasificarInformacion,
  detectarContradicciones,
  evaluarOriginalidad,
  generarPreguntas,
  revisarSemantica,
} from './tareas.mjs'

const ORDEN_RIESGO = { bajo: 0, medio: 1, alto: 2 }
const CODIGOS_LIMITE = new Set(['cuota', 'tokens', 'tiempo', 'tamano'])
const CODIGOS_BLOQUEANTES = new Set(['cuota', 'tokens', 'clave', 'base-url', 'desactivada', 'configuracion'])

function riesgoMaximo(hechos) {
  return hechos.reduce((maximo, hecho) => {
    return (ORDEN_RIESGO[hecho.riesgo] ?? 0) > (ORDEN_RIESGO[maximo] ?? 0) ? hecho.riesgo : maximo
  }, 'bajo')
}

function titulacionesDe(hechos) {
  return [...new Set(hechos.flatMap((hecho) => hecho.titulaciones ?? []))]
}

function nuevoResumen(configuracion) {
  return {
    estado: configuracion?.disponible ? 'disponible' : 'desactivada',
    motivo: configuracion?.disponible ? null : configuracion?.motivo ?? 'sin proveedor configurado',
    publico: estadoPublico(configuracion ?? { disponible: false }),
    consumo: {
      peticiones: 0,
      tokensEntrada: 0,
      tokensSalida: 0,
      tokensTotales: 0,
      errores: 0,
      maxPeticiones: configuracion?.maxPeticiones ?? null,
      maxTokensTotales: configuracion?.maxTokensTotales ?? null,
    },
    tareas: {
      generacion: { ejecutada: false, exitos: 0, fallos: 0, motivo: null, propuestas: 0 },
      clasificacion: { ejecutada: false, exitos: 0, fallos: 0, motivo: null, clasificados: 0 },
      revision: { ejecutada: false, exitos: 0, fallos: 0, motivo: null, revisadas: 0 },
      contradicciones: { ejecutada: false, exitos: 0, fallos: 0, motivo: null, detectadas: 0 },
      originalidad: { ejecutada: false, exitos: 0, fallos: 0, motivo: null, evaluadas: 0 },
    },
    errores: [],
    advertencias: [],
    preguntasIA: [],
    preguntasRevisadas: [],
    clasificaciones: [],
    contradicciones: [],
    propuestasHechos: [],
    llamadas: 0,
    exitos: 0,
  }
}

function aplicarConsumo(resumen, cliente) {
  if (!cliente) return
  const c = cliente.consumo ?? {}
  resumen.consumo = {
    ...resumen.consumo,
    peticiones: Number(c.peticiones ?? 0),
    tokensEntrada: Number(c.tokensEntrada ?? 0),
    tokensSalida: Number(c.tokensSalida ?? 0),
    tokensTotales: Number(c.tokensTotales ?? 0),
    errores: Number(c.errores ?? 0),
  }
  resumen.llamadas = resumen.consumo.peticiones
}

/**
 * Ejecuta las tareas de IA permitidas.
 *
 * @param {object} opciones
 * @param {object} opciones.configuracion configuración de `leerConfiguracion`
 * @param {object} opciones.hechos base de hechos completa (solo se usan comprobados)
 * @param {object[]} [opciones.preguntas] preguntas candidatas para revisión
 * @param {object[]} [opciones.existentes] preguntas del banco para comparar originalidad
 * @param {object[]} [opciones.fragmentos] fragmentos externos a clasificar
 * @param {string[]} [opciones.unidades] unidades válidas para clasificar
 * @param {object[]} [opciones.propuestasHechos] hechos pendientes a comparar
 * @param {string} [opciones.unidadId] unidad preferida para generar preguntas
 * @param {object} [opciones.cliente] cliente inyectable para pruebas
 * @param {Function} [opciones.fetchImpl] fetch inyectable para pruebas
 * @param {Function} [opciones.resolverDns] resolutor DNS inyectable
 */
export async function ejecutarMotorIA({
  configuracion,
  hechos,
  preguntas = [],
  existentes = [],
  fragmentos = [],
  unidades = [],
  propuestasHechos = [],
  unidadId = null,
  cliente: clienteInyectado = null,
  fetchImpl = fetch,
  resolverDns = null,
  ahora = new Date().toISOString(),
  hoy = ahora.slice(0, 10),
} = {}) {
  const resumen = nuevoResumen(configuracion)
  const comprobados = (hechos?.hechos ?? []).filter((hecho) => hecho.estadoVerificacion === 'comprobado')
  const pendientes = propuestasHechos.length > 0
    ? propuestasHechos
    : (hechos?.hechos ?? []).filter((hecho) => hecho.estadoVerificacion !== 'comprobado')

  if (!configuracion?.disponible && !clienteInyectado) {
    resumen.advertencias.push('IA desactivada: el pipeline sigue solo con las herramientas deterministas.')
    return resumen
  }

  let cliente = clienteInyectado
  if (!cliente) {
    try {
      cliente = crearCliente(configuracion, { fetchImpl, resolverDns })
    } catch (error) {
      resumen.estado = 'fallida'
      resumen.motivo = error instanceof Error ? error.message : String(error)
      resumen.errores.push({ tarea: 'configuracion', codigo: error?.codigo ?? 'configuracion', mensaje: resumen.motivo })
      return resumen
    }
  }

  let detenida = false
  const modelo = configuracion?.modelo ?? cliente.configuracion?.modelo ?? null
  const proveedor = configuracion?.proveedor ?? cliente.configuracion?.proveedor ?? null

  const registrarFallo = (tarea, error) => {
    const info = resumen.tareas[tarea]
    if (info.ejecutada) info.fallos += 1
    const codigo = error?.codigo ?? 'ia'
    const mensaje = error instanceof Error ? error.message : String(error)
    resumen.errores.push({ tarea, codigo, mensaje: String(mensaje).slice(0, 300) })
    if (CODIGOS_LIMITE.has(codigo)) {
      resumen.estado = resumen.exitos > 0 ? 'disponible' : 'limitada'
      resumen.advertencias.push(`IA limitada en la tarea ${tarea}: ${codigo}.`)
    } else if (!resumen.estado || resumen.estado === 'disponible') {
      if (resumen.exitos === 0 && CODIGOS_BLOQUEANTES.has(codigo)) resumen.estado = 'fallida'
      else if (resumen.exitos === 0 && CODIGOS_LIMITE.has(codigo)) resumen.estado = 'limitada'
    }
    if (CODIGOS_BLOQUEANTES.has(codigo)) {
      detenida = true
      resumen.motivo = `IA detenida: ${codigo}`
    }
  }

  const ejecutar = async (tarea, fn, { requiere = true } = {}) => {
    const info = resumen.tareas[tarea]
    if (detenida) {
      info.motivo = info.motivo ?? 'presupuesto o autorización de IA agotados'
      return null
    }
    if (!requiere) {
      info.motivo = info.motivo ?? 'sin datos aplicables en esta ejecución'
      return null
    }
    info.ejecutada = true
    try {
      const resultado = await fn()
      info.exitos += 1
      resumen.exitos += 1
      if (resumen.estado === 'limitada' || resumen.estado === 'fallida') resumen.estado = 'disponible'
      resumen.motivo = null
      return resultado
    } catch (error) {
      registrarFallo(tarea, error)
      return null
    } finally {
      aplicarConsumo(resumen, cliente)
    }
  }

  // 1. Generación de preguntas desde hechos comprobados.
  const disponibles = unidadId ? comprobados.filter((hecho) => hecho.unidades.includes(unidadId)) : comprobados
  const seleccion = (disponibles.length > 0 ? disponibles : comprobados).slice(0, 5)
  let generadas = null
  if (!detenida && seleccion.length > 0) {
    generadas = await ejecutar('generacion', () =>
      generarPreguntas(cliente, { hechos: seleccion, unidadId: unidadId ?? seleccion[0].unidades[0], cantidad: 2 })
    )
  } else if (seleccion.length === 0) {
    resumen.tareas.generacion.motivo = 'no hay hechos comprobados para generar'
  }
  if (generadas) {
    generadas.forEach((propuesta, indice) => {
      const usados = propuesta.hechos.map((id) => seleccion.find((hecho) => hecho.id === id)).filter(Boolean)
      if (usados.length === 0) return
      const principal = usados[0]
      const id = `ia-${principal.id}-${indice}-${ahora.replace(/[^0-9]/g, '').slice(0, 14)}`
      const pregunta = {
        id,
        unidadId: unidadId ?? principal.unidades[0],
        titulaciones: titulacionesDe(usados),
        conceptos: [...new Set(usados.map((hecho) => hecho.concepto))],
        dificultad: 2,
        tipo: 'conceptual',
        enunciado: propuesta.enunciado,
        opciones: propuesta.opciones,
        correcta: propuesta.correcta,
        explicaciones: propuesta.explicaciones,
        explicacion: usados.map((hecho) => hecho.enunciado).join(' '),
        fuente: `${principal.fuente.titulo} · ${principal.fuente.referencia}`,
        referencia: principal.fuente.referencia,
        fuenteUrl: principal.fuente.url,
        hechos: propuesta.hechos,
        nivelRiesgo: riesgoMaximo(usados),
        origenConocimiento: principal.origen,
        estadoVigencia: 'vigente',
        fechaComprobacion: principal.fechaConsulta,
        fechaRevision: principal.fechaRevision,
        fechaVerificacion: hoy,
        fechaGeneracion: ahora,
        origenGeneracion: 'ia',
        tipoGeneracion: 'ia-asistida',
        modeloIA: modelo,
        proveedorIA: proveedor,
        estado: 'pendiente',
        revisionIA: null,
        originalidadIA: null,
      }
      resumen.preguntasIA.push(pregunta)
    })
    resumen.tareas.generacion.propuestas = resumen.preguntasIA.length
  }

  // 2. Clasificación de documentos y fragmentos externos.
  const textos = (fragmentos ?? [])
    .map((fragmento) => (typeof fragmento === 'string' ? fragmento : fragmento?.texto ?? fragmento?.evidencia ?? ''))
    .map((texto) => String(texto).trim())
    .filter((texto) => texto.length > 0)
  if (!detenida && textos.length > 0 && unidades.length > 0) {
    const clasificacion = await ejecutar('clasificacion', () =>
      clasificarInformacion(cliente, { fragmentos: textos, unidades })
    )
    if (clasificacion) {
      resumen.clasificaciones = clasificacion
      resumen.tareas.clasificacion.clasificados = clasificacion.length
    }
  } else {
    resumen.tareas.clasificacion.motivo =
      unidades.length === 0 ? 'sin unidades válidas para clasificar' : 'sin fragmentos externos para clasificar'
  }

  // 3. Revisión semántica de preguntas candidatas (primero las generadas por IA).
  const aRevisar = [...resumen.preguntasIA, ...preguntas].filter((pregunta) => pregunta?.enunciado).slice(0, 3)
  if (!detenida && aRevisar.length > 0) {
    for (const original of aRevisar) {
      if (detenida) break
      const esIA = resumen.preguntasIA.includes(original)
      // Las deterministas se copian para no modificar los objetos del generador.
      const pregunta = esIA ? original : { ...original }
      const ids = new Set(pregunta.hechos ?? [])
      const usados = comprobados.filter((hecho) => ids.has(hecho.id))
      if (usados.length === 0) continue
      const revision = await ejecutar('revision', () =>
        revisarSemantica(cliente, {
          pregunta: {
            enunciado: pregunta.enunciado,
            opciones: pregunta.opciones,
            correcta: pregunta.correcta,
            explicaciones: pregunta.explicaciones,
          },
          hechos: usados,
        })
      )
      if (revision) {
        pregunta.revisionIA = { ...revision, modelo: modelo, proveedor: proveedor, revisadoEl: ahora }
        if (!esIA) resumen.preguntasRevisadas.push(pregunta)
        resumen.tareas.revision.revisadas += 1
      }
    }
  } else if (aRevisar.length === 0) {
    resumen.tareas.revision.motivo = 'sin preguntas candidatas para revisar'
  }

  // 4. Detección de contradicciones con hechos propuestos o pendientes.
  const aComparar = pendientes.filter((hecho) => hecho?.id && hecho?.enunciado).slice(0, 2)
  if (!detenida && aComparar.length > 0 && comprobados.length > 0) {
    for (const hecho of aComparar) {
      if (detenida) break
      const resultado = await ejecutar('contradicciones', () =>
        detectarContradicciones(cliente, {
          hecho: { id: hecho.id, enunciado: hecho.enunciado, concepto: hecho.concepto ?? null },
          existentes: comprobados.map((item) => ({ id: item.id, enunciado: item.enunciado, concepto: item.concepto })),
        })
      )
      if (resultado) {
        for (const contradiccion of resultado.contradicciones) {
          resumen.contradicciones.push({
            hechoPropuesto: hecho.id,
            hechoComprobado: contradiccion.hechoId,
            motivo: contradiccion.motivo,
            confianza: resultado.confianza,
            estado: 'propuesta',
          })
        }
        resumen.tareas.contradicciones.detectadas += resultado.contradicciones.length
      }
    }
    // Las propuestas de hechos nuevos nunca entran en la base como comprobadas.
    resumen.propuestasHechos = aComparar.map((hecho) => ({
      id: hecho.id,
      concepto: hecho.concepto ?? null,
      enunciado: hecho.enunciado,
      estadoVerificacion: 'propuesta',
      origenPropuesta: 'ia',
      requiereRevision: true,
    }))
  } else if (aComparar.length === 0) {
    resumen.tareas.contradicciones.motivo = 'no hay hechos pendientes que comparar'
  } else {
    resumen.tareas.contradicciones.motivo = 'no hay hechos comprobados con los que comparar'
  }

  // 5. Evaluación de originalidad de las preguntas asistidas por IA.
  if (!detenida && resumen.preguntasIA.length > 0) {
    const comparadas = [...existentes, ...preguntas].filter((pregunta) => pregunta?.id && pregunta?.enunciado).slice(0, 30)
    for (const pregunta of resumen.preguntasIA.slice(0, 2)) {
      if (detenida) break
      const resultado = await ejecutar('originalidad', () =>
        evaluarOriginalidad(cliente, {
          pregunta: { enunciado: pregunta.enunciado, opciones: pregunta.opciones },
          comparadas,
        })
      )
      if (resultado) {
        pregunta.originalidadIA = { ...resultado, modelo: modelo, proveedor: proveedor, revisadoEl: ahora }
        resumen.tareas.originalidad.evaluadas += 1
      }
    }
  } else if (resumen.preguntasIA.length === 0) {
    resumen.tareas.originalidad.motivo = 'no hay preguntas asistidas por IA que evaluar'
  }

  aplicarConsumo(resumen, cliente)

  // Estado final coherente con lo ocurrido.
  if (resumen.exitos > 0) {
    const soloLimite =
      resumen.errores.length > 0 &&
      resumen.errores.every((error) => CODIGOS_LIMITE.has(error.codigo) || error.codigo === 'formato') &&
      resumen.errores.some((error) => CODIGOS_LIMITE.has(error.codigo))
    resumen.estado = soloLimite ? 'limitada' : 'disponible'
  } else if (resumen.errores.length > 0) {
    const hayLimite = resumen.errores.some((error) => CODIGOS_LIMITE.has(error.codigo))
    resumen.estado = hayLimite ? 'limitada' : 'fallida'
  } else if (resumen.tareas && Object.values(resumen.tareas).every((tarea) => tarea.motivo && !tarea.ejecutada)) {
    resumen.estado = 'disponible'
  }
  if (resumen.estado === 'fallida' && !resumen.motivo) resumen.motivo = 'las tareas de IA no han podido completarse'
  return resumen
}

/**
 * Preguntas deterministas revisadas por IA: se devuelven copias con el campo
 * `revisionIA` añadido, sin modificar el objeto original.
 */
export function adjuntarRevisiones(preguntas, resumenIA) {
  if (!resumenIA?.preguntasRevisadas?.length) return preguntas
  const porId = new Map(resumenIA.preguntasRevisadas.map((pregunta) => [pregunta.id, pregunta]))
  return preguntas.map((pregunta) => (porId.has(pregunta.id) ? porId.get(pregunta.id) : pregunta))
}
