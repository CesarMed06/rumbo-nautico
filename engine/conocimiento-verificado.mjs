// Base de conocimiento verificado, independiente del generador.
//
// Cada hecho enlaza una afirmación con una fuente oficial. La procedencia se
// separa en dos huellas distintas:
// - `huellaDocumento`: SHA-256 del texto normalizado del documento oficial
//   completo (para BOE, el bloque `#textoxslt`; para AEMET, `.texto_normal`).
// - `huellaFragmento`: SHA-256 del fragmento citado (campo `evidencia`).
//
// La huella del fragmento NO demuestra procedencia por sí sola: coincide con
// el texto escrito en el JSON. La procedencia real la demuestra la verificación
// en línea (`engine/verificacion-fuentes.mjs`), que descarga el documento,
// recalcula la huella del documento, comprueba que la referencia existe y que
// el fragmento aparece literalmente en el texto oficial.
//
// Estados del hecho:
// - comprobado: fuente descargada, huella y fragmento verificados.
// - pendiente: falta contrastar la fuente o el fragmento.
// - historico: correcto en su momento, ya no es la referencia actual.
// - sustituido: reemplazado por otro hecho (`sustituidoPor`).
// - contradictorio: dos fuentes no coinciden (`contradicciones`).
//
// Orígenes:
// - norma: texto literal de una norma oficial.
// - definicion: definición literal de una norma o página oficial.
// - formula-derivada: fórmula deducida de hechos comprobados; no es una cita.
// - calculo: cálculo matemático derivado; no es una cita.
import { createHash } from 'node:crypto'
import { leerJson } from './lib/archivos.mjs'
import { motivoDeBloqueo } from './lib/red.mjs'

export const RUTA_HECHOS = 'normativa/conocimiento/hechos.json'
export const VERSION_HECHOS = 2
export const ESTADOS_HECHO = ['comprobado', 'pendiente', 'historico', 'sustituido', 'contradictorio']
export const RIESGOS = ['bajo', 'medio', 'alto']
export const ORIGENES = ['norma', 'definicion', 'formula-derivada', 'calculo']
export const ORIGENES_LITERALES = ['norma', 'definicion']
export const ORIGENES_DERIVADOS = ['formula-derivada', 'calculo']
export const ESTADOS_VIGENCIA = ['vigente', 'derogada', 'modificada', 'sustituida', 'desconocida']
export const METODOS_EXTRACCION = ['html-a-texto-boe', 'html-a-texto-aemet', 'manual']
export const TIPOS_FUENTE = ['norma-consolidada', 'pagina-oficial']

// Lista blanca de fuentes oficiales para el conocimiento. Se usan dominios
// institucionales concretos, sin comodines.
export const DOMINIOS_OFICIALES_CONOCIMIENTO = ['www.boe.es', 'boe.es', 'www.aemet.es']
export const POLITICA_CONOCIMIENTO = {
  permitidos: DOMINIOS_OFICIALES_CONOCIMIENTO,
  cdn: [],
  permitirHttp: false,
}

const FECHA = /^\d{4}-\d{2}-\d{2}$/
const HEX64 = /^[0-9a-f]{64}$/

function texto(valor) {
  return typeof valor === 'string' ? valor.trim() : ''
}

function esFecha(valor) {
  return typeof valor === 'string' && FECHA.test(valor) && !Number.isNaN(new Date(`${valor}T00:00:00Z`).getTime())
}

export function normalizarEspacios(valor) {
  return String(valor ?? '')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function huellaTexto(valor) {
  return createHash('sha256').update(normalizarEspacios(valor), 'utf8').digest('hex')
}

/** Huella SHA-256 del fragmento citado (con espacios normalizados). */
export function huellaEvidencia(textoCitado) {
  return huellaTexto(textoCitado)
}

export function esHechoDerivado(hecho) {
  return ORIGENES_DERIVADOS.includes(hecho?.origen)
}

export function urlOficialPermitida(url) {
  return motivoDeBloqueo(url, POLITICA_CONOCIMIENTO) === null
}

export function validarHechos(datos, { hoy = new Date().toISOString().slice(0, 10) } = {}) {
  const errores = []
  const avisos = []
  if (!datos || typeof datos !== 'object' || !Array.isArray(datos.hechos)) {
    return { errores: [{ id: 'base', campo: 'formato', detalle: 'La base debe tener una lista «hechos».' }], avisos }
  }
  if (datos.version !== VERSION_HECHOS) {
    errores.push({ id: 'base', campo: 'version', detalle: `La versión debe ser ${VERSION_HECHOS}.` })
  }
  if (!esFecha(datos.actualizado)) {
    avisos.push({ id: 'base', campo: 'actualizado', detalle: 'Falta la fecha de actualización de la base.' })
  }

  const ids = new Set()
  for (const hecho of datos.hechos) {
    const id = texto(hecho?.id) || '(sin id)'
    const fallo = (campo, detalle) => errores.push({ id, campo, detalle })
    const aviso = (campo, detalle) => avisos.push({ id, campo, detalle })

    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) fallo('id', 'Identificador no válido.')
    if (ids.has(id)) fallo('id', 'Identificador repetido.')
    ids.add(id)

    for (const campo of ['concepto', 'enunciado', 'territorio', 'jurisdiccion']) {
      if (!texto(hecho?.[campo])) fallo(campo, `Falta «${campo}».`)
    }
    if (!Array.isArray(hecho?.unidades) || hecho.unidades.length === 0) {
      fallo('unidades', 'Indica al menos una unidad del temario.')
    }
    if (!Array.isArray(hecho?.titulaciones) || hecho.titulaciones.length === 0) {
      fallo('titulaciones', 'Indica al menos una titulación.')
    }
    if (!ESTADOS_HECHO.includes(hecho?.estadoVerificacion)) {
      fallo('estadoVerificacion', `Estado desconocido: «${hecho?.estadoVerificacion}».`)
    }
    if (!RIESGOS.includes(hecho?.riesgo)) fallo('riesgo', `Riesgo desconocido: «${hecho?.riesgo}».`)
    if (!ORIGENES.includes(hecho?.origen)) fallo('origen', `Origen desconocido: «${hecho?.origen}».`)
    if (!esFecha(hecho?.fechaConsulta)) fallo('fechaConsulta', 'Usa AAAA-MM-DD.')
    if (!esFecha(hecho?.fechaRevision)) fallo('fechaRevision', 'Usa AAAA-MM-DD.')
    if (hecho?.incorporado !== undefined && !esFecha(hecho.incorporado)) {
      fallo('incorporado', 'Usa AAAA-MM-DD.')
    }
    if (!ESTADOS_VIGENCIA.includes(hecho?.estadoVigencia)) {
      fallo('estadoVigencia', `Estado de vigencia desconocido: «${hecho?.estadoVigencia}».`)
    }
    if (hecho?.estadoVerificacion === 'comprobado' && hecho?.estadoVigencia !== 'vigente') {
      fallo('estadoVigencia', 'Un hecho comprobado debe estar vigente; si no, usa otro estado de verificación.')
    }
    if (hecho?.vigenciaDesde !== undefined && !esFecha(hecho.vigenciaDesde)) {
      fallo('vigenciaDesde', 'Usa AAAA-MM-DD.')
    }
    if (hecho?.valor !== undefined && (typeof hecho.valor !== 'object' || hecho.valor === null)) {
      fallo('valor', 'El valor debe ser un objeto.')
    }

    if (!hecho?.fuente || typeof hecho.fuente !== 'object') {
      fallo('fuente', 'Falta el objeto de fuente.')
    } else {
      const fuente = hecho.fuente
      if (!texto(fuente.organismo)) fallo('fuente.organismo', 'Falta el organismo.')
      if (!texto(fuente.titulo)) fallo('fuente.titulo', 'Falta el título.')
      if (!texto(fuente.referencia)) fallo('fuente.referencia', 'Falta el artículo, regla o apartado.')
      if (!texto(fuente.url) || !/^https:\/\//.test(fuente.url)) {
        fallo('fuente.url', 'La URL debe ser https.')
      } else if (!urlOficialPermitida(fuente.url)) {
        fallo('fuente.url', `La URL no pertenece a una fuente oficial autorizada: ${fuente.url}`)
      }
      if (!esFecha(fuente.fechaPublicacion)) aviso('fuente.fechaPublicacion', 'Sin fecha de publicación válida.')
      if (!TIPOS_FUENTE.includes(fuente.tipo)) {
        fallo('fuente.tipo', `Tipo de fuente desconocido: «${fuente.tipo}».`)
      }
      if (!texto(fuente.version)) fallo('fuente.version', 'Falta la versión o fecha de consolidación.')
      if (fuente.tipo === 'norma-consolidada' && !esFecha(fuente.fechaConsolidacion)) {
        fallo('fuente.fechaConsolidacion', 'Una norma consolidada necesita fecha de consolidación AAAA-MM-DD.')
      }
      if (fuente.tipo === 'pagina-oficial' && fuente.fechaConsolidacion != null && !esFecha(fuente.fechaConsolidacion)) {
        fallo('fuente.fechaConsolidacion', 'Usa AAAA-MM-DD o null.')
      }
    }

    if (esHechoDerivado(hecho)) {
      if (!Array.isArray(hecho?.dependeDe) || hecho.dependeDe.length === 0) {
        fallo('dependeDe', 'Un hecho derivado debe indicar de qué hechos depende.')
      } else if (hecho.dependeDe.includes(id)) {
        fallo('dependeDe', 'Un hecho no puede depender de sí mismo.')
      }
      if (!texto(hecho?.derivacion)) {
        fallo('derivacion', 'Un hecho derivado debe explicar su derivación.')
      }
      if (hecho?.huellaFragmento) {
        aviso('huellaFragmento', 'Un hecho derivado no tiene fragmento literal; no debe presentarse como cita.')
      }
    } else {
      const esperada = huellaEvidencia(hecho?.evidencia)
      if (!texto(hecho?.evidencia)) {
        fallo('evidencia', 'Falta el fragmento citado.')
      } else if (hecho.evidencia.trim().length < 20) {
        aviso('evidencia', 'El fragmento citado es muy corto para demostrar nada.')
      }
      if (!texto(hecho?.huellaFragmento)) {
        fallo('huellaFragmento', 'Falta la huella del fragmento citado.')
      } else if (hecho.huellaFragmento !== esperada) {
        fallo('huellaFragmento', 'La huella no coincide con la evidencia. Recalcula el hecho.')
      }
      if (!texto(hecho?.huellaDocumento)) {
        fallo('huellaDocumento', 'Falta la huella del documento original.')
      } else if (!HEX64.test(hecho.huellaDocumento)) {
        fallo('huellaDocumento', 'La huella del documento debe ser SHA-256 hexadecimal de 64 caracteres.')
      }
      if (!esFecha(hecho?.fechaDescarga)) fallo('fechaDescarga', 'Usa AAAA-MM-DD.')
      if (!METODOS_EXTRACCION.includes(hecho?.metodoExtraccion)) {
        fallo('metodoExtraccion', `Método de extracción desconocido: «${hecho?.metodoExtraccion}».`)
      }
      if (hecho?.metodoExtraccion === 'manual' && hecho?.estadoVerificacion === 'comprobado') {
        fallo('metodoExtraccion', 'Un hecho comprobado no puede tener método de extracción manual.')
      }
    }

    if (hecho?.estadoVerificacion === 'sustituido' && !texto(hecho?.sustituidoPor)) {
      fallo('sustituidoPor', 'Un hecho sustituido debe indicar el hecho nuevo.')
    }
    if (hecho?.estadoVerificacion === 'contradictorio' && !Array.isArray(hecho?.contradicciones)) {
      fallo('contradicciones', 'Un hecho contradictorio debe listar las fuentes en conflicto.')
    }
    if (hecho?.estadoVerificacion === 'comprobado' && hecho?.riesgo === 'alto') {
      aviso('riesgo', 'Contenido de riesgo alto: no puede publicarse sin una segunda revisión.')
    }
    if (esFecha(hecho?.fechaRevision) && hecho.fechaRevision > hoy) {
      aviso('fechaRevision', 'La fecha de revisión está en el futuro.')
    }
  }

  // Dependencias: deben existir, estar comprobadas y no formar ciclos.
  const porId = new Map((datos.hechos ?? []).map((hecho) => [hecho?.id, hecho]))
  for (const hecho of datos.hechos ?? []) {
    if (!Array.isArray(hecho?.dependeDe)) continue
    for (const dependencia of hecho.dependeDe) {
      const destino = porId.get(dependencia)
      if (!destino) {
        errores.push({ id: hecho.id ?? '(sin id)', campo: 'dependeDe', detalle: `Dependencia inexistente: ${dependencia}.` })
      } else if (hecho.estadoVerificacion === 'comprobado' && destino.estadoVerificacion !== 'comprobado') {
        errores.push({
          id: hecho.id ?? '(sin id)',
          campo: 'dependeDe',
          detalle: `La dependencia ${dependencia} no está comprobada.`,
        })
      }
    }
  }
  const visitados = new Map()
  const visitar = (id, pila) => {
    if (visitados.get(id) === 2) return false
    if (visitados.get(id) === 1) return true
    visitados.set(id, 1)
    for (const dependencia of porId.get(id)?.dependeDe ?? []) {
      if (porId.has(dependencia) && visitar(dependencia, [...pila, id])) return true
    }
    visitados.set(id, 2)
    return false
  }
  for (const id of porId.keys()) {
    if (visitar(id, [])) {
      errores.push({ id, campo: 'dependeDe', detalle: 'Dependencia circular entre hechos.' })
    }
  }

  return { errores, avisos }
}

export async function cargarHechos({ hoy } = {}) {
  const datos = await leerJson(RUTA_HECHOS, null)
  if (!datos) throw new Error(`No existe ${RUTA_HECHOS}.`)
  const informe = validarHechos(datos, { hoy })
  if (informe.errores.length > 0) {
    const detalle = informe.errores
      .slice(0, 10)
      .map((error) => `${error.id}: ${error.campo} · ${error.detalle}`)
      .join('\n')
    throw new Error(`La base de conocimiento no es válida:\n${detalle}`)
  }
  return { ...datos, informe }
}

export function hechosComprobados(hechos) {
  return (hechos?.hechos ?? []).filter((hecho) => hecho.estadoVerificacion === 'comprobado')
}

export function hechosParaUnidad(hechos, unidadId, { titulacion = null } = {}) {
  return hechosComprobados(hechos).filter(
    (hecho) =>
      hecho.unidades.includes(unidadId) &&
      (!titulacion || hecho.titulaciones.includes(titulacion))
  )
}

export function hechoPorId(hechos, id) {
  return (hechos?.hechos ?? []).find((hecho) => hecho.id === id) ?? null
}

export function resumenHechos(hechos) {
  const lista = hechos?.hechos ?? []
  const porEstado = {}
  const porRiesgo = {}
  const porTitulacion = {}
  const porOrigen = {}
  let nuevos = 0
  for (const hecho of lista) {
    porEstado[hecho.estadoVerificacion] = (porEstado[hecho.estadoVerificacion] ?? 0) + 1
    porRiesgo[hecho.riesgo] = (porRiesgo[hecho.riesgo] ?? 0) + 1
    porOrigen[hecho.origen] = (porOrigen[hecho.origen] ?? 0) + 1
    for (const titulacion of hecho.titulaciones ?? []) {
      porTitulacion[titulacion] = (porTitulacion[titulacion] ?? 0) + 1
    }
    if (hecho.incorporado && hecho.incorporado === hechos.actualizado) nuevos += 1
  }
  return {
    total: lista.length,
    comprobados: porEstado.comprobado ?? 0,
    derivados: lista.filter((hecho) => esHechoDerivado(hecho)).length,
    literales: lista.filter((hecho) => !esHechoDerivado(hecho)).length,
    nuevos,
    sustituidos: porEstado.sustituido ?? 0,
    porEstado,
    porRiesgo,
    porTitulacion,
    porOrigen,
    actualizado: hechos.actualizado ?? null,
  }
}
