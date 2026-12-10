// Persistencia del estado del motor entre ejecuciones.
//
// La caché de GitHub Actions es una optimización, no una fuente de verdad.
// Antes de usar un estado recuperado se comprueba:
// - que la versión del esquema es la esperada;
// - que la fecha de guardado es válida;
// - que no es más antiguo que el estado del repositorio.
// Una ejecución fallida nunca se guarda como estado válido.
import { createHash } from 'node:crypto'

export const ESQUEMA_ESTADO = 1
export const CAMPOS_MINIMOS = ['version', 'actualizado', 'ejecuciones', 'fuentes']

export function huellaEstado(estado) {
  const base = {
    version: estado.version,
    actualizado: estado.actualizado,
    guardado: estado.guardado ?? null,
    fuentes: estado.fuentes,
    ejecuciones: (estado.ejecuciones ?? []).slice(0, 5),
  }
  return createHash('sha256').update(JSON.stringify(base)).digest('hex').slice(0, 24)
}

export function fechaDeEstado(estado) {
  const candidatos = [estado?.guardado, estado?.actualizado]
  for (const valor of candidatos) {
    if (!valor) continue
    const fecha = new Date(`${String(valor).slice(0, 10)}T00:00:00Z`)
    if (!Number.isNaN(fecha.getTime())) return fecha.getTime()
  }
  return null
}

export function validarEstado(estado) {
  if (!estado || typeof estado !== 'object') {
    return { valido: false, motivo: 'el estado no es un objeto' }
  }
  for (const campo of CAMPOS_MINIMOS) {
    if (!(campo in estado)) return { valido: false, motivo: `falta el campo «${campo}»` }
  }
  if (estado.version !== ESQUEMA_ESTADO) {
    return { valido: false, motivo: `versión ${estado.version}; se esperaba ${ESQUEMA_ESTADO}` }
  }
  if (typeof estado.fuentes !== 'object' || estado.fuentes === null || Array.isArray(estado.fuentes)) {
    return { valido: false, motivo: '«fuentes» no es un objeto' }
  }
  if (!Array.isArray(estado.ejecuciones)) {
    return { valido: false, motivo: '«ejecuciones» no es una lista' }
  }
  if (fechaDeEstado(estado) === null) {
    return { valido: false, motivo: 'no tiene fecha de estado válida' }
  }
  return { valido: true, motivo: null }
}

// Marca un estado listo para guardar. La huella permite detectar ediciones a
// mano y estados restaurados de otra ejecución.
export function prepararEstado(estado, ahora = new Date().toISOString()) {
  const preparado = { ...estado, guardado: ahora, esquema: ESQUEMA_ESTADO }
  return { ...preparado, huella: huellaEstado(preparado) }
}

export function ejecucionValida(ejecucion) {
  return Boolean(ejecucion) && ejecucion.estado !== 'fallida' && ejecucion.terminada !== false
}

/**
 * Elige entre el estado del repositorio y el de la caché.
 * - Si la caché es inválida, se usa el repositorio.
 * - Si la caché es más antigua, se usa el repositorio.
 * - Si el repositorio no existe, se usa la caché válida.
 * Devuelve siempre el motivo, para dejarlo en el informe.
 */
export function elegirEstado({ repositorio = null, cache = null } = {}) {
  const revision = repositorio ? validarEstado(repositorio) : { valido: false, motivo: 'no hay estado en el repositorio' }
  const guardado = cache ? validarEstado(cache) : { valido: false, motivo: 'no hay estado en la caché' }

  if (revision.valido && guardado.valido) {
    const fechaRevision = fechaDeEstado(repositorio)
    const fechaCache = fechaDeEstado(cache)
    if (fechaCache > fechaRevision) {
      return { estado: cache, origen: 'cache', motivo: 'la caché es más reciente que el repositorio' }
    }
    return { estado: repositorio, origen: 'repositorio', motivo: 'el repositorio es igual o más reciente' }
  }
  if (revision.valido) return { estado: repositorio, origen: 'repositorio', motivo: revision.motivo ?? 'caché descartada' }
  if (guardado.valido) return { estado: cache, origen: 'cache', motivo: revision.motivo ?? 'sin estado en el repositorio' }
  return { estado: null, origen: 'ninguno', motivo: `${revision.motivo}; ${guardado.motivo}` }
}
