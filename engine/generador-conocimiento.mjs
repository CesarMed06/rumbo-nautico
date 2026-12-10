// Generador de preguntas basado en hechos verificados.
//
// No usa las ocho tarjetas antiguas. Cada pregunta se construye a partir de un
// hecho comprobado, con su fuente y su referencia, y varía el contexto y los
// distractores. Los cálculos se hacen con código, no con texto del modelo.
import { generadorAleatorio, entero, semillaDe } from './lib/aleatorio.mjs'
import { hechosComprobados } from './conocimiento-verificado.mjs'
import { similitud } from './generador.mjs'

export const VERSION = '2.0.0'
const MILLA = 1852

function numeros(texto) {
  return String(texto).match(/-?\d+(?:[.,]\d+)?/g)?.map((valor) => Number(valor.replace(',', '.'))) ?? []
}

function formatear(numero) {
  return Number.isInteger(numero) ? String(numero) : numero.toFixed(2)
}

function opcion(texto, correcta, explicacion) {
  return { texto, correcta, explicacion }
}

// Cuatro opciones distintas y plausibles. Si un distractor coincide con la
// respuesta, se descarta en lugar de repetirlo.
function opcionesUnicas(rng, candidatas) {
  const vistas = new Set()
  const opciones = []
  for (const candidata of candidatas) {
    const clave = candidata.texto.trim().toLowerCase()
    if (vistas.has(clave)) continue
    vistas.add(clave)
    opciones.push(candidata)
    if (opciones.length === 4) break
  }
  if (opciones.length !== 4) throw new Error('No se han producido cuatro opciones distintas.')
  return opciones
}

function ordenar(rng, opciones) {
  const copia = [...opciones]
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = entero(rng, 0, i)
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

const PLANTILLAS = {
  'milla-nautica-metros': (rng, hecho) => {
    const millas = entero(rng, 3, 12)
    const metros = millas * MILLA
    const opciones = opcionesUnicas(rng, [
      opcion(`${formatear(metros)} metros`, true, `Correcto: ${millas} × 1 852 = ${formatear(metros)} metros.`),
      opcion(`${formatear(millas * 1609)} metros`, false, 'No es correcto: 1 609 m es una milla terrestre, no una náutica.'),
      opcion(`${formatear(millas * 1000)} metros`, false, 'No es correcto: eso sería usar 1 000 m por milla, que es un kilómetro.'),
      opcion(`${formatear(metros + 100)} metros`, false, 'No es correcto: la equivalencia exacta es 1 852 m por milla.'),
    ])
    return {
      tipo: 'calculo',
      dificultad: 1,
      enunciado: `Navegas ${millas} millas náuticas. ¿Qué distancia has recorrido en metros?`,
      opciones,
      hechos: [hecho.id],
    }
  },

  'nudo-milla-por-hora': (rng, hecho) => {
    const nudos = entero(rng, 4, 12)
    const metrosHora = nudos * MILLA
    const opciones = opcionesUnicas(rng, [
      opcion(`${formatear(metrosHora)} metros`, true, `Correcto: ${nudos} nudos × 1 852 m = ${formatear(metrosHora)} metros en una hora.`),
      opcion(`${formatear(nudos * 1609)} metros`, false, 'No es correcto: usa la milla terrestre en lugar de la náutica.'),
      opcion(`${formatear(nudos * 1000)} metros`, false, 'No es correcto: un nudo no es un kilómetro por hora.'),
      opcion(`${formatear(metrosHora + MILLA)} metros`, false, 'No es correcto: añade una milla de más.'),
    ])
    return {
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: `Una embarcación mantiene ${nudos} nudos. ¿Cuántos metros recorre en una hora?`,
      opciones,
      hechos: [hecho.id],
    }
  },

  'distancia-velocidad-tiempo': (rng, hecho) => {
    const velocidad = entero(rng, 4, 12)
    const horas = entero(rng, 2, 5)
    const distancia = velocidad * horas
    const opciones = opcionesUnicas(rng, [
      opcion(`${distancia} millas`, true, `Correcto: ${velocidad} nudos × ${horas} horas = ${distancia} millas.`),
      opcion(`${velocidad + horas} millas`, false, 'No es correcto: sumar nudos y horas no da una distancia.'),
      opcion(`${distancia + velocidad} millas`, false, 'No es correcto: añade una hora de navegación de más.'),
      opcion(`${distancia + horas} millas`, false, 'No es correcto: añade millas de más al producto.'),
    ])
    return {
      tipo: 'calculo',
      dificultad: 2,
      enunciado: `Una embarcación navega a ${velocidad} nudos durante ${horas} horas. ¿Qué distancia recorre?`,
      opciones,
      hechos: [hecho.id],
    }
  },

  'tiempo-distancia-velocidad': (rng, hecho) => {
    const velocidad = entero(rng, 2, 6) * 2
    const minutos = entero(rng, 1, 4) * 30
    const horas = minutos / 60
    const distancia = velocidad * horas
    const opciones = opcionesUnicas(rng, [
      opcion(`${minutos} minutos`, true, `Correcto: ${formatear(distancia)} millas ÷ ${velocidad} nudos = ${formatear(horas)} h = ${minutos} minutos.`),
      opcion(`${minutos + 30} minutos`, false, 'No es correcto: añade media hora al resultado.'),
      opcion(`${Math.max(15, minutos - 15)} minutos`, false, 'No es correcto: el tiempo sale de dividir la distancia entre la velocidad.'),
      opcion(`${minutos * 2} minutos`, false, 'No es correcto: duplica el tiempo calculado.'),
    ])
    return {
      tipo: 'calculo',
      dificultad: 2,
      enunciado: `¿Cuánto tarda una embarcación a ${velocidad} nudos en recorrer ${formatear(distancia)} millas?`,
      opciones,
      hechos: [hecho.id],
    }
  },

  'velocidad-media': (rng, hecho) => {
    const velocidad = entero(rng, 4, 12)
    const horas = entero(rng, 2, 5)
    const distancia = velocidad * horas
    const opciones = opcionesUnicas(rng, [
      opcion(`${velocidad} nudos`, true, `Correcto: ${distancia} millas ÷ ${horas} horas = ${velocidad} nudos.`),
      opcion(`${velocidad + 1} nudos`, false, 'No es correcto: añade un nudo al resultado de la división.'),
      opcion(`${Math.max(1, distancia - horas)} nudos`, false, 'No es correcto: resta horas a millas.'),
      opcion(`${velocidad + horas} nudos`, false, 'No es correcto: suma horas a la velocidad.'),
    ])
    return {
      tipo: 'calculo',
      dificultad: 1,
      enunciado: `Una embarcación recorre ${distancia} millas en ${horas} horas. ¿Cuál es su velocidad media?`,
      opciones,
      hechos: [hecho.id],
    }
  },

  'conversion-horas-minutos': (rng, hecho) => {
    const horas = entero(rng, 1, 6)
    const minutos = horas * 60
    const opciones = opcionesUnicas(rng, [
      opcion(`${minutos} minutos`, true, `Correcto: ${horas} × 60 = ${minutos} minutos.`),
      opcion(`${minutos + 30} minutos`, false, 'No es correcto: añade media hora.'),
      opcion(`${horas * 100} minutos`, false, 'No es correcto: usa 100 minutos por hora.'),
      opcion(`${Math.max(10, minutos - 30)} minutos`, false, 'No es correcto: quita media hora.'),
    ])
    return {
      tipo: 'conceptual',
      dificultad: 1,
      enunciado: `Una travesía dura ${horas} horas. ¿A cuántos minutos equivale?`,
      opciones,
      hechos: [hecho.id],
    }
  },

  'ripa-vuelta-encontrada': (rng, hecho) => {
    const opciones = ordenar(rng, [
      opcion(
        'Cada uno cae a estribor y pasa por la banda de babor del otro.',
        true,
        'Correcto: es la maniobra que exige la regla 14 en una vuelta encontrada.'
      ),
      opcion(
        'El de mayor eslora mantiene rumbo y el otro se aparta.',
        false,
        'No es correcto: en vuelta encontrada no hay un buque con preferencia.'
      ),
      opcion(
        'Ambos caen a babor para abrirse.',
        false,
        'No es correcto: caer a babor acerca las bandas y aumenta el riesgo.'
      ),
      opcion(
        'Solo cae a estribor el buque que lleva la velocidad mayor.',
        false,
        'No es correcto: la regla se aplica a los dos buques de propulsión mecánica.'
      ),
    ])
    return {
      tipo: 'aplicacion',
      dificultad: 2,
      enunciado:
        'Dos buques de propulsión mecánica navegan de proa con riesgo de abordaje. ¿Cómo deben maniobrar?',
      opciones,
      hechos: [hecho.id],
    }
  },
}

export function plantillasDisponibles() {
  return Object.keys(PLANTILLAS)
}

/**
 * Genera preguntas a partir de los hechos comprobados que tengan plantilla.
 * `existentes` son enunciados del banco propio para no repetirlos.
 */
export function generarDesdeHechos(hechos, {
  semilla = new Date().toISOString().slice(0, 10),
  ahora = new Date().toISOString(),
  maximo = 10,
  existentes = [],
  maxPorHecho = 1,
} = {}) {
  const comprobados = hechosComprobados(hechos)
  const generadas = []
  const descartadas = []
  const enunciados = existentes.map((pregunta) => pregunta.enunciado ?? '')
  const delLote = []
  // Dentro del mismo lote, cambiar las cifras sí es una pregunta distinta.
  // La estructura sin números debe ser igual para considerarla repetida.
  const estructura = (texto) =>
    String(texto)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\d+(?:[.,]\d+)?/g, '#')
      .replace(/[^a-z0-9#]+/g, ' ')
      .trim()

  for (const hecho of comprobados) {
    const plantilla = PLANTILLAS[hecho.id]
    if (!plantilla) {
      descartadas.push({ hechoId: hecho.id, motivo: 'Sin plantilla de generación' })
      continue
    }
    for (let indice = 0; indice < maxPorHecho; indice += 1) {
      if (generadas.length >= maximo) break
      const semillaHecho = semillaDe(`${semilla}|${hecho.id}|${indice}|2`)
      let generado
      try {
        generado = plantilla(generadorAleatorio(semillaHecho), hecho)
      } catch (error) {
        descartadas.push({ hechoId: hecho.id, motivo: error instanceof Error ? error.message : String(error) })
        continue
      }
      const correctas = generado.opciones.filter((opcion) => opcion.correcta)
      if (correctas.length !== 1) {
        descartadas.push({ hechoId: hecho.id, motivo: 'No hay exactamente una respuesta correcta' })
        continue
      }
      const parecida = enunciados
        .map((enunciado) => ({ enunciado, valor: similitud(generado.enunciado, enunciado) }))
        .sort((a, b) => b.valor - a.valor)[0]
      if (parecida && parecida.valor >= 0.82) {
        descartadas.push({
          hechoId: hecho.id,
          motivo: `Enunciado demasiado parecido a «${parecida.enunciado.slice(0, 60)}» (${parecida.valor.toFixed(2)}).`,
        })
        continue
      }
      const repetidaDelLote = delLote.find(
        (anterior) =>
          estructura(anterior.enunciado) === estructura(generado.enunciado) &&
          JSON.stringify(numeros(anterior.enunciado)) === JSON.stringify(numeros(generado.enunciado))
      )
      if (repetidaDelLote) {
        descartadas.push({
          hechoId: hecho.id,
          motivo: `Misma pregunta con las mismas cifras que «${repetidaDelLote.enunciado.slice(0, 60)}».`,
        })
        continue
      }
      const id = `gen2-${hecho.id}-${semillaHecho.toString(36)}`
      generadas.push({
        id,
        unidadId: hecho.unidades[0],
        titulaciones: [...hecho.titulaciones],
        conceptos: [hecho.concepto],
        dificultad: generado.dificultad,
        tipo: generado.tipo,
        enunciado: generado.enunciado,
        opciones: generado.opciones.map((opcion) => opcion.texto),
        correcta: generado.opciones.findIndex((opcion) => opcion.correcta),
        explicaciones: generado.opciones.map((opcion) => opcion.explicacion),
        explicacion: hecho.enunciado,
        fuente: `${hecho.fuente.titulo} · ${hecho.fuente.referencia}`,
        referencia: hecho.fuente.referencia,
        fuenteUrl: hecho.fuente.url,
        hechos: [...generado.hechos],
        nivelRiesgo: hecho.riesgo,
        fechaComprobacion: hecho.fechaConsulta,
        fechaRevision: hecho.fechaRevision,
        fechaGeneracion: ahora,
        semilla: semillaHecho,
        versionGenerador: VERSION,
        procedencia: 'conocimiento-verificado',
        estado: 'pendiente',
      })
      delLote.push(generado)
    }
  }

  return { generadas, descartadas }
}

export { numeros }
