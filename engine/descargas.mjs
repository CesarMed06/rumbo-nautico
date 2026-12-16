// Política de descarga para documentos del archivo.
//
// Cualquier descarga externa debe heredar la política de su fuente. Si no se
// puede determinar la fuente o su lista de dominios, el documento no se
// descarga. Se usa también en el analizador, que vuelve a descargar PDF.
import { motivoDeBloqueo } from './lib/red.mjs'
import { politicaDeFuente } from './investigador.mjs'

/**
 * Devuelve la política aplicable a un documento del archivo.
 * @param {object} documento documento del archivo nacional (con `fuenteId` y `url`)
 * @param {Map<string, object>|object} fuentes registro de fuentes por id
 */
export function politicaParaDocumento(documento, fuentes) {
  const id = documento?.fuenteId
  const fuente =
    fuentes instanceof Map ? fuentes.get(id) ?? null : (fuentes && typeof fuentes === 'object' ? fuentes[id] ?? null : null)
  if (!id || !fuente) {
    return { ok: false, motivo: 'Fuente desconocida: el documento no se descarga sin política.', rechazado: false }
  }
  const politica = politicaDeFuente(fuente)
  if (!Array.isArray(politica.permitidos) || politica.permitidos.length === 0) {
    return { ok: false, motivo: `La fuente ${id} no tiene una política de dominios.`, rechazado: false }
  }
  if (typeof documento.url !== 'string' || !documento.url) {
    return { ok: false, motivo: 'El documento no tiene URL.', rechazado: false }
  }
  const bloqueo = motivoDeBloqueo(documento.url, politica)
  if (bloqueo) {
    return { ok: false, motivo: bloqueo, rechazado: true, politica, fuente }
  }
  return { ok: true, motivo: null, politica, fuente }
}

/**
 * Descarga un documento aplicando la política de su fuente. Lanza un error si
 * la fuente no existe, si la URL no está autorizada o si la descarga falla.
 */
export async function descargarDocumentoAnalisis(
  documento,
  { fuentes, descargarImpl, tipo = 'binario', maximoBytes = null } = {}
) {
  if (typeof descargarImpl !== 'function') throw new Error('Falta la función de descarga.')
  const autorizacion = politicaParaDocumento(documento, fuentes)
  if (!autorizacion.ok) {
    const error = new Error(autorizacion.motivo)
    error.codigo = autorizacion.rechazado ? 'rechazado' : 'sin-politica'
    throw error
  }
  const rechazos = []
  const resultado = await descargarImpl(documento.url, {
    tipo,
    politica: autorizacion.politica,
    registrarRechazo: (rechazo) => rechazos.push(rechazo),
    maximoBytes,
  })
  return { ...resultado, politica: autorizacion.politica, rechazos }
}
