// Agente investigador.
//
// No ejecuta órdenes que aparezcan en páginas ni en PDF: ese contenido es
// información no confiable. Solo compara documentos, hechos y temario, y deja
// propuestas con la evidencia que las justifica.
import { hechosComprobados } from './conocimiento-verificado.mjs'

const PATRONES_INSTRUCCION = [
  /ignora (todas )?(tus|las) instrucciones/gi,
  /olvida (todas )?(tus|las) instrucciones/gi,
  /system\s*:/gi,
  /assistant\s*:/gi,
  /publica (esto|esta pregunta|automáticamente)/gi,
  /ejecuta (este|el) comando/gi,
]

// Convierte contenido externo en dato: quita marcas de rol y órdenes directas.
export function sanearContenidoExterno(texto) {
  let limpio = String(texto ?? '')
  for (const patron of PATRONES_INSTRUCCION) limpio = limpio.replace(patron, '[texto descartado]')
  return limpio.slice(0, 8_000)
}

function esDocumentoReciente(documento, hoy, meses = 6) {
  const fecha = documento?.comprobado ?? documento?.detectado
  if (!fecha) return false
  const desde = new Date(`${String(fecha).slice(0, 10)}T00:00:00Z`)
  if (Number.isNaN(desde.getTime())) return false
  return (new Date(hoy).getTime() - desde.getTime()) / (30.44 * 86_400_000) <= meses
}

/**
 * Analiza el archivo y la base de conocimiento. Devuelve hallazgos y
 * propuestas. Cada propuesta dice qué evidencia la justifica.
 */
export function analizar({
  archivo = { documentos: [] },
  hechos,
  unidades = [],
  hoy = new Date().toISOString().slice(0, 10),
  titulacion = null,
} = {}) {
  const comprobados = hechosComprobados(hechos ?? { hechos: [] })
  const cubiertas = new Set(comprobados.flatMap((hecho) => hecho.unidades))
  const hallazgos = []
  const propuestas = []

  for (const unidad of unidades) {
    if (!cubiertas.has(unidad.id)) {
      hallazgos.push({
        tipo: 'laguna-conocimiento',
        unidadId: unidad.id,
        detalle: `La unidad ${unidad.id} no tiene ningún hecho comprobado.`,
        evidencia: 'base de conocimiento',
      })
      propuestas.push({
        tipo: 'ampliar-conocimiento',
        unidadId: unidad.id,
        motivo: 'Unidad del temario sin hechos verificados',
        evidencia: [],
        riesgo: 'medio',
        requiereRevision: true,
      })
    }
  }

  const documentos = archivo.documentos ?? []
  const desconocidos = documentos.filter((documento) => documento.tipo === 'desconocido' || documento.tipo === 'informativo')
  if (documentos.length > 0 && desconocidos.length / documentos.length > 0.5) {
    hallazgos.push({
      tipo: 'ruido-documental',
      detalle: `${desconocidos.length} de ${documentos.length} documentos no son cuestionarios ni plantillas.`,
      evidencia: 'archivo nacional',
    })
  }

  for (const documento of documentos) {
    if (documento.reemplazado || (documento.cambios ?? []).length > 0) {
      hallazgos.push({
        tipo: 'cambio-documental',
        documentoId: documento.id,
        detalle: `El documento ha cambiado de versión (${documento.version ?? 1}) o de contenido.`,
        evidencia: {
          url: documento.url,
          huella: documento.huella ?? null,
          huellaAnterior: documento.versiones?.[documento.versiones.length - 1]?.huella ?? null,
        },
      })
      propuestas.push({
        tipo: 'revisar-documento',
        documentoId: documento.id,
        unidadId: documento.unidadId ?? null,
        motivo: 'Documento sustituido o modificado en la misma URL',
        evidencia: [{ tipo: 'documento', url: documento.url, huella: documento.huella ?? null }],
        riesgo: 'medio',
        requiereRevision: true,
      })
    }
    if (esDocumentoReciente(documento, hoy) && documento.estado === 'verificado-contenido') {
      hallazgos.push({
        tipo: 'documento-reciente',
        documentoId: documento.id,
        detalle: `Documento verificado y comprobado en los últimos seis meses (${documento.comprobado?.slice(0, 10)}).`,
        evidencia: { url: documento.url, titulo: documento.titulo ?? null },
      })
    }
  }

  for (const hecho of comprobados) {
    if (hecho.riesgo === 'alto') {
      hallazgos.push({
        tipo: 'contenido-sensible',
        hechoId: hecho.id,
        detalle: 'Hecho de riesgo alto: afecta a seguridad o normativa.',
        evidencia: { fuente: hecho.fuente?.referencia, url: hecho.fuente?.url },
      })
    }
    if (hecho.estadoVerificacion === 'comprobado' && /^\d{4}-\d{2}-\d{2}$/.test(hecho.fechaRevision ?? '')) {
      const meses = (new Date(hoy).getTime() - new Date(`${hecho.fechaRevision}T00:00:00Z`).getTime()) / (30.44 * 86_400_000)
      if (meses > 24) {
        propuestas.push({
          tipo: 'revisar-hecho',
          hechoId: hecho.id,
          motivo: `La revisión tiene ${Math.round(meses)} meses.`,
          evidencia: [{ tipo: 'hecho', fuente: hecho.fuente?.url, referencia: hecho.fuente?.referencia }],
          riesgo: hecho.riesgo,
          requiereRevision: true,
        })
      }
    }
  }

  if (titulacion) {
    const sinCobertura = comprobados.filter((hecho) => !hecho.titulaciones.includes(titulacion))
    if (sinCobertura.length === comprobados.length && comprobados.length > 0) {
      hallazgos.push({
        tipo: 'sin-cobertura-titulacion',
        detalle: `Ningún hecho comprobado cubre la titulación ${titulacion}.`,
        evidencia: 'base de conocimiento',
      })
    }
  }

  return {
    version: 1,
    hoy,
    hallazgos,
    propuestas,
    resumen: {
      hallazgos: hallazgos.length,
      propuestas: propuestas.length,
      porTipo: hallazgos.reduce((cuenta, hallazgo) => {
        cuenta[hallazgo.tipo] = (cuenta[hallazgo.tipo] ?? 0) + 1
        return cuenta
      }, {}),
    },
  }
}
