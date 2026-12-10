// Aprendizaje adaptativo local.
// Estima el dominio de cada unidad descontando el acierto por azar (una de cada
// cuatro opciones) y propone una práctica con más peso en lo débil. No usa
// cuentas ni envía datos: todo se calcula en el navegador.
import type { Pregunta } from '../data/preguntas/tipos'
import type { Intento } from './progreso'

export type NivelDominio = 'sin-datos' | 'debil' | 'medio' | 'fuerte'
export type Confianza = 'baja' | 'media' | 'alta'

export type DominioUnidad = {
  unidadId: string
  respuestas: number
  aciertos: number
  tasaBruta: number
  tasaAjustada: number
  confianza: Confianza
  nivel: NivelDominio
}

export type IndicePreguntas = Map<string, { unidadId: string; correcta: number }>

const MINIMO_EVIDENCIA = 5
const MINIMO_CONFIANZA_MEDIA = 12

export function construirIndice(preguntasPorUnidad: Record<string, Pregunta[]>): IndicePreguntas {
  const indice: IndicePreguntas = new Map()
  for (const [unidadId, preguntas] of Object.entries(preguntasPorUnidad)) {
    for (const pregunta of preguntas) {
      if (!indice.has(pregunta.id)) indice.set(pregunta.id, { unidadId, correcta: pregunta.correcta })
    }
  }
  return indice
}

function limitar(valor: number, minimo = 0, maximo = 1) {
  return Math.min(maximo, Math.max(minimo, valor))
}

// Descuenta el 25 % de acierto esperado por azar. Con 4 de 10 aciertos, el
// dominio ajustado es 0,20; con 10 de 10, 1.
export function tasaAjustada(aciertos: number, respuestas: number): number {
  if (respuestas <= 0) return 0
  return limitar((aciertos - 0.25 * respuestas) / (0.75 * respuestas))
}

export function analizarDominio(
  intentos: Intento[],
  indice: IndicePreguntas,
  unidades: string[]
): DominioUnidad[] {
  const conteo = new Map(unidades.map((unidadId) => [unidadId, { respuestas: 0, aciertos: 0 }]))

  for (const intento of intentos) {
    intento.preguntas.forEach((id, posicion) => {
      const respuesta = intento.respuestas[posicion]
      if (respuesta === null || respuesta === undefined) return
      const pregunta = indice.get(id)
      if (!pregunta) return
      const item = conteo.get(pregunta.unidadId)
      if (!item) return
      item.respuestas += 1
      if (respuesta === pregunta.correcta) item.aciertos += 1
    })
  }

  return unidades.map((unidadId) => {
    const { respuestas, aciertos } = conteo.get(unidadId) ?? { respuestas: 0, aciertos: 0 }
    const confianza: Confianza =
      respuestas < MINIMO_EVIDENCIA ? 'baja' : respuestas < MINIMO_CONFIANZA_MEDIA ? 'media' : 'alta'
    const ajustada = tasaAjustada(aciertos, respuestas)
    const nivel: NivelDominio =
      respuestas < MINIMO_EVIDENCIA
        ? 'sin-datos'
        : ajustada < 0.5
          ? 'debil'
          : ajustada < 0.8
            ? 'medio'
            : 'fuerte'
    return {
      unidadId,
      respuestas,
      aciertos,
      tasaBruta: respuestas > 0 ? aciertos / respuestas : 0,
      tasaAjustada: ajustada,
      confianza,
      nivel,
    }
  })
}

type OpcionesSeleccion = {
  unidades: string[]
  indice: IndicePreguntas
  dominio: DominioUnidad[]
  intentos: Intento[]
  fallos?: Map<string, number>
  cantidad?: number
  azar?: () => number
}

const PESO_NIVEL: Record<NivelDominio, number> = {
  'sin-datos': 1.6,
  debil: 2.4,
  medio: 1.2,
  fuerte: 0.6,
}

// Elige preguntas con peso: más de las unidades débiles, más de las que ya han
// fallado y menos de las vistas en los dos últimos intentos.
export function seleccionarAdaptativo({
  unidades,
  indice,
  dominio,
  intentos,
  fallos = new Map(),
  cantidad = 10,
  azar = Math.random,
}: OpcionesSeleccion) {
  const nivelPorUnidad = new Map(dominio.map((item) => [item.unidadId, item.nivel]))
  const recientes = new Set(intentos.slice(0, 2).flatMap((intento) => intento.preguntas))
  const candidatas = Array.from(indice.entries())
    .filter(([, datos]) => unidades.includes(datos.unidadId))
    .map(([id]) => id)

  const pesos = candidatas.map((id) => {
    const datos = indice.get(id)
    if (!datos) return 0
    let peso = PESO_NIVEL[nivelPorUnidad.get(datos.unidadId) ?? 'sin-datos']
    peso *= 1 + Math.min(3, fallos.get(id) ?? 0) * 0.5
    if (recientes.has(id)) peso *= 0.35
    return peso
  })

  const elegidas: string[] = []
  const disponibles = [...candidatas]
  const pesosDisponibles = [...pesos]
  const total = Math.min(cantidad, disponibles.length)

  while (elegidas.length < total) {
    const suma = pesosDisponibles.reduce((acc, peso) => acc + peso, 0)
    if (suma <= 0) break
    let objetivo = azar() * suma
    let indiceElegido = 0
    for (let i = 0; i < pesosDisponibles.length; i += 1) {
      objetivo -= pesosDisponibles[i]
      if (objetivo <= 0) {
        indiceElegido = i
        break
      }
    }
    elegidas.push(disponibles[indiceElegido])
    disponibles.splice(indiceElegido, 1)
    pesosDisponibles.splice(indiceElegido, 1)
  }

  const preguntas = elegidas
    .map((id) => indice.get(id))
    .filter((datos): datos is { unidadId: string; correcta: number } => Boolean(datos))

  return {
    ids: elegidas,
    porUnidad: preguntas.reduce<Record<string, number>>((acc, datos) => {
      acc[datos.unidadId] = (acc[datos.unidadId] ?? 0) + 1
      return acc
    }, {}),
    debiles: dominio.filter((item) => item.nivel === 'debil').map((item) => item.unidadId),
    sinDatos: dominio.filter((item) => item.nivel === 'sin-datos').map((item) => item.unidadId),
  }
}

export function resumenDominio(dominio: DominioUnidad[]) {
  const conDatos = dominio.filter((item) => item.respuestas > 0)
  const respuestas = conDatos.reduce((suma, item) => suma + item.respuestas, 0)
  const aciertos = conDatos.reduce((suma, item) => suma + item.aciertos, 0)
  return {
    unidadesConDatos: conDatos.length,
    respuestas,
    aciertos,
    mediaBruta: respuestas > 0 ? aciertos / respuestas : 0,
    mediaAjustada: respuestas > 0 ? tasaAjustada(aciertos, respuestas) : 0,
    debiles: dominio.filter((item) => item.nivel === 'debil').length,
    sinDatos: dominio.filter((item) => item.nivel === 'sin-datos').length,
  }
}
