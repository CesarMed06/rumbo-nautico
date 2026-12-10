// Publicación controlada en dos vías.
// - Vía automática: solo preguntas aprobadas por el auditor y con tarjeta
//   revisada. Cambios pequeños, reversibles y con historial.
// - Cuarentena: todo lo demás no se publica nunca.
import { huella } from './lib/archivos.mjs'

export const MAXIMO_PUBLICADAS = 400

export function datosVacios() {
  return { version: 1, actualizado: null, preguntas: [] }
}

export function historialVacio() {
  return { version: 1, actualizado: null, operaciones: [] }
}

// Decide qué entra y qué no. No escribe nada.
export function planificarPublicacion({ auditoria, publicadas = [], maximo = MAXIMO_PUBLICADAS }) {
  const idsPublicados = new Set(publicadas.map((pregunta) => pregunta.id))
  const aprobadas = []
  const omitidas = []

  for (const pregunta of auditoria.aprobadas) {
    if (idsPublicados.has(pregunta.id)) {
      omitidas.push({ id: pregunta.id, motivo: 'ya publicada' })
      continue
    }
    if (aprobadas.length + publicadas.length >= maximo) {
      omitidas.push({ id: pregunta.id, motivo: 'límite de preguntas publicadas' })
      continue
    }
    aprobadas.push(pregunta)
  }

  const cuarentena = auditoria.cuarentena.map(({ pregunta, informe }) => ({
    id: pregunta.id,
    tarjetaId: pregunta.tarjetaId,
    motivos: informe.errores,
  }))

  return {
    aprobadas,
    cuarentena,
    omitidas,
    resumen: {
      candidatas: auditoria.aprobadas.length + auditoria.cuarentena.length,
      aprobadas: aprobadas.length,
      cuarentena: cuarentena.length,
      omitidas: omitidas.length,
    },
  }
}

export function aplicarPublicacion(datos, aprobadas, { ahora = new Date().toISOString(), maximo = MAXIMO_PUBLICADAS } = {}) {
  const existentes = datos?.preguntas ?? []
  const ids = new Set(existentes.map((pregunta) => pregunta.id))
  const nuevas = aprobadas.filter((pregunta) => !ids.has(pregunta.id))
  if (nuevas.length === 0) {
    return { datos: { ...datosVacios(), ...datos, preguntas: existentes }, operacion: null }
  }

  const preguntas = [...existentes, ...nuevas].slice(-maximo)
  const operacion = {
    id: `op-${ahora.replace(/[^0-9]/g, '').slice(0, 14)}`,
    fecha: ahora,
    tipo: 'publicacion',
    ids: nuevas.map((pregunta) => pregunta.id),
    antes: { total: existentes.length, huella: huella(JSON.stringify(existentes)) },
    despues: { total: preguntas.length, huella: huella(JSON.stringify(preguntas)) },
    motivo: 'Preguntas originales con tarjeta revisada que han superado el auditor.',
  }

  return {
    datos: { version: 1, actualizado: ahora.slice(0, 10), preguntas },
    operacion,
  }
}

export function revertirUltimaPublicacion(datos, historial, { ahora = new Date().toISOString() } = {}) {
  const operaciones = historial?.operaciones ?? []
  const ultima = operaciones.find((operacion) => operacion.tipo === 'publicacion')
  if (!ultima) {
    return { datos, historial, operacion: null }
  }
  const ids = new Set(ultima.ids)
  const preguntas = (datos?.preguntas ?? []).filter((pregunta) => !ids.has(pregunta.id))
  const operacion = {
    id: `op-${ahora.replace(/[^0-9]/g, '').slice(0, 14)}`,
    fecha: ahora,
    tipo: 'reversion',
    ids: ultima.ids,
    antes: { total: datos?.preguntas?.length ?? 0, huella: huella(JSON.stringify(datos?.preguntas ?? [])) },
    despues: { total: preguntas.length, huella: huella(JSON.stringify(preguntas)) },
    motivo: `Reversión de ${ultima.id}.`,
  }
  return {
    datos: { ...datosVacios(), ...datos, actualizado: ahora.slice(0, 10), preguntas },
    historial: { ...historialVacio(), ...historial, actualizado: ahora.slice(0, 10), operaciones: [operacion, ...operaciones] },
    operacion,
  }
}

export function registrarOperacion(historial, operacion) {
  if (!operacion) return { ...historialVacio(), ...historial }
  return {
    ...historialVacio(),
    ...historial,
    actualizado: operacion.fecha.slice(0, 10),
    operaciones: [operacion, ...(historial?.operaciones ?? [])].slice(0, 200),
  }
}

export function informePublicacion(plan) {
  const lineas = [
    '# Publicación controlada',
    '',
    `Candidatas: ${plan.resumen.candidatas}. Aprobadas: ${plan.resumen.aprobadas}. Cuarentena: ${plan.resumen.cuarentena}. Omitidas: ${plan.resumen.omitidas}.`,
    '',
    '## Aprobadas para publicar',
    '',
  ]
  if (plan.aprobadas.length === 0) lineas.push('Ninguna.')
  for (const pregunta of plan.aprobadas) {
    lineas.push(`- ${pregunta.id} · ${pregunta.unidadId} · ${pregunta.fuente}`)
  }
  lineas.push('', '## Cuarentena', '')
  if (plan.cuarentena.length === 0) lineas.push('Ninguna.')
  for (const item of plan.cuarentena) {
    lineas.push(`- ${item.id}: ${item.motivos.join(' ')}`)
  }
  return lineas.join('\n')
}
