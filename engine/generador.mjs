// Motor de generación de preguntas originales.
// Cada pregunta nace de una tarjeta de conocimiento con fuente y se calcula
// con una semilla reproducible. El generador no copia preguntas oficiales.
import { generadorAleatorio, semillaDe } from './lib/aleatorio.mjs'
import { TARJETAS, tarjetaPorId } from './conocimiento.mjs'

export const VERSION_GENERADOR = '1.0.0'
export const TITULACIONES_VALIDAS = ['per', 'pnb', 'py', 'cy']
export const MAXIMO_POR_TARJETA = 2

export function normalizarEnunciado(texto) {
  return String(texto ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function terminos(texto) {
  return new Set(normalizarEnunciado(texto).split(' ').filter((palabra) => palabra.length > 3))
}

// Similitud de Jaccard entre dos enunciados. Sirve para no repetir preguntas.
export function similitud(a, b) {
  const primero = terminos(a)
  const segundo = terminos(b)
  if (primero.size === 0 || segundo.size === 0) return 0
  let comunes = 0
  for (const palabra of primero) if (segundo.has(palabra)) comunes += 1
  return comunes / (primero.size + segundo.size - comunes)
}

export function construirPregunta(tarjeta, semilla, ahora = new Date().toISOString()) {
  const rng = generadorAleatorio(semilla)
  const generado = tarjeta.generar(rng)
  if (!generado || !Array.isArray(generado.opciones) || generado.opciones.length !== 4) {
    throw new Error(`La tarjeta ${tarjeta.id} no ha producido cuatro opciones.`)
  }
  const correctas = generado.opciones.filter((opcion) => opcion.correcta)
  if (correctas.length !== 1) {
    throw new Error(`La tarjeta ${tarjeta.id} debe tener exactamente una opción correcta.`)
  }

  return {
    id: `gen-${tarjeta.id}-${semilla.toString(36)}`,
    unidadId: tarjeta.unidadId,
    titulaciones: [...tarjeta.titulaciones],
    conceptos: [...tarjeta.conceptos],
    dificultad: tarjeta.dificultad,
    enunciado: generado.enunciado,
    opciones: generado.opciones.map((opcion) => opcion.texto),
    correcta: generado.opciones.findIndex((opcion) => opcion.correcta),
    explicaciones: generado.opciones.map((opcion) => opcion.explicacion),
    explicacion: tarjeta.explicacionGeneral,
    fuente: tarjeta.fuente,
    referencia: tarjeta.referencia,
    fechaComprobacion: ahora.slice(0, 10),
    semilla,
    versionGenerador: VERSION_GENERADOR,
    procedencia: 'conocimiento-verificado',
    confianza: tarjeta.revisado ? 'alta' : 'baja',
    estado: 'pendiente',
    tarjetaId: tarjeta.id,
    generada: ahora,
  }
}

export function generarLote({
  semilla = new Date().toISOString().slice(0, 10),
  maximo = 8,
  porTarjeta = 1,
  existentes = [],
  ahora = new Date().toISOString(),
  tarjetas = TARJETAS,
} = {}) {
  if (porTarjeta < 1 || porTarjeta > MAXIMO_POR_TARJETA) {
    throw new Error(`porTarjeta debe estar entre 1 y ${MAXIMO_POR_TARJETA}.`)
  }
  const generadas = []
  const descartadas = []
  const enunciados = existentes.map((pregunta) => pregunta.enunciado ?? '')

  for (const tarjeta of tarjetas) {
    for (let indice = 0; indice < porTarjeta; indice += 1) {
      if (generadas.length >= maximo) break
      const semillaTarjeta = semillaDe(`${semilla}|${tarjeta.id}|${indice}`)
      let pregunta
      try {
        pregunta = construirPregunta(tarjeta, semillaTarjeta, ahora)
      } catch (error) {
        descartadas.push({ tarjetaId: tarjeta.id, motivo: error instanceof Error ? error.message : String(error) })
        continue
      }

      const parecida = enunciados
        .map((enunciado) => ({ enunciado, valor: similitud(pregunta.enunciado, enunciado) }))
        .sort((a, b) => b.valor - a.valor)[0]
      if (parecida && parecida.valor >= 0.82) {
        descartadas.push({
          tarjetaId: tarjeta.id,
          motivo: `Enunciado demasiado parecido a «${parecida.enunciado.slice(0, 60)}» (${parecida.valor.toFixed(2)}).`,
        })
        continue
      }

      generadas.push(pregunta)
      enunciados.push(pregunta.enunciado)
    }
  }

  return { generadas, descartadas }
}

export function recargarTarjeta(pregunta) {
  return tarjetaPorId(pregunta.tarjetaId ?? '')
}
