// Analizador de exámenes oficiales.
// Extrae preguntas del texto para clasificarlas por unidad y concepto, y
// publica solo agregados: nunca copia enunciados ni opciones al resultado.
import { normalizar } from './lib/nombres.mjs'

const MINIMO_DOCUMENTOS = 4
const MINIMO_PREGUNTAS = 20

// Cabeceras y pies que se repiten en los PDF oficiales y no forman parte de
// ninguna pregunta.
const RUIDO = /^(MINISTERIO|DIRECCIÓN|SECRETARÍA|ÁREA FUNCIONAL|EXAMEN DE|Código de Test|Página\b|Pag\.\b|GOBIERNO DE|CONSEJERÍA)/i
const OPCION = /^([a-dA-D])[).]\s*(.*)$/
const NUMERO = /^(\d{1,3})(?:[.)](?!\d)|\s+)(.*)$/

function paginasYLineas(texto) {
  const paginas = String(texto ?? '').split('\f')
  const lineas = []
  paginas.forEach((pagina, indice) => {
    for (const bruta of pagina.split('\n')) {
      const limpia = bruta
        .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
      if (limpia && !RUIDO.test(limpia)) lineas.push({ texto: limpia, pagina: indice + 1 })
    }
  })
  return lineas
}

// Separa una línea con varias opciones («a) ... b) ... c) ... d) ...») en
// fragmentos independientes. Algunos organismos maquetan así el examen.
function fragmentosDeLinea(linea) {
  const marcas = [...linea.matchAll(/(?:^|\s)([a-dA-D])[).]\s+/g)]
  if (marcas.length < 2) return [linea]
  const piezas = []
  const antes = linea.slice(0, marcas[0].index).trim()
  if (antes) piezas.push(antes)
  marcas.forEach((marca, i) => {
    const desde = marca.index + marca[0].length
    const hasta = i + 1 < marcas.length ? marcas[i + 1].index : linea.length
    piezas.push(`${marca[1]}) ${linea.slice(desde, hasta).trim()}`)
  })
  return piezas
}

function esInicioDePregunta(linea) {
  const coincidencia = linea.match(NUMERO)
  if (!coincidencia) return null
  const numero = Number(coincidencia[1])
  const resto = coincidencia[2].trim()
  // Un examen real no suele pasar de 60 preguntas por modelo. Las cifras del
  // enunciado («983 milibares») quedan fuera aunque empiecen la línea.
  if (numero < 1 || numero > 60 || resto.length < 3) return null
  if (!/^[A-ZÁÉÍÓÚÑÜ¿¡"«“]/.test(resto)) return null
  return { numero, resto }
}

/**
 * Extrae preguntas de un examen ya convertido a texto con líneas.
 * Cada pregunta conserva página, posición, número y confianza. La numeración
 * debe avanzar: un número suelto dentro de un enunciado no abre un bloque.
 */
export function extraerPreguntas(texto) {
  const lineas = paginasYLineas(texto)
  const candidatos = []
  for (let i = 0; i < lineas.length; i += 1) {
    const inicio = esInicioDePregunta(lineas[i].texto)
    if (inicio) candidatos.push({ indice: i, ...inicio })
  }

  const extraidas = []
  let secuencia = 0
  let ultimoNumero = 0

  for (let c = 0; c < candidatos.length; c += 1) {
    const { indice, numero, resto } = candidatos[c]
    const fin = c + 1 < candidatos.length ? candidatos[c + 1].indice : lineas.length
    let enunciado = resto
    const opciones = []
    let actual = null

    for (let i = indice + 1; i < fin; i += 1) {
      for (const fragmento of fragmentosDeLinea(lineas[i].texto)) {
        const opcion = fragmento.match(OPCION)
        if (opcion) {
          if (actual !== null) opciones.push(actual)
          actual = opcion[2].trim()
        } else if (actual !== null) {
          actual += ` ${fragmento}`
        } else {
          enunciado += ` ${fragmento}`
        }
      }
    }
    if (actual !== null) opciones.push(actual)

    const letras = opciones.length
    if (letras !== 4 || opciones.some((opcion) => opcion.length === 0)) continue
    if (enunciado.trim().length < 10) continue

    // La numeración debe ser consecutiva. Si salta, el candidato se descarta:
    // es una cifra del texto, no una pregunta. Un salto de uno o dos números
    // se acepta como confianza media (puede faltar una pregunta anulada).
    if (numero === 1) {
      secuencia += 1
      ultimoNumero = 0
    } else if (ultimoNumero === 0) {
      // El documento puede empezar en una página intermedia.
      secuencia += 1
    } else if (numero <= ultimoNumero) {
      continue
    }
    const salto = ultimoNumero === 0 ? 0 : numero - ultimoNumero
    if (salto > 3) continue
    ultimoNumero = numero

    extraidas.push({
      numero,
      enunciado: enunciado.trim(),
      opciones: opciones.map((opcion) => opcion.trim()),
      pagina: lineas[indice].pagina,
      posicion: indice,
      secuencia,
      confianza: salto <= 1 ? 'alta' : 'media',
    })
  }

  // Un bloque de menos de cinco preguntas no es un examen: no se usa como
  // estadística fiable, pero se conserva como extracción dudosa.
  const porSecuencia = new Map()
  for (const pregunta of extraidas) {
    porSecuencia.set(pregunta.secuencia, (porSecuencia.get(pregunta.secuencia) ?? 0) + 1)
  }
  for (const pregunta of extraidas) {
    if (porSecuencia.get(pregunta.secuencia) < 5) {
      pregunta.confianza = 'baja'
      pregunta.valida = false
    } else {
      pregunta.valida = true
    }
  }
  return extraidas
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

function claveOpciones(pregunta) {
  return pregunta.opciones.map((opcion) => normalizar(opcion)).sort().join('|')
}

// Huella corta y sin texto: permite medir repetición sin guardar enunciados.
function huellaCorta(texto) {
  let valor = 2166136261
  const cadena = String(texto)
  for (let i = 0; i < cadena.length; i += 1) {
    valor ^= cadena.charCodeAt(i)
    valor = Math.imul(valor, 16777619)
  }
  return (valor >>> 0).toString(36)
}

function claveValores(pregunta) {
  const numeros = `${pregunta.enunciado} ${pregunta.opciones.join(' ')}`.match(/-?\d+(?:[.,]\d+)?/g) ?? []
  return numeros.map((numero) => Number(numero.replace(',', '.'))).sort((a, b) => a - b).join(',')
}

export function analizarTextoExamen(texto, mapa) {
  const extraidas = extraerPreguntas(texto)
  const validas = extraidas.filter((pregunta) => pregunta.valida)
  const vistas = new Set()
  const unicas = []
  for (const pregunta of validas) {
    const clave = claveOpciones(pregunta)
    if (vistas.has(clave)) continue
    vistas.add(clave)
    unicas.push(pregunta)
  }

  const preguntas = unicas.map((pregunta) => {
    const clasificacion = clasificarPregunta(pregunta, mapa)
    return {
      documentoId: null,
      pagina: pregunta.pagina,
      posicion: pregunta.posicion,
      numero: pregunta.numero,
      secuencia: pregunta.secuencia,
      confianza: pregunta.confianza,
      validacion: 'valida',
      // Solo huellas: no se conserva el texto de la pregunta.
      clave: huellaCorta(claveOpciones(pregunta)),
      // Sin cifras no hay firma de valores: no debe contar como repetición.
      claveValores: claveValores(pregunta) ? huellaCorta(claveValores(pregunta)) : null,
      ...clasificacion,
    }
  })
  const porUnidad = {}
  let sinClasificar = 0
  for (const pregunta of preguntas) {
    if (!pregunta.unidadId) {
      sinClasificar += 1
      continue
    }
    porUnidad[pregunta.unidadId] = (porUnidad[pregunta.unidadId] ?? 0) + 1
  }
  return {
    total: preguntas.length,
    claves: preguntas.map((pregunta) => pregunta.clave),
    clavesValores: preguntas.map((pregunta) => pregunta.claveValores).filter(Boolean),
    extraidas: extraidas.length,
    validas: validas.length,
    duplicadasInternas: validas.length - unicas.length,
    dudosas: extraidas.filter((pregunta) => !pregunta.valida).length,
    porConfianza: {
      alta: validas.filter((pregunta) => pregunta.confianza === 'alta').length,
      media: validas.filter((pregunta) => pregunta.confianza === 'media').length,
    },
    porUnidad,
    sinClasificar,
    preguntas,
  }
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
      { unidadId, apariciones: 0, documentos: new Set(), ultimaFecha: null, convocatorias: new Set(), territorios: new Set() },
    ])
  )

  for (const observacion of documentos) {
    for (const [unidadId, cantidad] of Object.entries(observacion.porUnidad)) {
      if (!acumulado.has(unidadId)) {
        acumulado.set(unidadId, {
          unidadId,
          apariciones: 0,
          documentos: new Set(),
          ultimaFecha: null,
          convocatorias: new Set(),
          territorios: new Set(),
        })
      }
      const item = acumulado.get(unidadId)
      item.apariciones += cantidad
      item.documentos.add(observacion.id)
      item.convocatorias.add(String(observacion.convocatoria ?? observacion.anio ?? observacion.fecha ?? 'sin fecha'))
      item.territorios.add(observacion.territorio ?? 'sin determinar')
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
        convocatorias: item.convocatorias.size,
        territorios: [...item.territorios],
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

  // Muestra y repetición. No se guarda ningún enunciado: solo huellas.
  const convocatorias = new Set(documentos.map((observacion) => String(observacion.convocatoria ?? observacion.anio ?? observacion.fecha ?? 'sin fecha')))
  const territorios = Object.keys(porTerritorio)
  const claves = documentos.flatMap((observacion) => observacion.claves ?? [])
  const valores = documentos.flatMap((observacion) => observacion.clavesValores ?? [])
  const unicasClaves = new Set(claves).size
  const unicosValores = new Set(valores).size
  const repeticion = {
    literal: Math.max(0, claves.length - unicasClaves),
    conValores: valores.length,
    conceptual: Math.max(0, valores.length - unicosValores),
    porcentajeLiteral: claves.length > 0 ? Number(((claves.length - unicasClaves) / claves.length).toFixed(4)) : 0,
    porcentajeConceptual: valores.length > 0 ? Number(((valores.length - unicosValores) / valores.length).toFixed(4)) : 0,
  }
  const muestra = {
    documentos: documentos.length,
    modelos: documentos.length,
    convocatorias: convocatorias.size,
    territorios: territorios.length,
    porTerritorio,
    porTitulacion,
    representativa: false,
    motivoNoRepresentativa:
      'La muestra solo cubre los documentos analizados. No hay convocatorias de todas las comunidades ni de todos los años.',
    faltantes: [
      'Comunidades sin ningún documento analizado.',
      'Convocatorias anteriores no disponibles en los portales.',
      'Modelos de examen no publicados.',
    ],
  }

  return {
    version: 1,
    actualizado: hoy,
    documentosAnalizados: documentos.length,
    totalPreguntas,
    suficiente,
    esProbabilidad: false,
    advertenciaProbabilidad:
      'Estas cifras son recuentos de la muestra. No son probabilidades ni una predicción de la próxima convocatoria.',
    muestra,
    repeticion,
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
      convocatoria: documento.convocatoria ?? documento.anio ?? null,
      fecha: documento.fecha ?? documento.comprobado ?? null,
      total: analisis.total,
      porUnidad: analisis.porUnidad,
      sinClasificar: analisis.sinClasificar,
      claves: analisis.claves,
      clavesValores: analisis.clavesValores,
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
  if (tendencias.muestra) {
    lineas.push(
      `Muestra: ${tendencias.muestra.convocatorias} convocatorias, ${tendencias.muestra.territorios} territorios. ` +
        'No es una muestra representativa de todo el Estado.',
      ''
    )
  }
  if (tendencias.repeticion) {
    lineas.push(
      `Repetición literal: ${tendencias.repeticion.literal} preguntas. ` +
        `Repetición con los mismos valores: ${tendencias.repeticion.conceptual}.`,
      ''
    )
  }
  if (tendencias.advertenciaProbabilidad) {
    lineas.push(`**${tendencias.advertenciaProbabilidad}**`, '')
  }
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
