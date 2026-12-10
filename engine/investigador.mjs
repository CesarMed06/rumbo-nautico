// Investigador automático: recorre las fuentes del registro, descubre
// documentos, descarga los nuevos, extrae metadatos y mantiene un historial de
// ejecuciones. No publica nada: deja los documentos en una cola de revisión.
import { huella } from './lib/archivos.mjs'
import { resumirPdf } from './lib/pdf.mjs'
import {
  clasificarDocumento,
  deducirAnio,
  deducirModulo,
  deducirTitulacion,
  esDocumentoRelevante,
} from './lib/nombres.mjs'
import { descargar, extraerEnlaces, textoPlano, tituloHtml } from './lib/red.mjs'

export const ESTADOS_DOCUMENTO = [
  'detectado',
  'descargado',
  'verificado',
  'inaccesible',
  'desaparecido',
]

export const VERSION_ESTADO = 1
const MAXIMO_EJECUCIONES = 60
const MAXIMO_DOCUMENTOS_POR_FUENTE = 400
const MAXIMO_COLA = 500

function hostDe(url) {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, '')
  } catch {
    return ''
  }
}

/**
 * Lista blanca de la fuente. Si no se ha declarado una lista propia, se
 * autoriza el host de la fuente y sus URL alternativas. Los CDN externos solo
 * entran si la fuente los declara de forma expresa.
 */
export function politicaDeFuente(fuente) {
  const propios = [hostDe(fuente.url), ...(fuente.urlsAlternativas ?? []).map(hostDe)].filter(Boolean)
  const permitidos = fuente.dominiosPermitidos?.length ? fuente.dominiosPermitidos : propios
  return {
    permitidos: [...new Set(permitidos)],
    cdn: [...new Set(fuente.dominiosCdn ?? [])],
    permitirHttp: false,
  }
}

export function estadoVacio() {
  return {
    version: VERSION_ESTADO,
    actualizado: null,
    ejecuciones: [],
    fuentes: {},
  }
}

function esPdfUrl(url) {
  try {
    return new URL(url).pathname.toLowerCase().endsWith('.pdf')
  } catch {
    return false
  }
}

// Descubre los PDF de una página y los clasifica. No descarga nada.
export function analizarPagina(html, base) {
  const enlaces = extraerEnlaces(html, base)
  const documentos = []
  const vistos = new Set()
  for (const url of enlaces) {
    if (!esPdfUrl(url) || vistos.has(url)) continue
    vistos.add(url)
    documentos.push({
      url,
      tipo: clasificarDocumento(url),
      titulacion: deducirTitulacion(url),
      anio: deducirAnio(url),
      modulo: deducirModulo(url),
      relevante: esDocumentoRelevante(url),
    })
  }
  return {
    hash: huella(textoPlano(html)),
    titulo: tituloHtml(html),
    documentos,
  }
}

function documentoBase(doc, anterior, ahora) {
  return {
    url: doc.url,
    tipo: doc.tipo,
    titulacion: doc.titulacion,
    anio: doc.anio,
    modulo: doc.modulo,
    pdf: true,
    bytes: anterior?.bytes ?? null,
    huella: anterior?.huella ?? null,
    paginas: anterior?.paginas ?? null,
    palabras: anterior?.palabras ?? null,
    estado: anterior?.estado ?? 'detectado',
    detectado: anterior?.detectado ?? ahora,
    comprobado: anterior?.comprobado ?? null,
    error: anterior?.error ?? null,
    version: anterior?.version ?? (anterior?.huella ? 1 : 0),
    versiones: anterior?.versiones ?? [],
    cambios: anterior?.cambios ?? [],
    reemplazado: false,
    etag: anterior?.etag ?? null,
    ultimaModificacion: anterior?.ultimaModificacion ?? null,
  }
}

// Guarda la versión anterior antes de sustituirla. Así un PDF reemplazado en
// la misma URL deja rastro y se puede comparar o recuperar.
function registrarVersion(documento, anterior, nuevaHuella, ahora) {
  if (!anterior?.huella) {
    documento.version = Math.max(1, documento.version)
    return
  }
  if (anterior.huella === nuevaHuella) {
    documento.version = Math.max(1, anterior.version ?? 1)
    return
  }
  documento.version = Math.max(1, anterior.version ?? 1) + 1
  documento.reemplazado = true
  documento.versiones = [
    ...(anterior.versiones ?? []),
    {
      version: anterior.version ?? 1,
      huella: anterior.huella,
      bytes: anterior.bytes ?? null,
      paginas: anterior.paginas ?? null,
      comprobado: anterior.comprobado ?? null,
    },
  ].slice(-5)
  documento.cambios = [
    ...(anterior.cambios ?? []),
    { fecha: ahora, huellaAnterior: anterior.huella, huellaNueva: nuevaHuella },
  ].slice(-10)
}

// Investiga una sola fuente. Devuelve el resultado sin modificar el estado:
// quien llama decide si guarda los cambios (nunca se guarda un fallo como
// comprobación correcta).
// Páginas internas que suelen contener los documentos de una convocatoria.
function esPaginaCandidata(url, base) {
  try {
    const candidata = new URL(url)
    const origen = new URL(base)
    if (candidata.origin !== origen.origin) return false
    if (candidata.pathname.toLowerCase().endsWith('.pdf')) return false
    if (candidata.href === origen.href) return false
    return /(cuestionario|examen|examenes|prueba|convocatoria|titulacion)/i.test(
      decodeURIComponent(candidata.pathname)
    )
  } catch {
    return false
  }
}

/**
 * Sigue un nivel de páginas internas de la misma sede. Muchos portales publican
 * un índice y dejan los PDF en páginas de convocatoria: sin este paso solo se
 * vería el enlace del índice.
 */
async function paginasDeLaFuente(pagina, { fetchImpl, dormir, maxPaginas, politica, registrarRechazo }) {
  const paginas = [{ html: pagina.cuerpo, base: pagina.urlFinal }]
  const visitadas = new Set([pagina.urlFinal, pagina.urlFinal.replace(/\/$/, '')])
  const avisos = []

  if (maxPaginas <= 0) return { paginas, avisos }

  const candidatas = extraerEnlaces(pagina.cuerpo, pagina.urlFinal)
    .filter((url) => esPaginaCandidata(url, pagina.urlFinal))
    .filter((url) => !visitadas.has(url))
    .slice(0, maxPaginas)

  for (const url of candidatas) {
    try {
      const subpagina = await descargar(url, { fetchImpl, dormir, politica, registrarRechazo })
      paginas.push({ html: subpagina.cuerpo, base: subpagina.urlFinal })
      visitadas.add(url)
      visitadas.add(subpagina.urlFinal)
    } catch (error) {
      avisos.push({
        url,
        error: error instanceof Error ? error.message : String(error),
      })
    }
  }

  return { paginas, avisos }
}

export async function investigarFuente(
  fuente,
  anterior = null,
  {
    fetchImpl = fetch,
    dormir,
    descargarDocumentos = true,
    maxDocumentos = 6,
    maxPaginas = 5,
    ahora = new Date().toISOString(),
  } = {}
) {
  const politica = politicaDeFuente(fuente)
  const rechazos = []
  const registrarRechazo = (rechazo) => rechazos.push(rechazo)
  let pagina
  try {
    pagina = await descargar(fuente.url, { fetchImpl, dormir, politica, registrarRechazo })
  } catch (error) {
    return {
      fuenteId: fuente.id,
      ok: false,
      error: error instanceof Error ? error.message : String(error),
      estado: anterior?.estado === 'desaparecido' ? 'desaparecido' : 'inaccesible',
      rechazos,
    }
  }

  const internas = await paginasDeLaFuente(pagina, {
    fetchImpl,
    dormir,
    maxPaginas,
    politica,
    registrarRechazo,
  })
  const documentosPorUrl = new Map()
  let hashFuente = ''
  let titulo = ''

  for (const interna of internas.paginas) {
    const analizada = analizarPagina(interna.html, interna.base)
    hashFuente += `${analizada.hash}|`
    if (!titulo) titulo = analizada.titulo
    for (const documento of analizada.documentos) {
      if (!documentosPorUrl.has(documento.url)) documentosPorUrl.set(documento.url, documento)
    }
  }

  const hash = huella(hashFuente)
  const documentos = Array.from(documentosPorUrl.values())
  const previos = new Map((anterior?.documentos ?? []).map((doc) => [doc.url, doc]))
  const urlsActuales = new Set(documentos.map((doc) => doc.url))

  const finales = documentos.map((doc) => documentoBase(doc, previos.get(doc.url), ahora))
  const nuevos = []
  let descargasRestantes = descargarDocumentos ? maxDocumentos : 0

  for (let i = 0; i < finales.length; i += 1) {
    if (!previos.has(finales[i].url)) nuevos.push(finales[i])
  }

  // Primero los cuestionarios recientes y las plantillas. Después, los ya
  // conocidos con comprobación más antigua: se revalidan por contenido aunque
  // la URL y las cabeceras no cambien.
  const prioridad = { cuestionario: 0, plantilla: 1, correccion: 2, anulacion: 3 }
  const colaDescargas = finales
    .map((documento, indice) => ({ documento, doc: documentos[indice] }))
    .filter(({ doc }) => doc.relevante)
    .sort((a, b) => {
      const nuevoA = previos.has(a.documento.url) ? 1 : 0
      const nuevoB = previos.has(b.documento.url) ? 1 : 0
      if (nuevoA !== nuevoB) return nuevoA - nuevoB
      if (nuevoA === 0) {
        const tipo = (prioridad[a.doc.tipo] ?? 9) - (prioridad[b.doc.tipo] ?? 9)
        if (tipo !== 0) return tipo
        return (b.doc.anio ?? 0) - (a.doc.anio ?? 0)
      }
      return String(a.documento.comprobado ?? '').localeCompare(String(b.documento.comprobado ?? ''))
    })

  for (const { documento } of colaDescargas) {
    if (descargasRestantes <= 0) break
    descargasRestantes -= 1
    const anteriorDescarga = previos.get(documento.url)

    try {
      const binario = await descargar(documento.url, {
        fetchImpl,
        dormir,
        tipo: 'binario',
        politica,
        registrarRechazo,
      })
      const nuevaHuella = huella(Buffer.from(binario.bytes), 24)
      documento.bytes = binario.bytes.byteLength
      documento.comprobado = ahora
      documento.etag = binario.etag ?? null
      documento.ultimaModificacion = binario.ultimaModificacion ?? null
      try {
        const resumen = resumirPdf(binario.bytes)
        documento.paginas = resumen.paginas
        documento.palabras = resumen.palabras
        documento.estado = resumen.palabras > 0 ? 'verificado' : 'descargado'
      } catch (error) {
        documento.estado = 'descargado'
        documento.error = `PDF ilegible: ${error instanceof Error ? error.message : String(error)}`
      }
      registrarVersion(documento, anteriorDescarga, nuevaHuella, ahora)
      documento.huella = nuevaHuella
    } catch (error) {
      // Un fallo no borra la versión válida anterior ni su huella.
      documento.estado = anteriorDescarga?.estado && anteriorDescarga.estado !== 'detectado' ? anteriorDescarga.estado : 'inaccesible'
      documento.error = error instanceof Error ? error.message : String(error)
      documento.ultimoIntento = ahora
      documento.comprobado = anteriorDescarga?.comprobado ?? null
    }
  }

  const desaparecidos = (anterior?.documentos ?? [])
    .filter((doc) => !urlsActuales.has(doc.url))
    .map((doc) => ({ ...doc, estado: 'desaparecido' }))

  const conservados = finales.concat(
    // Un documento que ya no aparece se conserva marcado: puede ser un cambio
    // de URL o una retirada real. No se borra sin revisión.
    desaparecidos
  )

  return {
    fuenteId: fuente.id,
    ok: true,
    hash,
    titulo,
    comprobado: ahora,
    documentos: conservados.slice(0, MAXIMO_DOCUMENTOS_POR_FUENTE),
    nuevos,
    desaparecidos,
    paginas: internas.paginas.length,
    avisosPaginas: internas.avisos,
    rechazos,
    cambio: Boolean(anterior && anterior.hash !== hash),
  }
}

// Ejecuta la investigación sobre varias fuentes y devuelve el estado nuevo, el
// informe y la cola de documentos pendientes de revisión.
export async function ejecutarInvestigacion(
  fuentes,
  estado = estadoVacio(),
  {
    fetchImpl = fetch,
    dormir,
    descargarDocumentos = true,
    maxDocumentos = 6,
    pausaMs = 0,
    ahora = new Date().toISOString(),
    cola = { version: 1, documentos: [] },
    ids = null,
  } = {}
) {
  const nuevoEstado = {
    version: VERSION_ESTADO,
    actualizado: ahora.slice(0, 10),
    ejecuciones: [...(estado.ejecuciones ?? [])],
    fuentes: { ...(estado.fuentes ?? {}) },
  }
  const seleccion = ids ? fuentes.filter((fuente) => ids.includes(fuente.id)) : fuentes
  const resultados = []

  for (const fuente of seleccion) {
    const resultado = await investigarFuente(fuente, nuevoEstado.fuentes[fuente.id] ?? null, {
      fetchImpl,
      dormir,
      descargarDocumentos,
      maxDocumentos,
      ahora,
    })
    resultados.push({ ...resultado, nombre: fuente.url })

    if (resultado.ok) {
      nuevoEstado.fuentes[fuente.id] = {
        nombre: fuente.id,
        url: fuente.url,
        hash: resultado.hash,
        titulo: resultado.titulo,
        comprobado: resultado.comprobado,
        documentos: resultado.documentos,
        estado: 'accesible',
      }
    } else {
      // Un fallo no cambia la huella ni la fecha de la última comprobación
      // correcta. Solo se anota el error.
      const previo = nuevoEstado.fuentes[fuente.id]
      nuevoEstado.fuentes[fuente.id] = {
        ...(previo ?? {
          nombre: fuente.id,
          url: fuente.url,
          hash: null,
          documentos: [],
          comprobado: null,
        }),
        estado: 'inaccesible',
        ultimoError: resultado.error,
        ultimoIntento: ahora,
      }
    }

    if (pausaMs > 0 && fuente !== seleccion[seleccion.length - 1]) {
      if (dormir) await dormir(pausaMs)
      else await new Promise((resolver) => setTimeout(resolver, pausaMs))
    }
  }

  const nuevos = resultados.flatMap((resultado) =>
    (resultado.nuevos ?? [])
      .filter((documento) => documento.estado !== 'inaccesible')
      .map((documento) => ({
        fuenteId: resultado.fuenteId,
        url: documento.url,
        tipo: documento.tipo,
        titulacion: documento.titulacion,
        anio: documento.anio,
        modulo: documento.modulo,
        estado: 'pendiente',
        detectado: ahora.slice(0, 10),
        comprobado: documento.comprobado,
      }))
  )

  const urlsEnCola = new Set((cola.documentos ?? []).map((documento) => documento.url))
  const colaFinal = {
    version: 1,
    actualizado: ahora.slice(0, 10),
    documentos: [
      ...nuevos.filter((documento) => !urlsEnCola.has(documento.url)),
      ...(cola.documentos ?? []),
    ].slice(0, MAXIMO_COLA),
  }

  const rechazos = resultados.flatMap((resultado) =>
    (resultado.rechazos ?? []).map((rechazo) => ({ fuenteId: resultado.fuenteId, ...rechazo }))
  )

  const ejecucion = {
    inicio: ahora,
    fin: new Date().toISOString(),
    fuentes: resultados.length,
    correctas: resultados.filter((resultado) => resultado.ok).length,
    errores: resultados.filter((resultado) => !resultado.ok).length,
    documentosNuevos: nuevos.length,
    desaparecidos: resultados.reduce((suma, resultado) => suma + (resultado.desaparecidos?.length ?? 0), 0),
    rechazos: rechazos.length,
    modo: descargarDocumentos ? 'completo' : 'solo-metadatos',
  }
  nuevoEstado.ejecuciones = [ejecucion, ...nuevoEstado.ejecuciones].slice(0, MAXIMO_EJECUCIONES)

  return {
    estado: nuevoEstado,
    cola: colaFinal,
    resultados,
    informe: generarInforme(resultados, ejecucion, ahora, rechazos),
  }
}

export function generarInforme(resultados, ejecucion, ahora, rechazos = []) {
  const errores = resultados.filter((resultado) => !resultado.ok)
  const nuevos = resultados.flatMap((resultado) =>
    (resultado.nuevos ?? []).map((documento) => ({ ...documento, fuenteId: resultado.fuenteId }))
  )
  const desaparecidos = resultados.flatMap((resultado) =>
    (resultado.desaparecidos ?? []).map((documento) => ({ ...documento, fuenteId: resultado.fuenteId }))
  )
  const lineas = [
    `# Informe del investigador · ${ahora.slice(0, 10)}`,
    '',
    `Fuentes revisadas: ${ejecucion.fuentes}. Correctas: ${ejecucion.correctas}. Con error: ${ejecucion.errores}.`,
    `Documentos nuevos: ${nuevos.length}. Desaparecidos: ${desaparecidos.length}.`,
    `Modo: ${ejecucion.modo === 'completo' ? 'metadatos y descarga' : 'solo metadatos'}.`,
    '',
  ]

  if (nuevos.length > 0) {
    lineas.push('## Documentos nuevos')
    for (const documento of nuevos) {
      lineas.push(
        `- **${documento.fuenteId}** · ${documento.tipo} · ${documento.titulacion ?? 'titulación sin determinar'} · ${documento.estado}. ${documento.url}`
      )
    }
    lineas.push('')
  }

  if (desaparecidos.length > 0) {
    lineas.push('## Documentos que ya no aparecen')
    for (const documento of desaparecidos) {
      lineas.push(`- **${documento.fuenteId}** · ${documento.titulo ?? documento.url}. ${documento.url}`)
    }
    lineas.push('')
  }

  if (rechazos.length > 0) {
    lineas.push('## Descargas rechazadas por seguridad')
    for (const rechazo of rechazos) {
      lineas.push(`- **${rechazo.fuenteId}**: ${rechazo.motivo}. ${rechazo.url}`)
    }
    lineas.push('')
  }

  if (errores.length > 0) {
    lineas.push('## Errores de acceso')
    for (const error of errores) {
      lineas.push(`- **${error.fuenteId}**: ${error.error}`)
    }
    lineas.push('')
  }

  lineas.push(
    '## Qué ocurre después',
    '',
    '1. Los documentos nuevos esperan en la cola de revisión.',
    '2. El analizador solo usa documentos verificados y fuentes que permitan el análisis de texto.',
    '3. Nada se publica en esta fase: la publicación controlada es un paso aparte.',
    ''
  )

  return lineas.join('\n')
}

export function resumenEstado(estado) {
  const fuentes = Object.values(estado.fuentes ?? {})
  const documentos = fuentes.flatMap((fuente) => fuente.documentos ?? [])
  const porEstado = {}
  for (const documento of documentos) {
    porEstado[documento.estado] = (porEstado[documento.estado] ?? 0) + 1
  }
  return {
    fuentes: fuentes.length,
    accesibles: fuentes.filter((fuente) => fuente.estado === 'accesible').length,
    inaccesibles: fuentes.filter((fuente) => fuente.estado === 'inaccesible').length,
    documentos: documentos.length,
    porEstado,
    ultimaEjecucion: estado.ejecuciones?.[0]?.inicio ?? null,
  }
}
