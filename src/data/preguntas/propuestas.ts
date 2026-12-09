import type { Pregunta } from './tipos'
import { validarBanco } from './validador'
import type { Problema } from './validador'

export type EstadoPropuesta = 'pendiente' | 'revisada' | 'aprobada'

export type Propuesta = Pregunta & {
  unidadId: string
  titulaciones: string[]
  referencia: string
  fechaComprobacion: string
  estado: EstadoPropuesta
}

const ESTADOS: EstadoPropuesta[] = ['pendiente', 'revisada', 'aprobada']
const TITULACIONES = ['per', 'pnb', 'py', 'cy']
const MAXIMO_PROPUESTAS = 500

export function validarPropuestas(
  datos: unknown,
  contexto: { unidades: string[]; idsDelBanco: Set<string> }
): Problema[] {
  const problemas: Problema[] = []

  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    return [{ id: 'archivo', regla: 'formato', detalle: 'El archivo debe ser un objeto JSON.' }]
  }

  const fichero = datos as { version?: unknown; propuestas?: unknown }
  if (fichero.version !== 1) {
    problemas.push({ id: 'archivo', regla: 'version', detalle: 'La versión del archivo debe ser 1.' })
  }
  if (!Array.isArray(fichero.propuestas)) {
    problemas.push({
      id: 'archivo',
      regla: 'propuestas',
      detalle: 'El archivo debe tener una lista de propuestas.',
    })
    return problemas
  }
  if (fichero.propuestas.length > MAXIMO_PROPUESTAS) {
    problemas.push({
      id: 'archivo',
      regla: 'limite',
      detalle: `El archivo no puede superar las ${MAXIMO_PROPUESTAS} propuestas.`,
    })
  }

  const ids = new Set<string>()
  const hoy = new Date().toISOString().slice(0, 10)

  for (const item of fichero.propuestas) {
    if (!item || typeof item !== 'object') {
      problemas.push({ id: '(sin id)', regla: 'formato', detalle: 'Hay una propuesta que no es un objeto.' })
      continue
    }

    const propuesta = item as Partial<Propuesta> & Record<string, unknown>
    const id = typeof propuesta.id === 'string' && propuesta.id ? propuesta.id : '(sin id)'

    if (ids.has(id)) {
      problemas.push({ id, regla: 'id-repetido', detalle: 'La propuesta está repetida.' })
    }
    ids.add(id)

    if (contexto.idsDelBanco.has(id)) {
      problemas.push({ id, regla: 'id-en-el-banco', detalle: 'Ese identificador ya existe en el banco.' })
    }

    if (typeof propuesta.unidadId !== 'string' || !contexto.unidades.includes(propuesta.unidadId)) {
      problemas.push({ id, regla: 'unidad', detalle: 'La unidad no existe en el temario.' })
    }

    const titulaciones = propuesta.titulaciones
    if (
      !Array.isArray(titulaciones) ||
      titulaciones.length === 0 ||
      titulaciones.some((titulo) => typeof titulo !== 'string' || !TITULACIONES.includes(titulo))
    ) {
      problemas.push({
        id,
        regla: 'titulaciones',
        detalle: 'Indica al menos una titulación: per, pnb, py o cy.',
      })
    }

    if (typeof propuesta.referencia !== 'string' || propuesta.referencia.trim().length < 5) {
      problemas.push({
        id,
        regla: 'referencia',
        detalle: 'Falta la referencia concreta de la fuente.',
      })
    }

    const fecha = propuesta.fechaComprobacion
    if (typeof fecha !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
      problemas.push({
        id,
        regla: 'fecha',
        detalle: 'La fecha de comprobación debe ser AAAA-MM-DD.',
      })
    } else if (fecha < '2020-01-01' || fecha > hoy) {
      problemas.push({
        id,
        regla: 'fecha',
        detalle: 'La fecha de comprobación no puede ser futura ni anterior a 2020.',
      })
    }

    if (typeof propuesta.estado !== 'string' || !ESTADOS.includes(propuesta.estado as EstadoPropuesta)) {
      problemas.push({
        id,
        regla: 'estado',
        detalle: 'El estado debe ser pendiente, revisada o aprobada.',
      })
    }

    try {
      for (const problema of validarBanco([propuesta as Pregunta]).errores) {
        problemas.push({ ...problema, id })
      }
    } catch {
      problemas.push({ id, regla: 'campos', detalle: 'Faltan campos o tienen un tipo incorrecto.' })
    }
  }

  return problemas
}
