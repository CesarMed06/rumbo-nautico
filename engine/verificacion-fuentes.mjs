// Verificación real de las fuentes de conocimiento.
//
// Descarga cada documento oficial, recalcula la huella del documento completo
// y comprueba que:
// - la URL pertenece a una fuente oficial autorizada;
// - el documento se descarga y se puede extraer su texto;
// - la fecha de consolidación de la norma coincide con la registrada;
// - la huella del documento no ha cambiado;
// - la referencia (artículo, regla o anexo) existe en el documento;
// - el fragmento citado aparece literalmente en el texto oficial;
// - la norma figura como vigente.
//
// Los hechos derivados (fórmula o cálculo) no se presentan como citas: se
// verifican comprobando que todas sus dependencias estén verificadas.
import { descargar, motivoDeBloqueo, textoPlano } from './lib/red.mjs'
import {
  POLITICA_CONOCIMIENTO,
  esHechoDerivado,
  huellaEvidencia,
  huellaTexto,
  normalizarEspacios,
  urlOficialPermitida,
  validarHechos,
} from './conocimiento-verificado.mjs'

export const METODOS = ['html-a-texto-boe', 'html-a-texto-aemet', 'manual']

function extraerDiv(html, patronApertura) {
  const coincidencia = patronApertura.exec(html)
  if (!coincidencia) return null
  const inicio = coincidencia.index + coincidencia[0].length
  const regex = /<(\/?)div\b[^>]*>/gi
  regex.lastIndex = inicio
  let profundidad = 1
  let resultado = null
  let etiqueta
  while ((etiqueta = regex.exec(html)) !== null) {
    profundidad += etiqueta[1] ? -1 : 1
    if (profundidad === 0) {
      resultado = html.slice(inicio, etiqueta.index)
      break
    }
  }
  return resultado ?? html.slice(inicio)
}

export function leerFechaConsolidacion(texto) {
  const coincidencia = String(texto ?? '').match(
    /Última actualización,\s*publicada el\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/i
  )
  if (!coincidencia) return null
  const [, dia, mes, anio] = coincidencia
  return `${anio}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`
}

export function detectarVigencia(html, metodo) {
  const texto = textoPlano(html)
  if (/norma\s+derogada/i.test(texto)) return 'derogada'
  if (metodo === 'html-a-texto-boe') {
    return /texto\s+consolidado/i.test(texto) ? 'vigente' : 'desconocida'
  }
  if (metodo === 'html-a-texto-aemet') return 'vigente'
  return 'desconocida'
}

/**
 * Extrae el texto del documento oficial según su método de extracción.
 * Para BOE usa el bloque `#textoxslt` (texto consolidado). Para AEMET usa el
 * bloque `.texto_normal` de la página de ayuda.
 */
export function extraerDocumentoOficial(html, metodoExtraccion = 'html-a-texto-boe') {
  let bloque = null
  if (metodoExtraccion === 'html-a-texto-boe') {
    bloque = extraerDiv(String(html ?? ''), /<div[^>]*\bid=["']textoxslt["'][^>]*>/i)
  } else if (metodoExtraccion === 'html-a-texto-aemet') {
    bloque = extraerDiv(String(html ?? ''), /<div[^>]*\bclass=["'][^"']*\btexto_normal\b[^"']*["'][^>]*>/i)
  }
  if (!bloque) {
    return { ok: false, motivo: 'No se ha encontrado el bloque de contenido oficial.' }
  }
  const texto = normalizarEspacios(textoPlano(bloque))
  if (texto.length < 50) {
    return { ok: false, motivo: 'El documento oficial no contiene texto suficiente.' }
  }
  return {
    ok: true,
    texto,
    huella: huellaTexto(texto),
    fechaConsolidacion: leerFechaConsolidacion(texto),
    metodoExtraccion,
  }
}

function normalizarComparacion(texto) {
  return normalizarEspacios(texto)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

/** Comprueba que la referencia (artículo, regla, anexo o sección) existe. */
export function comprobarReferencia(referencia, texto) {
  const ref = normalizarEspacios(referencia)
  if (!ref) return { ok: false, localizador: null }
  const doc = normalizarComparacion(texto)
  const localizador = ref.match(
    /\b(regla\s+\d+(?:\s*\([a-z]\))?|art[ií]culo\s+\d+|anexo(?:\s+[ivxlcdm]+)?|secci[oó]n\s+\d+(?:\.\d+)*)\b/i
  )
  if (localizador) {
    const buscado = normalizarComparacion(localizador[1])
    if (!doc.includes(buscado)) return { ok: false, localizador: localizador[1] }
    const seccion = ref.match(/\bsecci[oó]n\s+(\d+(?:\.\d+)*)/i)
    if (seccion && !doc.includes(seccion[1])) return { ok: false, localizador: seccion[0] }
    const apartado = ref.match(/\bapartado\s+([a-z0-9]+)\b/i)
    if (apartado) {
      const letra = apartado[1].toLowerCase()
      if (letra.length === 1) {
        // No se exige el literal «d)» porque el formato del BOE varía; el
        // fragmento citado es la comprobación fina del contenido.
      } else if (!doc.includes(letra)) {
        return { ok: false, localizador: apartado[0] }
      }
    }
    return { ok: true, localizador: localizador[1] }
  }
  // Referencias sin localizador formal (por ejemplo, una página de AEMET):
  // se exige que las últimas palabras significativas aparezcan en el texto.
  const palabras = normalizarComparacion(ref).split(' ').filter((palabra) => palabra.length > 3)
  const ultimas = palabras.slice(-2)
  if (ultimas.length > 0 && ultimas.every((palabra) => doc.includes(palabra))) {
    return { ok: true, localizador: ultimas.join(' ') }
  }
  return { ok: false, localizador: null }
}

export function fragmentoEnTexto(evidencia, texto) {
  const fragmento = normalizarEspacios(evidencia)
  if (fragmento.length === 0) return false
  return normalizarEspacios(texto).includes(fragmento)
}

function marcaFallida(hecho, motivos, extra = {}) {
  return {
    id: hecho.id,
    ok: false,
    nivel: 'fallido',
    motivos,
    titulo: hecho.fuente?.titulo ?? '',
    organismo: hecho.fuente?.organismo ?? '',
    referencia: hecho.fuente?.referencia ?? '',
    url: hecho.fuente?.url ?? '',
    origen: hecho.origen,
    riesgo: hecho.riesgo,
    evidencia: hecho.evidencia ?? null,
    derivacion: hecho.derivacion ?? null,
    dependeDe: hecho.dependeDe ?? [],
    huellaDocumento: hecho.huellaDocumento ?? null,
    huellaFragmento: hecho.huellaFragmento ?? null,
    fechaConsolidacion: hecho.fuente?.fechaConsolidacion ?? null,
    fechaDescarga: hecho.fechaDescarga ?? null,
    fechaConsulta: hecho.fechaConsulta ?? null,
    fechaRevision: hecho.fechaRevision ?? null,
    estadoVigencia: hecho.estadoVigencia ?? null,
    metodoExtraccion: hecho.metodoExtraccion ?? null,
    ...extra,
  }
}

/**
 * Verifica una base de hechos contra sus fuentes oficiales.
 * `descargarImpl` permite sustituir la descarga en las pruebas.
 */
export async function verificarBaseConocimiento(
  datos,
  {
    descargarImpl = descargar,
    hoy = new Date().toISOString().slice(0, 10),
    ahora = new Date().toISOString(),
    politica = POLITICA_CONOCIMIENTO,
  } = {}
) {
  const informe = validarHechos(datos, { hoy })
  const lista = Array.isArray(datos?.hechos) ? datos.hechos : []
  const resultados = []
  const porId = new Map()

  if (informe.errores.length > 0) {
    const resultadosVacios = lista.map((hecho) =>
      marcaFallida(hecho, informe.errores.filter((error) => error.id === hecho.id).map((error) => `${error.campo}: ${error.detalle}`).slice(0, 5))
    )
    return {
      ok: false,
      errores: informe.errores,
      avisos: informe.avisos,
      resultados: resultadosVacios,
      resumen: {
        total: lista.length,
        verificados: 0,
        fallidos: lista.length,
        documentos: 0,
        documentosFallidos: 0,
        erroresValidacion: informe.errores.length,
      },
      hechos: { ...datos, hechos: lista.map((hecho) => ({ ...hecho, estadoVerificacion: 'pendiente' })) },
    }
  }

  const documentos = new Map()
  const obtenerDocumento = (url, metodo) => {
    const clave = `${metodo}|${url}`
    if (documentos.has(clave)) return documentos.get(clave)
    const promesa = (async () => {
      const bloqueo = motivoDeBloqueo(url, politica)
      if (bloqueo) return { ok: false, motivo: `URL no autorizada: ${bloqueo}` }
      try {
        const respuesta = await descargarImpl(url, {
          tipo: 'texto',
          politica,
          reintentos: 1,
          registrarRechazo: () => {},
        })
        const extraido = extraerDocumentoOficial(respuesta.cuerpo, metodo)
        if (!extraido.ok) return { ok: false, motivo: extraido.motivo }
        return {
          ok: true,
          ...extraido,
          vigencia: detectarVigencia(respuesta.cuerpo, metodo),
        }
      } catch (error) {
        return {
          ok: false,
          motivo: `No se ha podido descargar o comprobar la fuente: ${error instanceof Error ? error.message : String(error)}`,
        }
      }
    })()
    documentos.set(clave, promesa)
    return promesa
  }

  // Primero hechos literales; después derivados en orden de dependencias.
  const literales = lista.filter((hecho) => !esHechoDerivado(hecho))
  const derivados = lista.filter((hecho) => esHechoDerivado(hecho))

  for (const hecho of literales) {
    if (!urlOficialPermitida(hecho.fuente?.url)) {
      const resultado = marcaFallida(hecho, ['fuente.url: la URL no pertenece a una fuente oficial autorizada.'])
      porId.set(hecho.id, resultado)
      resultados.push(resultado)
      continue
    }
    const metodo = hecho.metodoExtraccion
    if (!METODOS.includes(metodo) || metodo === 'manual') {
      const resultado = marcaFallida(hecho, ['metodoExtraccion: el hecho no se puede comprobar en línea.'])
      porId.set(hecho.id, resultado)
      resultados.push(resultado)
      continue
    }
    const documento = await obtenerDocumento(hecho.fuente.url, metodo)
    if (!documento.ok) {
      const resultado = marcaFallida(hecho, [documento.motivo], {
        fechaConsolidacionActual: null,
        huellaDocumentoActual: null,
      })
      porId.set(hecho.id, resultado)
      resultados.push(resultado)
      continue
    }
    const motivos = []
    const tipoFuente = hecho.fuente?.tipo ?? 'norma-consolidada'
    if (tipoFuente === 'norma-consolidada') {
      if (!documento.fechaConsolidacion) {
        motivos.push('fuente.fechaConsolidacion: no se ha podido leer la fecha de consolidación en la fuente.')
      } else if (documento.fechaConsolidacion !== hecho.fuente?.fechaConsolidacion) {
        motivos.push(
          `fuente.fechaConsolidacion: la norma ha cambiado (esperada ${hecho.fuente?.fechaConsolidacion}, actual ${documento.fechaConsolidacion}); el hecho necesita revisión.`
        )
      }
    }
    if (documento.vigencia === 'derogada') {
      motivos.push('vigencia: la norma figura como derogada en la fuente oficial.')
    } else if (documento.vigencia === 'desconocida' && tipoFuente === 'norma-consolidada') {
      motivos.push('vigencia: no se ha podido confirmar que el texto sea consolidado y esté vigente.')
    }
    if (hecho.estadoVigencia !== 'vigente') {
      motivos.push(`vigencia: el hecho no está marcado como vigente (${hecho.estadoVigencia}).`)
    }
    if (documento.huella !== hecho.huellaDocumento) {
      motivos.push(
        `huellaDocumento: el documento ha cambiado (esperada ${String(hecho.huellaDocumento).slice(0, 12)}, actual ${documento.huella.slice(0, 12)}); el hecho necesita revisión.`
      )
    }
    if (huellaEvidencia(hecho.evidencia) !== hecho.huellaFragmento) {
      motivos.push('huellaFragmento: no coincide con el fragmento citado.')
    }
    if (!fragmentoEnTexto(hecho.evidencia, documento.texto)) {
      motivos.push('evidencia: el fragmento citado no aparece literalmente en el documento oficial.')
    }
    const referencia = comprobarReferencia(hecho.fuente?.referencia, documento.texto)
    if (!referencia.ok) {
      motivos.push('fuente.referencia: la referencia no se ha localizado en el documento oficial.')
    }

    const resultado = {
      id: hecho.id,
      ok: motivos.length === 0,
      nivel: motivos.length === 0 ? 'verificado' : 'fallido',
      motivos,
      titulo: hecho.fuente.titulo,
      organismo: hecho.fuente.organismo,
      referencia: hecho.fuente.referencia,
      url: hecho.fuente.url,
      origen: hecho.origen,
      riesgo: hecho.riesgo,
      evidencia: hecho.evidencia,
      derivacion: null,
      dependeDe: [],
      huellaDocumento: hecho.huellaDocumento,
      huellaDocumentoActual: documento.huella,
      huellaFragmento: hecho.huellaFragmento,
      fechaConsolidacion: hecho.fuente.fechaConsolidacion ?? null,
      fechaConsolidacionActual: documento.fechaConsolidacion,
      fechaDescarga: hecho.fechaDescarga,
      fechaConsulta: hecho.fechaConsulta,
      fechaRevision: hecho.fechaRevision,
      estadoVigencia: hecho.estadoVigencia,
      metodoExtraccion: hecho.metodoExtraccion,
      localizador: referencia.localizador ?? null,
      verificadoEl: ahora.slice(0, 10),
    }
    porId.set(hecho.id, resultado)
    resultados.push(resultado)
  }

  const pendientes = [...derivados]
  let progreso = true
  while (pendientes.length > 0 && progreso) {
    progreso = false
    for (let i = 0; i < pendientes.length; i += 1) {
      const hecho = pendientes[i]
      const dependencias = Array.isArray(hecho.dependeDe) ? hecho.dependeDe : []
      const resueltas = dependencias.every((id) => porId.has(id))
      if (!resueltas) continue
      const motivos = []
      if (!urlOficialPermitida(hecho.fuente?.url)) {
        motivos.push('fuente.url: la URL no pertenece a una fuente oficial autorizada.')
      }
      if (hecho.estadoVigencia !== 'vigente') {
        motivos.push(`vigencia: el hecho no está marcado como vigente (${hecho.estadoVigencia}).`)
      }
      for (const id of dependencias) {
        const dependencia = porId.get(id)
        if (!dependencia.ok) {
          motivos.push(`dependeDe: la dependencia ${id} no está verificada.`)
        }
      }
      if (!normalizarEspacios(hecho.derivacion)) {
        motivos.push('derivacion: falta la explicación de la fórmula derivada.')
      }
      const resultado = {
        ...marcaFallida(hecho, motivos),
        ok: motivos.length === 0,
        nivel: motivos.length === 0 ? 'verificado' : 'fallido',
        derivacion: hecho.derivacion,
        dependeDe: dependencias,
        verificadoEl: ahora.slice(0, 10),
        localizador: null,
      }
      porId.set(hecho.id, resultado)
      resultados.push(resultado)
      pendientes.splice(i, 1)
      i -= 1
      progreso = true
    }
  }
  for (const hecho of pendientes) {
    const resultado = marcaFallida(hecho, ['dependeDe: no se han podido verificar todas las dependencias del hecho derivado.'])
    porId.set(hecho.id, resultado)
    resultados.push(resultado)
  }

  const ordenados = lista.map((hecho) => porId.get(hecho.id)).filter(Boolean)
  const verificados = ordenados.filter((resultado) => resultado.ok)
  const fallidos = ordenados.filter((resultado) => !resultado.ok)
  const clavesDocumentos = [...documentos.values()]
  const promesasResueltas = await Promise.all(clavesDocumentos)
  const documentosOk = promesasResueltas.filter((documento) => documento.ok).length
  const documentosFallidos = promesasResueltas.filter((documento) => !documento.ok).length
  const modificados = fallidos.filter((resultado) =>
    resultado.motivos.some((motivo) => /ha cambiado|consolidación|derogada/.test(motivo))
  ).length

  const hechosActualizados = lista.map((hecho) => {
    const resultado = porId.get(hecho.id)
    if (resultado?.ok) return { ...hecho, estadoVerificacion: 'comprobado' }
    return {
      ...hecho,
      estadoVerificacion: hecho.estadoVerificacion === 'comprobado' ? 'pendiente' : hecho.estadoVerificacion,
      motivosVerificacion: resultado?.motivos ?? ['Sin resultado de verificación.'],
    }
  })

  return {
    ok: informe.errores.length === 0 && fallidos.length === 0,
    errores: informe.errores,
    avisos: informe.avisos,
    resultados: ordenados,
    resumen: {
      total: lista.length,
      verificados: verificados.length,
      fallidos: fallidos.length,
      documentos: documentosOk,
      documentosFallidos,
      modificados,
      derivados: derivados.length,
      literales: literales.length,
    },
    hechos: { ...datos, hechos: hechosActualizados },
  }
}
