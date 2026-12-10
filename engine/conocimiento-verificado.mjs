// Base de conocimiento verificado, independiente del generador.
//
// Cada hecho enlaza una afirmación con una fuente oficial y un fragmento
// concreto. Un hecho no se considera verificado por tener una fecha reciente:
// hace falta fuente, referencia exacta, evidencia y estado «comprobado».
//
// Estados:
// - comprobado: fuente consultada y fragmento localizado.
// - pendiente: falta contrastar la fuente o el fragmento.
// - historico: correcto en su momento, ya no es la referencia actual.
// - sustituido: reemplazado por otro hecho (campo `sustituidoPor`).
// - contradictorio: dos fuentes no coinciden (campo `contradicciones`).
import { createHash } from 'node:crypto'
import { leerJson } from './lib/archivos.mjs'

export const RUTA_HECHOS = 'normativa/conocimiento/hechos.json'
export const ESTADOS_HECHO = ['comprobado', 'pendiente', 'historico', 'sustituido', 'contradictorio']
export const RIESGOS = ['bajo', 'medio', 'alto']
export const ORIGENES = ['norma', 'formula', 'definicion']

const CAMPOS_TEXTO = [
  'id',
  'concepto',
  'enunciado',
  'evidencia',
  'huellaDocumento',
  'fechaConsulta',
  'fechaRevision',
  'territorio',
  'jurisdiccion',
  'estadoVerificacion',
  'riesgo',
  'origen',
]

const FECHA = /^\d{4}-\d{2}-\d{2}$/

function texto(valor) {
  return typeof valor === 'string' ? valor.trim() : ''
}

function esFecha(valor) {
  return typeof valor === 'string' && FECHA.test(valor) && !Number.isNaN(new Date(`${valor}T00:00:00Z`).getTime())
}

export function huellaEvidencia(textoCitado) {
  return createHash('sha256').update(String(textoCitado ?? '').trim()).digest('hex').slice(0, 24)
}

export function validarHechos(datos, { hoy = new Date().toISOString().slice(0, 10) } = {}) {
  const errores = []
  const avisos = []
  if (!datos || typeof datos !== 'object' || !Array.isArray(datos.hechos)) {
    return { errores: [{ id: 'base', campo: 'formato', detalle: 'La base debe tener una lista «hechos».' }], avisos }
  }
  if (datos.version !== 1) {
    errores.push({ id: 'base', campo: 'version', detalle: 'La versión debe ser 1.' })
  }

  const ids = new Set()
  for (const hecho of datos.hechos) {
    const id = texto(hecho?.id) || '(sin id)'
    const fallo = (campo, detalle) => errores.push({ id, campo, detalle })
    const aviso = (campo, detalle) => avisos.push({ id, campo, detalle })

    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) fallo('id', 'Identificador no válido.')
    if (ids.has(id)) fallo('id', 'Identificador repetido.')
    ids.add(id)

    for (const campo of CAMPOS_TEXTO) {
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

    if (!hecho?.fuente || typeof hecho.fuente !== 'object') {
      fallo('fuente', 'Falta el objeto de fuente.')
    } else {
      const fuente = hecho.fuente
      if (!texto(fuente.organismo)) fallo('fuente.organismo', 'Falta el organismo.')
      if (!texto(fuente.titulo)) fallo('fuente.titulo', 'Falta el título.')
      if (!texto(fuente.referencia)) fallo('fuente.referencia', 'Falta el artículo, regla o apartado.')
      if (!texto(fuente.url) || !/^https:\/\//.test(fuente.url)) fallo('fuente.url', 'La URL debe ser https.')
      if (!esFecha(fuente.fechaPublicacion)) aviso('fuente.fechaPublicacion', 'Sin fecha de publicación válida.')
    }

    const esperada = huellaEvidencia(hecho?.evidencia)
    if (!texto(hecho?.huellaDocumento)) {
      fallo('huellaDocumento', 'Falta la huella del fragmento citado.')
    } else if (hecho.huellaDocumento !== esperada) {
      fallo('huellaDocumento', 'La huella no coincide con la evidencia. Recalcula el hecho.')
    }
    if (texto(hecho?.evidencia) && hecho.evidencia.trim().length < 30) {
      aviso('evidencia', 'El fragmento citado es muy corto para demostrar nada.')
    }

    if (hecho?.estadoVerificacion === 'comprobado' && !/^https:\/\//.test(texto(hecho?.fuente?.url))) {
      fallo('fuente.url', 'Un hecho comprobado necesita URL oficial.')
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
  return (hechos.hechos ?? []).filter((hecho) => hecho.estadoVerificacion === 'comprobado')
}

export function hechosParaUnidad(hechos, unidadId, { titulacion = null } = {}) {
  return hechosComprobados(hechos).filter(
    (hecho) =>
      hecho.unidades.includes(unidadId) &&
      (!titulacion || hecho.titulaciones.includes(titulacion))
  )
}

export function hechoPorId(hechos, id) {
  return (hechos.hechos ?? []).find((hecho) => hecho.id === id) ?? null
}

export function resumenHechos(hechos) {
  const lista = hechos.hechos ?? []
  const porEstado = {}
  const porRiesgo = {}
  const porTitulacion = {}
  for (const hecho of lista) {
    porEstado[hecho.estadoVerificacion] = (porEstado[hecho.estadoVerificacion] ?? 0) + 1
    porRiesgo[hecho.riesgo] = (porRiesgo[hecho.riesgo] ?? 0) + 1
    for (const titulacion of hecho.titulaciones ?? []) {
      porTitulacion[titulacion] = (porTitulacion[titulacion] ?? 0) + 1
    }
  }
  return {
    total: lista.length,
    comprobados: porEstado.comprobado ?? 0,
    porEstado,
    porRiesgo,
    porTitulacion,
    actualizado: hechos.actualizado ?? null,
  }
}
