// Auditor automático independiente.
// Combina comprobaciones deterministas (estructura, fuente, recálculo con la
// semilla, duplicados) con la posibilidad de una segunda revisión externa.
// Una puntuación del propio generador nunca basta para publicar.
import { tarjetaPorId } from './conocimiento.mjs'
import { construirPregunta, similitud } from './generador.mjs'

export const FUENTE_VERIFICABLE = /RIPA|RD\s|Real Decreto|Ley\s|Orden\s|Resoluci|Conversi|Definici|Rumbo|Uso de la carta|Cálculo/i
const PARECIDO = 0.82

function esTexto(valor, minimo) {
  return typeof valor === 'string' && valor.trim().length >= minimo
}

function empiezaCorrecto(texto) {
  return typeof texto === 'string' && /^\s*correcto\b/i.test(texto)
}

function numerosDe(texto) {
  const encontrados = String(texto).match(/-?\d+(?:[.,]\d+)?/g) ?? []
  return encontrados.map((numero) => Number(numero.replace(',', '.'))).sort((a, b) => a - b)
}

function mismaCifra(a, b) {
  const numerosA = numerosDe(a)
  const numerosB = numerosDe(b)
  return numerosA.length > 0 && numerosA.length === numerosB.length && numerosA.every((numero, i) => numero === numerosB[i])
}

function estructura(pregunta, errores, avisos) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(String(pregunta.id ?? ''))) {
    errores.push('id: el identificador no es válido.')
  }
  if (!esTexto(pregunta.enunciado, 15)) {
    errores.push('enunciado: falta o es demasiado corto.')
  } else if (!/[?.]$/.test(pregunta.enunciado.trim())) {
    avisos.push('enunciado: no termina en pregunta.')
  }
  if (!Array.isArray(pregunta.opciones) || pregunta.opciones.length !== 4) {
    errores.push('opciones: debe haber exactamente cuatro.')
    return
  }
  const normalizadas = pregunta.opciones.map((opcion) => String(opcion).trim().toLowerCase())
  if (normalizadas.some((opcion) => opcion.length === 0)) errores.push('opciones: hay una opción vacía.')
  if (new Set(normalizadas).size !== normalizadas.length) errores.push('opciones: hay opciones repetidas.')
  for (let i = 0; i < pregunta.opciones.length; i += 1) {
    for (let j = i + 1; j < pregunta.opciones.length; j += 1) {
      if (mismaCifra(pregunta.opciones[i], pregunta.opciones[j])) {
        errores.push(`opciones: las opciones ${i + 1} y ${j + 1} tienen la misma cifra.`)
      }
    }
  }
  if (!Number.isInteger(pregunta.correcta) || pregunta.correcta < 0 || pregunta.correcta >= 4) {
    errores.push('correcta: el índice está fuera de rango.')
  }
  if (!Array.isArray(pregunta.explicaciones) || pregunta.explicaciones.length !== 4) {
    errores.push('explicaciones: debe haber una por opción.')
    return
  }
  pregunta.explicaciones.forEach((texto, indice) => {
    if (!esTexto(texto, 20)) errores.push(`explicaciones: la opción ${indice + 1} no tiene explicación suficiente.`)
  })
  const marcadas = pregunta.explicaciones.filter((texto) => empiezaCorrecto(texto))
  if (marcadas.length !== 1) errores.push(`explicaciones: hay ${marcadas.length} marcadas como correctas.`)
  if (Number.isInteger(pregunta.correcta) && !empiezaCorrecto(pregunta.explicaciones[pregunta.correcta])) {
    errores.push('explicaciones: la opción marcada como correcta no explica por qué lo es.')
  }
  if (!esTexto(pregunta.explicacion, 40)) errores.push('explicacion: falta o es demasiado corta.')
  if (!esTexto(pregunta.fuente, 10)) errores.push('fuente: falta la fuente.')
  if (!Number.isInteger(pregunta.dificultad) || pregunta.dificultad < 1 || pregunta.dificultad > 3) {
    errores.push('dificultad: debe ser 1, 2 o 3.')
  }
  if (/todas? (las|de las) anteriores|ninguna (de las )?anteriores/i.test(pregunta.enunciado ?? '')) {
    errores.push('enunciado: usa una opción trampa del tipo «todas las anteriores».')
  }
}

// Comprueba que la pregunta se puede regenerar con su semilla y que la
// respuesta marcada coincide con la calculada.
function recalcular(pregunta, tarjeta, errores) {
  if (!tarjeta) {
    errores.push('procedencia: no existe la tarjeta de conocimiento.')
    return
  }
  let regenerada
  try {
    regenerada = construirPregunta(tarjeta, pregunta.semilla, pregunta.generada)
  } catch (error) {
    errores.push(`procedencia: la tarjeta no se puede regenerar (${error instanceof Error ? error.message : String(error)}).`)
    return
  }
  if (regenerada.enunciado !== pregunta.enunciado) {
    errores.push('recalculo: el enunciado no coincide con la semilla.')
  }
  if (JSON.stringify(regenerada.opciones) !== JSON.stringify(pregunta.opciones)) {
    errores.push('recalculo: las opciones no coinciden con la semilla.')
  }
  if (regenerada.correcta !== pregunta.correcta) {
    errores.push('recalculo: la respuesta marcada no es la que calcula el motor.')
  }
  if (regenerada.fuente !== pregunta.fuente) {
    errores.push('recalculo: la fuente no coincide con la tarjeta.')
  }
}

function mesesDesde(fecha, hoy) {
  const desde = new Date(`${String(fecha).slice(0, 10)}T00:00:00Z`)
  if (Number.isNaN(desde.getTime())) return null
  return Math.max(0, Math.floor((new Date(hoy).getTime() - desde.getTime()) / (30.44 * 86_400_000)))
}

function vigencia(pregunta, errores, hoy) {
  const maxima = 24
  const meses = mesesDesde(pregunta.fechaComprobacion ?? '', hoy)
  if (meses === null) {
    errores.push('vigencia: falta la fecha de comprobación de la fuente.')
    return
  }
  if (meses > maxima) {
    errores.push(`vigencia: la fuente se comprobó hace ${meses} meses (máximo ${maxima}).`)
  }
  if (pregunta.vigenciaHasta) {
    const fin = new Date(`${String(pregunta.vigenciaHasta).slice(0, 10)}T00:00:00Z`)
    if (!Number.isNaN(fin.getTime()) && fin.getTime() < new Date(hoy).getTime()) {
      errores.push('vigencia: la norma citada está fuera de vigencia.')
    }
  }
}

export function auditarPregunta(
  pregunta,
  { existentes = [], tarjeta = null, mapa = null, hoy = new Date().toISOString().slice(0, 10) } = {}
) {
  const errores = []
  const avisos = []
  estructura(pregunta, errores, avisos)
  vigencia(pregunta, errores, hoy)

  if (!esTexto(pregunta.fuente, 10)) {
    // Ya se ha anotado en la estructura.
  } else if (!FUENTE_VERIFICABLE.test(pregunta.fuente)) {
    errores.push('fuente: no cita una norma, una definición o una referencia verificable.')
  }

  const tarjetaReal = tarjeta ?? tarjetaPorId(pregunta.tarjetaId ?? '')
  if (!tarjetaReal) {
    errores.push('procedencia: la pregunta no viene de una tarjeta de conocimiento.')
  } else {
    if (tarjetaReal.unidadId !== pregunta.unidadId) {
      errores.push('procedencia: la unidad no coincide con la tarjeta.')
    }
    if (tarjetaReal.revisado !== true) {
      errores.push('cuarentena: el conocimiento de esta tarjeta no está revisado.')
    }
    recalcular(pregunta, tarjetaReal, errores)
  }

  if (mapa) {
    const unidades = mapa.unidades.map((unidad) => unidad.id)
    if (!unidades.includes(pregunta.unidadId)) {
      errores.push('unidad: no existe en el mapa de conceptos.')
    }
  }

  const parecida = existentes
    .map((existente) => ({ id: existente.id, valor: similitud(pregunta.enunciado ?? '', existente.enunciado ?? '') }))
    .sort((a, b) => b.valor - a.valor)[0]
  if (parecida && parecida.valor >= PARECIDO) {
    errores.push(`duplicado: se parece a ${parecida.id} (${parecida.valor.toFixed(2)}).`)
  }

  const opciones = Array.isArray(pregunta.opciones) ? pregunta.opciones : []
  const conNegrita = opciones.filter((opcion) => /\b(siempre|nunca|solamente|únicamente)\b/i.test(String(opcion)))
  if (conNegrita.length >= 3) {
    avisos.push('ambigüedad: tres opciones usan absolutos («siempre», «nunca»).')
  }

  return {
    id: pregunta.id,
    aprobada: errores.length === 0,
    errores,
    avisos,
    comprobaciones: {
      estructura: !errores.some((error) => /^(id|enunciado|opciones|correcta|explicaciones|explicacion|dificultad):/.test(error)),
      fuenteVerificable: !errores.some((error) => error.startsWith('fuente:')),
      recalculada: !errores.some((error) => error.startsWith('recalculo:')),
      sinDuplicado: !errores.some((error) => error.startsWith('duplicado:')),
      conocimientoRevisado: !errores.some((error) => error.startsWith('cuarentena:')),
      vigente: !errores.some((error) => error.startsWith('vigencia:')),
    },
  }
}

export function auditarLote(generadas, { existentes = [], mapa = null } = {}) {
  const aprobadas = []
  const cuarentena = []
  const informes = []
  const acumuladas = [...existentes]

  for (const pregunta of generadas) {
    const informe = auditarPregunta(pregunta, { existentes: acumuladas, mapa })
    informes.push(informe)
    if (informe.aprobada) {
      aprobadas.push(pregunta)
      acumuladas.push(pregunta)
    } else {
      cuarentena.push({ pregunta, informe })
    }
  }

  return {
    aprobadas,
    cuarentena,
    informes,
    resumen: {
      total: generadas.length,
      aprobadas: aprobadas.length,
      cuarentena: cuarentena.length,
      motivos: cuarentena.flatMap(({ informe }) => informe.errores.map((error) => error.split(':')[0])),
    },
  }
}
