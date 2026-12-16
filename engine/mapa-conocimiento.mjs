// Mapa nacional de conocimiento por titulación y unidad.
//
// La matriz base (`normativa/conocimiento/mapa-titulaciones.json`) sale del
// temario oficial del Real Decreto 875/2014. Aquí se cruza con los hechos
// comprobados. La cobertura es una estimación léxica: nunca se declara
// completa solo porque exista un hecho en la unidad.
import { leerJson } from './lib/archivos.mjs'
import { hechosComprobados } from './conocimiento-verificado.mjs'

export const RUTA_MAPA_TITULACIONES = 'normativa/conocimiento/mapa-titulaciones.json'
export const TITULACIONES = ['ln', 'pnb', 'per', 'py', 'cy']

const VACIAS = new Set([
  'de', 'la', 'el', 'los', 'las', 'y', 'en', 'del', 'al', 'por', 'para', 'con', 'sin',
  'sobre', 'entre', 'un', 'una', 'unos', 'unas', 'que', 'su', 'sus', 'o', 'a', 'e',
  'se', 'lo', 'como', 'mas', 'más', 'es', 'son', 'the', 'of', 'and',
])

function normalizar(texto) {
  return String(texto ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function palabras(texto) {
  return normalizar(texto)
    .split(' ')
    .filter((palabra) => palabra.length > 3 && !VACIAS.has(palabra))
}

function textoHecho(hecho) {
  return [hecho.concepto, hecho.enunciado, hecho.evidencia, hecho.derivacion].filter(Boolean).join(' ')
}

function conceptoCubierto(concepto, hechos) {
  const clave = palabras(concepto)
  if (clave.length === 0) return false
  // Coincidencia léxica con el conjunto de hechos de la unidad. Es una
  // estimación transparente, no una prueba de que el alumno domine el concepto.
  const texto = normalizar(hechos.map(textoHecho).join(' '))
  return clave.every((palabra) => texto.includes(palabra))
}

export function validarMapaTitulaciones(datos) {
  const errores = []
  if (!datos || typeof datos !== 'object' || !Array.isArray(datos.titulaciones)) {
    return { errores: [{ campo: 'formato', detalle: 'El mapa debe tener una lista «titulaciones».' }] }
  }
  const ids = new Set()
  for (const titulacion of datos.titulaciones) {
    if (!TITULACIONES.includes(titulacion?.id)) {
      errores.push({ campo: 'titulacion.id', detalle: `Titulación desconocida: ${titulacion?.id}` })
    }
    if (ids.has(titulacion?.id)) errores.push({ campo: 'titulacion.id', detalle: `Titulación repetida: ${titulacion?.id}` })
    ids.add(titulacion?.id)
    if (!Array.isArray(titulacion?.unidades) || titulacion.unidades.length === 0) {
      errores.push({ campo: 'unidades', detalle: `La titulación ${titulacion?.id} no tiene unidades.` })
    }
    for (const unidad of titulacion?.unidades ?? []) {
      if (!unidad?.id || !unidad?.titulo) errores.push({ campo: 'unidad', detalle: 'Cada unidad necesita id y título.' })
      if (!Array.isArray(unidad?.conceptos) || unidad.conceptos.length === 0) {
        errores.push({ campo: 'conceptos', detalle: `La unidad ${unidad?.id} no tiene conceptos.` })
      }
    }
  }
  for (const titulacion of TITULACIONES) {
    if (!ids.has(titulacion)) errores.push({ campo: 'titulacion.id', detalle: `Falta la titulación ${titulacion}.` })
  }
  return { errores }
}

export async function cargarMapaTitulaciones() {
  const datos = await leerJson(RUTA_MAPA_TITULACIONES, null)
  if (!datos) throw new Error(`No existe ${RUTA_MAPA_TITULACIONES}.`)
  const { errores } = validarMapaTitulaciones(datos)
  if (errores.length > 0) {
    throw new Error(`El mapa de titulaciones no es válido: ${errores.map((error) => error.detalle).join(' ')}`)
  }
  return datos
}

const ORDEN_RIESGO = { bajo: 0, medio: 1, alto: 2 }

/**
 * Cruza el mapa con los hechos comprobados. Devuelve la matriz con cobertura,
 * lagunas, riesgo del conocimiento y fuentes oficiales necesarias.
 */
export function evaluarCobertura(mapa, hechos, { titulaciones = null } = {}) {
  const comprobados = hechosComprobados(hechos ?? { hechos: [] })
  const seleccion = titulaciones ?? TITULACIONES
  const resultado = {
    version: 1,
    actualizado: hechos?.actualizado ?? null,
    fuenteTemario: mapa.fuenteTemario ?? null,
    metodoCobertura: 'coincidencia-lexica',
    advertencia:
      'La cobertura es una estimación léxica entre los conceptos del temario y los hechos comprobados. Tener un hecho no equivale a dominar la unidad: nunca se marca como completa.',
    titulaciones: [],
    resumen: {
      titulaciones: seleccion.length,
      unidades: 0,
      unidadesConHechos: 0,
      unidadesSinHechos: 0,
      conceptosCubiertos: 0,
      conceptosTotal: 0,
      hechosUsados: 0,
      porTitulacion: {},
    },
  }

  for (const titulacion of mapa.titulaciones ?? []) {
    if (!seleccion.includes(titulacion.id)) continue
    const unidades = []
    let conHechos = 0
    let sinHechos = 0
    let conceptosCubiertosTitulacion = 0
    let conceptosTotalTitulacion = 0
    const idsUsados = new Set()
    for (const unidad of titulacion.unidades ?? []) {
      const propios = comprobados.filter(
        (hecho) => hecho.titulaciones.includes(titulacion.id) && hecho.unidades.includes(unidad.id)
      )
      for (const hecho of propios) idsUsados.add(hecho.id)
      const conceptosCubiertos = (unidad.conceptos ?? []).filter((concepto) => conceptoCubierto(concepto, propios))
      const lagunas = (unidad.conceptos ?? []).filter((concepto) => !conceptosCubiertos.includes(concepto))
      const riesgoHechos = propios.reduce((maximo, hecho) => {
        return (ORDEN_RIESGO[hecho.riesgo] ?? 0) > (ORDEN_RIESGO[maximo] ?? 0) ? hecho.riesgo : maximo
      }, 'bajo')
      const nivel = propios.length === 0 ? 'sin-hechos' : conceptosCubiertos.length === 0 ? 'inicial' : 'parcial'
      if (propios.length > 0) conHechos += 1
      else sinHechos += 1
      conceptosCubiertosTitulacion += conceptosCubiertos.length
      conceptosTotalTitulacion += unidad.conceptos?.length ?? 0
      unidades.push({
        id: unidad.id,
        numero: unidad.numero ?? null,
        titulo: unidad.titulo,
        riesgo: unidad.riesgo ?? 'medio',
        riesgoHechos: propios.length > 0 ? riesgoHechos : null,
        fuentesOficiales: unidad.fuentesOficiales ?? [],
        conceptos: unidad.conceptos ?? [],
        conceptosCubiertos,
        lagunas,
        hechos: propios.map((hecho) => hecho.id),
        cobertura: {
          nivel,
          hechos: propios.length,
          conceptosCubiertos: conceptosCubiertos.length,
          conceptosTotal: unidad.conceptos?.length ?? 0,
          completa: false,
          nota: 'Coincidencia léxica con el temario; no acredita dominio completo de la unidad.',
        },
      })
    }
    const total = unidades.length
    resultado.titulaciones.push({
      id: titulacion.id,
      nombre: titulacion.nombre,
      unidades,
      resumen: {
        unidades: total,
        conHechos,
        sinHechos,
        conceptosCubiertos: conceptosCubiertosTitulacion,
        conceptosTotal: conceptosTotalTitulacion,
        hechosUsados: idsUsados.size,
        completa: false,
      },
    })
    resultado.resumen.unidades += total
    resultado.resumen.unidadesConHechos += conHechos
    resultado.resumen.unidadesSinHechos += sinHechos
    resultado.resumen.conceptosCubiertos += conceptosCubiertosTitulacion
    resultado.resumen.conceptosTotal += conceptosTotalTitulacion
    resultado.resumen.hechosUsados += idsUsados.size
    resultado.resumen.porTitulacion[titulacion.id] = { unidades: total, conHechos, sinHechos }
  }
  return resultado
}

export function resumenMapaCobertura(mapa) {
  if (!mapa) return null
  return {
    actualizado: mapa.actualizado,
    metodoCobertura: mapa.metodoCobertura,
    advertencia: mapa.advertencia,
    fuenteTemario: mapa.fuenteTemario,
    resumen: mapa.resumen,
    titulaciones: (mapa.titulaciones ?? []).map((titulacion) => ({
      id: titulacion.id,
      nombre: titulacion.nombre,
      resumen: titulacion.resumen,
      unidades: (titulacion.unidades ?? []).map((unidad) => ({
        id: unidad.id,
        numero: unidad.numero,
        titulo: unidad.titulo,
        riesgo: unidad.riesgo,
        fuentesOficiales: unidad.fuentesOficiales,
        hechos: unidad.hechos,
        lagunas: unidad.lagunas,
        cobertura: unidad.cobertura,
      })),
    })),
  }
}
