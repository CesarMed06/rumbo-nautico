// Analizador de exámenes oficiales.
// Extrae preguntas del texto para clasificarlas por unidad y concepto, y
// publica solo agregados: nunca copia enunciados ni opciones al resultado.
import { normalizar } from './lib/nombres.mjs'

const MINIMO_DOCUMENTOS = 4
const MINIMO_PREGUNTAS = 20

// Separa el texto de un examen en preguntas numeradas con cuatro opciones.
// El texto de un PDF llega en una sola tirada de palabras: no se puede confiar
// en los saltos de línea, así que se localizan los números y las marcas a), b),
// c) y d) dentro del texto continuo.
export function extraerPreguntas(texto) {
  const limpio = String(texto ?? '')
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  const numeros = [...limpio.matchAll(/(?:^|\s)(\d{1,3})[.)]?\s+/g)]
  const bloques = []

  for (let i = 0; i < numeros.length; i += 1) {
    const inicio = numeros[i].index + numeros[i][0].length
    const fin = i + 1 < numeros.length ? numeros[i + 1].index : limpio.length
    const bloque = limpio.slice(inicio, fin)
    if (bloque.length < 20) continue

    const marcas = [...bloque.matchAll(/(?:^|\s)([a-d])\)\s+/g)]
    if (marcas.length < 4) continue
    // Busca una secuencia a, b, c, d en orden.
    let secuencia = null
    for (let j = 0; j + 3 < marcas.length; j += 1) {
      if (
        marcas[j][1].toLowerCase() === 'a' &&
        marcas[j + 1][1].toLowerCase() === 'b' &&
        marcas[j + 2][1].toLowerCase() === 'c' &&
        marcas[j + 3][1].toLowerCase() === 'd'
      ) {
        secuencia = j
        break
      }
    }
    if (secuencia === null) continue

    const enunciado = bloque.slice(0, marcas[secuencia].index).trim()
    const opciones = []
    for (let j = secuencia; j < secuencia + 4; j += 1) {
      const desde = marcas[j].index + marcas[j][0].length
      const hasta = j + 1 < secuencia + 4 ? marcas[j + 1].index : bloque.length
      opciones.push(bloque.slice(desde, hasta).trim())
    }

    if (
      enunciado.length < 15 ||
      opciones.length !== 4 ||
      opciones.some((opcion) => opcion.length < 1) ||
      /^[a-d]\)/i.test(enunciado)
    ) {
      continue
    }
    bloques.push({ numero: Number(numeros[i][1]), enunciado, opciones })
  }
  return bloques
}

function patronesDe(mapa) {
  const cache = new Map()
  return (unidadId) => {
    if (!cache.has(unidadId)) {
      const unidad = mapa.unidades.find((item) => item.id === unidadId)
      cache.set(
        unidadId,
        (unidad?.patrones ?? []).map((patron) => new RegExp(patron, 'i'))
      )
    }
    return cache.get(unidadId)
  }
}

// Puntúa cada unidad por las coincidencias de sus patrones en la pregunta.
export function clasificarPregunta(pregunta, mapa) {
  const texto = normalizar(`${pregunta.enunciado} ${pregunta.opciones.join(' ')}`)
  const puntuaciones = []
  for (const unidad of mapa.unidades) {
    let puntuacion = 0
    for (const patron of patronesDe(mapa)(unidad.id)) {
      // Un patrón compuesto («vuelta encontrada») pesa más que una palabra
      // suelta («estribor»), que aparece en preguntas de varias unidades.
      if (patron.test(texto)) puntuacion += patron.source.split(/\s+/).length
    }
    if (puntuacion > 0) puntuaciones.push({ unidadId: unidad.id, puntuacion })
  }
  puntuaciones.sort((a, b) => b.puntuacion - a.puntuacion)
  const mejor = puntuaciones[0]
  return {
    unidadId: mejor?.unidadId ?? null,
    puntuacion: mejor?.puntuacion ?? 0,
    alternativas: puntuaciones.slice(1, 3).map((item) => item.unidadId),
  }
}

export function analizarTextoExamen(texto, mapa) {
  const preguntas = extraerPreguntas(texto).map((pregunta) => clasificarPregunta(pregunta, mapa))
  const porUnidad = {}
  let sinClasificar = 0
  for (const pregunta of preguntas) {
    if (!pregunta.unidadId) {
      sinClasificar += 1
      continue
    }
    porUnidad[pregunta.unidadId] = (porUnidad[pregunta.unidadId] ?? 0) + 1
  }
  return { total: preguntas.length, porUnidad, sinClasificar, preguntas }
}

function mesesEntre(fechaIso, hoy) {
  if (!fechaIso) return null
  const fecha = new Date(`${fechaIso.slice(0, 10)}T00:00:00Z`)
  if (Number.isNaN(fecha.getTime())) return null
  const diferencia = new Date(hoy).getTime() - fecha.getTime()
  return Math.max(0, Math.round(diferencia / (30.44 * 86_400_000)))
}

function nivelConfianza(valor, documentos) {
  if (valor >= 70 && documentos >= 6) return 'alta'
  if (valor >= 40) return 'media'
  return 'baja'
}

// Calcula tendencias a partir de observaciones por documento. Cada observación
// necesita: id, territorio, titulacion, anio, fecha y porUnidad.
export function calcularTendencias(observaciones, { mapa, hoy = new Date().toISOString().slice(0, 10), bancoPorUnidad = {} } = {}) {
  const documentos = observaciones.filter((observacion) => observacion.total > 0)
  const totalPreguntas = documentos.reduce((suma, observacion) => suma + observacion.total, 0)
  const unidades = mapa?.unidades?.map((unidad) => unidad.id) ?? []

  const acumulado = new Map(
    unidades.map((unidadId) => [
      unidadId,
      { unidadId, apariciones: 0, documentos: new Set(), ultimaFecha: null },
    ])
  )

  for (const observacion of documentos) {
    for (const [unidadId, cantidad] of Object.entries(observacion.porUnidad)) {
      if (!acumulado.has(unidadId)) {
        acumulado.set(unidadId, { unidadId, apariciones: 0, documentos: new Set(), ultimaFecha: null })
      }
      const item = acumulado.get(unidadId)
      item.apariciones += cantidad
      item.documentos.add(observacion.id)
      if (!item.ultimaFecha || observacion.fecha > item.ultimaFecha) item.ultimaFecha = observacion.fecha
    }
  }

  const conceptos = Array.from(acumulado.values())
    .map((item) => {
      const cobertura = totalPreguntas > 0 ? item.apariciones / totalPreguntas : 0
      const presencia = documentos.length > 0 ? item.documentos.size / documentos.length : 0
      const frescura = item.ultimaFecha ? (mesesEntre(item.ultimaFecha, hoy) <= 18 ? 1 : mesesEntre(item.ultimaFecha, hoy) <= 36 ? 0.6 : 0.3) : 0
      const valor = Math.round((0.5 * presencia + 0.3 * Math.min(1, item.apariciones / 10) + 0.2 * frescura) * 100)
      return {
        unidadId: item.unidadId,
        apariciones: item.apariciones,
        documentos: item.documentos.size,
        coberturaPreguntas: Number(cobertura.toFixed(4)),
        ultimaFecha: item.ultimaFecha,
        antiguedadMeses: mesesEntre(item.ultimaFecha, hoy),
        confianza: valor,
        nivel: nivelConfianza(valor, item.documentos.size),
      }
    })
    .filter((item) => item.apariciones > 0)
    .sort((a, b) => b.apariciones - a.apariciones || b.documentos - a.documentos)

  const preguntasBanco = Object.values(bancoPorUnidad).reduce((suma, total) => suma + total, 0)
  const huecos = conceptos
    .map((concepto) => {
      const cuotaExamen = totalPreguntas > 0 ? concepto.apariciones / totalPreguntas : 0
      const cuotaBanco = preguntasBanco > 0 ? (bancoPorUnidad[concepto.unidadId] ?? 0) / preguntasBanco : 0
      return {
        unidadId: concepto.unidadId,
        cuotaExamen: Number(cuotaExamen.toFixed(4)),
        cuotaBanco: Number(cuotaBanco.toFixed(4)),
        preguntasBanco: bancoPorUnidad[concepto.unidadId] ?? 0,
        hueco: cuotaExamen - cuotaBanco,
      }
    })
    .filter((item) => item.cuotaBanco === 0 || item.hueco > 0.03)
    .sort((a, b) => b.hueco - a.hueco)

  const suficiente = documentos.length >= MINIMO_DOCUMENTOS && totalPreguntas >= MINIMO_PREGUNTAS
  const porTerritorio = {}
  for (const observacion of documentos) {
    porTerritorio[observacion.territorio] = (porTerritorio[observacion.territorio] ?? 0) + 1
  }
  const porTitulacion = {}
  for (const observacion of documentos) {
    porTitulacion[observacion.titulacion] = (porTitulacion[observacion.titulacion] ?? 0) + 1
  }

  return {
    version: 1,
    actualizado: hoy,
    documentosAnalizados: documentos.length,
    totalPreguntas,
    suficiente,
    minimoDocumentos: MINIMO_DOCUMENTOS,
    minimoPreguntas: MINIMO_PREGUNTAS,
    cobertura: {
      porTerritorio,
      porTitulacion,
      documentosConTitulacion: documentos.filter((observacion) => observacion.titulacion !== 'sin determinar').length,
    },
    conceptos,
    huecos,
    avisos: [
      'Las frecuencias describen documentos ya analizados. No son una predicción de lo que se preguntará.',
      'Un concepto con confianza baja puede deberse a pocos documentos, no a que importe menos.',
      'Los agregados no incluyen enunciados ni opciones oficiales.',
    ],
    insuficiente: suficiente
      ? null
      : `Datos insuficientes: ${documentos.length} de ${MINIMO_DOCUMENTOS} documentos y ${totalPreguntas} de ${MINIMO_PREGUNTAS} preguntas.`,
  }
}

// Analiza documentos ya verificados con texto permitido. El texto se usa en
// memoria y no se guarda en el resultado.
export function analizarDocumentos(documentos, { mapa, hoy, bancoPorUnidad = {}, permitirTexto = () => false } = {}) {
  const observaciones = []
  const descartados = []
  for (const documento of documentos) {
    if (!documento.texto || documento.texto.trim().length === 0) {
      descartados.push({ id: documento.id, motivo: 'sin texto legible' })
      continue
    }
    if (!permitirTexto(documento)) {
      descartados.push({ id: documento.id, motivo: 'la fuente no permite el análisis de texto' })
      continue
    }
    const analisis = analizarTextoExamen(documento.texto, mapa)
    if (analisis.total === 0) {
      descartados.push({ id: documento.id, motivo: 'no se han reconocido preguntas' })
      continue
    }
    observaciones.push({
      id: documento.id,
      territorio: documento.territorio,
      titulacion: documento.titulacion ?? 'sin determinar',
      anio: documento.anio,
      fecha: documento.fecha ?? documento.comprobado ?? null,
      total: analisis.total,
      porUnidad: analisis.porUnidad,
      sinClasificar: analisis.sinClasificar,
    })
  }
  return { observaciones, descartados, tendencias: calcularTendencias(observaciones, { mapa, hoy, bancoPorUnidad }) }
}

export function generarInformeAnalisis(tendencias) {
  const lineas = [
    `# Análisis de exámenes · ${tendencias.actualizado}`,
    '',
    `Documentos analizados: ${tendencias.documentosAnalizados}. Preguntas clasificadas: ${tendencias.totalPreguntas}.`,
    '',
  ]
  if (tendencias.insuficiente) {
    lineas.push(`**${tendencias.insuficiente}**`, '')
  }
  lineas.push('## Conceptos más frecuentes', '')
  if (tendencias.conceptos.length === 0) {
    lineas.push('No hay datos suficientes para calcular frecuencias.', '')
  } else {
    lineas.push('| Unidad | Preguntas | Documentos | Confianza |')
    lineas.push('| --- | ---: | ---: | --- |')
    for (const concepto of tendencias.conceptos.slice(0, 15)) {
      lineas.push(
        `| ${concepto.unidadId} | ${concepto.apariciones} | ${concepto.documentos} | ${concepto.nivel} (${concepto.confianza}) |`
      )
    }
    lineas.push('')
    lineas.push('Las cifras son recuentos de los documentos analizados. No son predicciones.')
  }
  return lineas.join('\n')
}
