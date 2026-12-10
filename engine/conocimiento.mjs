// Tarjetas de conocimiento verificado para generar preguntas originales.
//
// Reglas:
// - Solo las tarjetas con `revisado: true` pueden publicarse automáticamente.
// - Cada tarjeta calcula su respuesta con código, no con texto inventado.
// - La fuente y la referencia son obligatorias.
// - Una tarjeta conceptual de seguridad o normativa empieza sin revisar y va a
//   cuarentena hasta que una persona la valide.
import { barajar, entero } from './lib/aleatorio.mjs'

const MILLA_METROS = 1852

function opcion(texto, correcta, explicacion) {
  return { texto, correcta, explicacion }
}

function tresDecimales(numero) {
  return Math.abs(numero - Math.round(numero)) < 0.001 ? String(Math.round(numero)) : numero.toFixed(2)
}

// Baraja y se queda con cuatro opciones de texto distinto. Si dos parámetros
// producen el mismo número, la opción repetida se descarta sin romper la tarjeta.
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
  if (opciones.length !== 4) {
    throw new Error('La tarjeta no ha producido cuatro opciones distintas.')
  }
  return barajar(rng, opciones)
}

export const TARJETAS = [
  {
    id: 'distancia-velocidad-tiempo',
    unidadId: 'teoria-navegacion',
    titulaciones: ['pnb', 'per', 'py', 'cy'],
    conceptos: ['distancia = velocidad × tiempo', 'nudo = milla por hora'],
    dificultad: 1,
    fuente: 'Conversión de unidades náuticas · 1 nudo = 1 milla náutica por hora',
    referencia: 'Fórmula d = v × t, con la velocidad en nudos y el tiempo en horas.',
    revisado: true,
    explicacionGeneral:
      'La distancia en millas es la velocidad en nudos multiplicada por el tiempo en horas. Un nudo equivale a una milla náutica por hora.',
    generar(rng) {
      const velocidad = entero(rng, 4, 12)
      const horas = entero(rng, 2, 6)
      const distancia = velocidad * horas
      const opciones = opcionesUnicas(rng, [
        opcion(`${distancia} millas`, true, `Correcto: ${velocidad} nudos × ${horas} h = ${distancia} millas.`),
        opcion(`${velocidad + horas} millas`, false, 'No es correcto: sumar velocidad y tiempo no da una distancia. Hay que multiplicar.'),
        opcion(`${distancia + velocidad} millas`, false, 'No es correcto: añade una hora de más al producto.'),
        opcion(`${distancia + horas} millas`, false, 'No es correcto: añade millas de más al resultado.'),
        opcion(`${distancia + velocidad + horas} millas`, false, 'No es correcto: suma datos que no forman parte de la fórmula.'),
      ])
      return {
        enunciado: `Una embarcación navega a ${velocidad} nudos durante ${horas} horas. ¿Qué distancia recorre?`,
        opciones,
      }
    },
  },
  {
    id: 'tiempo-en-minutos',
    unidadId: 'teoria-navegacion',
    titulaciones: ['per', 'py', 'cy'],
    conceptos: ['tiempo = distancia / velocidad', 'conversión de horas a minutos'],
    dificultad: 2,
    fuente: 'Conversión de unidades náuticas · 1 hora = 60 minutos',
    referencia: 'Fórmula t = d / v y conversión de horas a minutos.',
    revisado: true,
    explicacionGeneral:
      'El tiempo es la distancia dividida entre la velocidad. El resultado en horas se multiplica por 60 para pasarlo a minutos.',
    generar(rng) {
      const velocidad = entero(rng, 2, 6) * 2
      const minutos = entero(rng, 1, 3) * 30
      const horas = minutos / 60
      const distancia = velocidad * horas
      const opciones = [
        opcion(`${minutos} minutos`, true, `Correcto: ${tresDecimales(distancia)} millas entre ${velocidad} nudos son ${tresDecimales(horas)} h, es decir, ${minutos} minutos.`),
        opcion(`${minutos + 15} minutos`, false, 'No es correcto: añade un cuarto de hora al resultado.'),
        opcion(`${minutos - 15} minutos`, false, 'No es correcto: el tiempo se obtiene dividiendo la distancia entre la velocidad.'),
        opcion(`${minutos * 2} minutos`, false, 'No es correcto: duplica el tiempo calculado.'),
      ]
      return {
        enunciado: `¿Cuánto tarda una embarcación a ${velocidad} nudos en recorrer ${tresDecimales(distancia)} millas?`,
        opciones: barajar(rng, opciones),
      }
    },
  },
  {
    id: 'milla-nautica-metros',
    unidadId: 'teoria-navegacion',
    titulaciones: ['pnb', 'per', 'py'],
    conceptos: ['1 milla náutica = 1 852 metros'],
    dificultad: 1,
    fuente: 'Definición de milla náutica · 1 milla náutica = 1 852 m',
    referencia: 'Equivalencia exacta adoptada para la milla náutica internacional.',
    revisado: true,
    explicacionGeneral:
      'La milla náutica equivale a 1 852 metros. La milla terrestre mide 1 609 metros y no se usa para distancias náuticas.',
    generar(rng) {
      const millas = entero(rng, 2, 12)
      const metros = millas * MILLA_METROS
      const opciones = [
        opcion(`${metros} metros`, true, `Correcto: ${millas} × 1 852 = ${metros} metros.`),
        opcion(`${millas * 1000} metros`, false, 'No es correcto: usa 1 000 m por milla, que es una aproximación de kilómetro.'),
        opcion(`${millas * 1609} metros`, false, 'No es correcto: 1 609 m es una milla terrestre, no una náutica.'),
        opcion(`${metros + 100} metros`, false, 'No es correcto: añade 100 m al resultado de la equivalencia.'),
      ]
      return {
        enunciado: `¿A cuántos metros equivalen ${millas} millas náuticas?`,
        opciones: barajar(rng, opciones),
      }
    },
  },
  {
    id: 'escala-carta',
    unidadId: 'carta-navegacion',
    titulaciones: ['per', 'py'],
    conceptos: ['escala de la carta', 'distancia real a partir de una medida'],
    dificultad: 2,
    fuente: 'Uso de la carta náutica · escala 1:E',
    referencia: 'Una escala 1:E significa que 1 cm en la carta son E cm en la realidad.',
    revisado: true,
    explicacionGeneral:
      'Con una escala 1:E, cada centímetro de la carta representa E centímetros reales. Se multiplica la medida por el denominador y se pasa a metros.',
    generar(rng) {
      const denominador = [25000, 50000, 100000][entero(rng, 0, 2)]
      const centimetros = entero(rng, 2, 8)
      const metros = (centimetros * denominador) / 100
      const opciones = [
        opcion(`${metros} metros`, true, `Correcto: ${centimetros} cm × ${denominador} = ${centimetros * denominador} cm = ${metros} m.`),
        opcion(`${metros / 10} metros`, false, 'No es correcto: se ha equivocado al pasar de centímetros a metros.'),
        opcion(`${metros * 10} metros`, false, 'No es correcto: multiplica por diez el resultado.'),
        opcion(`${centimetros * denominador} metros`, false, 'No es correcto: no ha pasado los centímetros a metros.'),
      ]
      return {
        enunciado: `En una carta a escala 1:${denominador} mides ${centimetros} cm entre dos puntos. ¿Qué distancia real hay?`,
        opciones: barajar(rng, opciones),
      }
    },
  },
  {
    id: 'consumo-combustible',
    unidadId: 'teoria-navegacion',
    titulaciones: ['per', 'py'],
    conceptos: ['consumo por hora', 'combustible necesario'],
    dificultad: 2,
    fuente: 'Cálculo de autonomía · consumo en litros por hora',
    referencia: 'Consumo total = consumo por hora × horas de navegación.',
    revisado: true,
    explicacionGeneral:
      'El consumo total es el consumo por hora multiplicado por las horas de navegación. No se suma el tiempo al consumo.',
    generar(rng) {
      const consumo = entero(rng, 4, 15)
      const horas = entero(rng, 2, 6)
      const litros = consumo * horas
      const opciones = opcionesUnicas(rng, [
        opcion(`${litros} litros`, true, `Correcto: ${consumo} l/h × ${horas} h = ${litros} litros.`),
        opcion(`${consumo + horas} litros`, false, 'No es correcto: suma el consumo y las horas en vez de multiplicar.'),
        opcion(`${litros + horas} litros`, false, 'No es correcto: añade litros de más al producto.'),
        opcion(`${consumo * (horas + 1)} litros`, false, 'No es correcto: cuenta una hora más de navegación.'),
        opcion(`${litros + consumo + horas} litros`, false, 'No es correcto: suma datos que no forman parte de la fórmula.'),
      ])
      return {
        enunciado: `Un motor consume ${consumo} litros por hora. ¿Cuánto combustible gasta en ${horas} horas?`,
        opciones,
      }
    },
  },
  {
    id: 'rumbo-reciproco',
    unidadId: 'teoria-navegacion',
    titulaciones: ['per', 'py', 'cy'],
    conceptos: ['rumbo recíproco', 'círculo completo de 360 grados'],
    dificultad: 1,
    fuente: 'Rumbos y demoras · círculo de 360°',
    referencia: 'El rumbo recíproco se obtiene sumando o restando 180°.',
    revisado: true,
    explicacionGeneral:
      'El rumbo recíproco apunta en la dirección opuesta: se suma 180° si el rumbo es menor de 180°, y se resta 180° si es igual o mayor.',
    generar(rng) {
      const rumbo = entero(rng, 0, 359)
      const reciproco = (rumbo + 180) % 360
      const formatear = (grados) => `${String(grados).padStart(3, '0')}°`
      const alternativas = [(rumbo + 90) % 360, (rumbo + 270) % 360, (rumbo + 180 + 10) % 360]
      const textos = new Set([formatear(reciproco)])
      const opciones = [
        opcion(formatear(reciproco), true, `Correcto: ${formatear(rumbo)} ± 180° = ${formatear(reciproco)}.`),
      ]
      for (const alternativa of alternativas) {
        if (textos.has(formatear(alternativa))) continue
        textos.add(formatear(alternativa))
        opciones.push(
          opcion(formatear(alternativa), false, 'No es correcto: el recíproco está a 180°, no a 90° ni a 190°.')
        )
      }
      let relleno = 1
      while (opciones.length < 4) {
        const valor = (rumbo + 180 + relleno * 20) % 360
        if (!textos.has(formatear(valor))) {
          textos.add(formatear(valor))
          opciones.push(opcion(formatear(valor), false, 'No es correcto: no está a 180° del rumbo inicial.'))
        }
        relleno += 1
      }
      return {
        enunciado: `Si navegas al rumbo ${formatear(rumbo)}, ¿cuál es tu rumbo recíproco?`,
        opciones: barajar(rng, opciones),
      }
    },
  },
  {
    id: 'velocidad-media',
    unidadId: 'teoria-navegacion',
    titulaciones: ['per', 'py'],
    conceptos: ['velocidad media', 'millas por hora'],
    dificultad: 1,
    fuente: 'Conversión de unidades náuticas · 1 nudo = 1 milla por hora',
    referencia: 'Velocidad media = distancia recorrida / tiempo empleado.',
    revisado: true,
    explicacionGeneral:
      'La velocidad media en nudos es la distancia en millas dividida entre el tiempo en horas.',
    generar(rng) {
      const velocidad = entero(rng, 4, 12)
      const horas = entero(rng, 2, 5)
      const distancia = velocidad * horas
      const opciones = opcionesUnicas(rng, [
        opcion(`${velocidad} nudos`, true, `Correcto: ${distancia} millas ÷ ${horas} h = ${velocidad} nudos.`),
        opcion(`${velocidad + 1} nudos`, false, 'No es correcto: añade un nudo al resultado de la división.'),
        opcion(`${distancia - horas} nudos`, false, 'No es correcto: resta el tiempo a la distancia.'),
        opcion(`${distancia + horas} nudos`, false, 'No es correcto: suma el tiempo a la distancia.'),
        opcion(`${velocidad + horas} nudos`, false, 'No es correcto: suma las horas a la velocidad.'),
      ])
      return {
        enunciado: `Una embarcación recorre ${distancia} millas en ${horas} horas. ¿Cuál es su velocidad media?`,
        opciones,
      }
    },
  },
  {
    id: 'ripa-vuelta-encontrada',
    unidadId: 'ripa',
    titulaciones: ['pnb', 'per'],
    conceptos: ['vuelta encontrada', 'RIPA regla 14'],
    dificultad: 2,
    fuente: 'RIPA · regla 14 (situación de vuelta encontrada)',
    referencia: 'Reglamento Internacional para Prevenir Abordajes, regla 14.',
    revisado: false,
    notaRevision: 'Pendiente de revisión humana: afecta a seguridad y debe contrastarse con el texto vigente del RIPA.',
    explicacionGeneral:
      'En una situación de vuelta encontrada, cada buque debe caer a estribor para pasar por la banda de babor del otro.',
    generar(rng) {
      const opciones = [
        opcion('Cada buque cae a estribor y pasa por la banda de babor del otro.', true, 'Correcto: es la maniobra que exige la regla 14 del RIPA.'),
        opcion('El buque de mayor eslora tiene preferencia y mantiene rumbo.', false, 'No es correcto: en vuelta encontrada no hay buque con preferencia.'),
        opcion('Ambos buques caen a babor para abrirse.', false, 'No es correcto: caer a babor acerca las bandas y aumenta el riesgo.'),
        opcion('Solo cae a estribor el buque que navega a motor.', false, 'No es correcto: la regla se aplica a los dos buques que se encuentran de proa.'),
      ]
      return {
        enunciado: 'Dos buques de propulsión mecánica se aproximan de proa con riesgo de abordaje. ¿Qué deben hacer?',
        opciones: barajar(rng, opciones),
      }
    },
  },
]

export function tarjetaPorId(id) {
  return TARJETAS.find((tarjeta) => tarjeta.id === id) ?? null
}

export function tarjetasRevisadas() {
  return TARJETAS.filter((tarjeta) => tarjeta.revisado === true)
}
