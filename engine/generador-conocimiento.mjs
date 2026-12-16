// Generador de preguntas basado en hechos verificados.
//
// No usa las ocho tarjetas antiguas. Cada pregunta se construye a partir de un
// hecho comprobado, con su fuente y su referencia. Los cálculos se hacen con
// código, no con texto del modelo. Cada hecho puede tener varias plantillas
// con situaciones distintas; no se generan cien variantes cambiando cifras.
import { generadorAleatorio, entero, semillaDe } from './lib/aleatorio.mjs'
import { hechosComprobados } from './conocimiento-verificado.mjs'
import { similitud } from './generador.mjs'

export const VERSION = '3.0.0'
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

// Cuatro opciones distintas. `correcta` es [texto, explicacion]; `incorrectas`
// es una lista de tres pares [texto, explicacion]. Se barajan las opciones.
function cuatro(rng, correcta, incorrectas) {
  const candidatas = [
    opcion(correcta[0], true, correcta[1]),
    ...incorrectas.map(([texto, explicacion]) => opcion(texto, false, explicacion)),
  ]
  const vistas = new Set()
  const opciones = []
  for (const candidata of candidatas) {
    const clave = candidata.texto.trim().toLowerCase()
    if (vistas.has(clave)) continue
    vistas.add(clave)
    opciones.push(candidata)
  }
  if (opciones.length !== 4) throw new Error('No se han producido cuatro opciones distintas.')
  return ordenar(rng, opciones)
}

function ordenar(rng, opciones) {
  const copia = [...opciones]
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = entero(rng, 0, i)
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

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

const CONTEXTOS_NAVEGACION = [
  'Una lancha de recreo',
  'Un velero de crucero',
  'Una embarcación de prácticas',
  'Un barco de pesca deportiva',
]

function contexto(rng) {
  return CONTEXTOS_NAVEGACION[entero(rng, 0, CONTEXTOS_NAVEGACION.length - 1)]
}

const PLANTILLAS = {
  // ---------- RD 2032/2009: unidades y fórmulas derivadas ----------
  'milla-nautica-metros': [
    (rng, hecho) => {
      const millas = entero(rng, 3, 12)
      const metros = millas * MILLA
      return {
        tipo: 'calculo',
        dificultad: 1,
        enunciado: `Navegas ${millas} millas náuticas. ¿Qué distancia has recorrido en metros?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${formatear(metros)} metros`, true, `Correcto: ${millas} × 1852 = ${formatear(metros)} metros.`),
          opcion(`${formatear(millas * 1609)} metros`, false, 'No es correcto: 1609 m es una milla terrestre, no una náutica.'),
          opcion(`${formatear(millas * 1000)} metros`, false, 'No es correcto: eso sería usar 1000 m por milla, que es un kilómetro.'),
          opcion(`${formatear(metros + 100)} metros`, false, 'No es correcto: la equivalencia exacta es 1852 m por milla náutica.'),
        ]),
        hechos: [hecho.id],
      }
    },
    (rng, hecho) => {
      const millas = entero(rng, 4, 15)
      const metros = millas * MILLA
      return {
        tipo: 'calculo',
        dificultad: 1,
        enunciado: `Un tramo de la derrota mide ${millas} millas náuticas. ¿A cuántos metros equivale?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${formatear(metros)} metros`, true, `Correcto: ${millas} millas × 1852 m = ${formatear(metros)} metros.`),
          opcion(`${formatear(metros - MILLA)} metros`, false, 'No es correcto: falta una milla náutica en el producto.'),
          opcion(`${formatear(millas * 1850)} metros`, false, 'No es correcto: usa 1850 m en lugar de 1852 m.'),
          opcion(`${formatear(millas * 1609)} metros`, false, 'No es correcto: ha usado la milla terrestre.'),
        ]),
        hechos: [hecho.id],
      }
    },
  ],

  'nudo-milla-por-hora': [
    (rng, hecho) => {
      const nudos = entero(rng, 4, 12)
      const metrosHora = nudos * MILLA
      return {
        tipo: 'calculo',
        dificultad: 1,
        enunciado: `${contexto(rng)} mantiene ${nudos} nudos. ¿Cuántos metros recorre en una hora?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${formatear(metrosHora)} metros`, true, `Correcto: ${nudos} nudos × 1852 m = ${formatear(metrosHora)} metros en una hora.`),
          opcion(`${formatear(nudos * 1609)} metros`, false, 'No es correcto: usa la milla terrestre en lugar de la náutica.'),
          opcion(`${formatear(nudos * 1000)} metros`, false, 'No es correcto: un nudo no es un kilómetro por hora.'),
          opcion(`${formatear(metrosHora + MILLA)} metros`, false, 'No es correcto: añade una milla de más.'),
        ]),
        hechos: [hecho.id],
      }
    },
  ],

  'conversion-horas-minutos': [
    (rng, hecho) => {
      const horas = entero(rng, 1, 6)
      const minutos = horas * 60
      return {
        tipo: 'calculo',
        dificultad: 1,
        enunciado: `Una travesía dura ${horas} horas. ¿A cuántos minutos equivale?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${minutos} minutos`, true, `Correcto: ${horas} × 60 = ${minutos} minutos.`),
          opcion(`${minutos + 30} minutos`, false, 'No es correcto: añade media hora.'),
          opcion(`${horas * 100} minutos`, false, 'No es correcto: usa 100 minutos por hora.'),
          opcion(`${Math.max(10, minutos - 30)} minutos`, false, 'No es correcto: quita media hora.'),
        ]),
        hechos: [hecho.id],
      }
    },
    (rng, hecho) => {
      const horas = entero(rng, 2, 8)
      const minutos = horas * 60
      return {
        tipo: 'calculo',
        dificultad: 1,
        enunciado: `Una guardia de navegación dura ${horas} horas. ¿Cuántos minutos son?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${minutos} minutos`, true, `Correcto: ${horas} h × 60 min/h = ${minutos} minutos.`),
          opcion(`${minutos - 15} minutos`, false, 'No es correcto: resta un cuarto de hora.'),
          opcion(`${horas * 50} minutos`, false, 'No es correcto: no se usa el factor 50.'),
          opcion(`${minutos + 45} minutos`, false, 'No es correcto: añade tres cuartos de hora.'),
        ]),
        hechos: [hecho.id],
      }
    },
  ],

  'distancia-velocidad-tiempo': [
    (rng, hecho) => {
      const velocidad = entero(rng, 4, 12)
      const horas = entero(rng, 2, 5)
      const distancia = velocidad * horas
      return {
        tipo: 'calculo',
        dificultad: 2,
        enunciado: `${contexto(rng)} navega a ${velocidad} nudos durante ${horas} horas. ¿Qué distancia recorre?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${distancia} millas`, true, `Correcto: ${velocidad} nudos × ${horas} horas = ${distancia} millas náuticas.`),
          opcion(`${distancia + velocidad} millas`, false, 'No es correcto: añade una hora de navegación de más.'),
          opcion(`${distancia + 1} millas`, false, 'No es correcto: el producto exacto no tiene decimales.'),
          opcion(`${Math.max(1, distancia - 1)} millas`, false, 'No es correcto: resta una milla al producto.'),
        ]),
        hechos: [hecho.id],
      }
    },
    (rng, hecho) => {
      const velocidad = entero(rng, 5, 10)
      const horas = entero(rng, 4, 7)
      const distancia = velocidad * horas
      return {
        tipo: 'calculo',
        dificultad: 2,
        enunciado: `Un velero mantiene ${velocidad} nudos de velocidad y navega ${horas} horas sin cambiar de rumbo. ¿Cuántas millas náuticas recorre?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${distancia} millas náuticas`, true, `Correcto: ${velocidad} × ${horas} = ${distancia} millas náuticas.`),
          opcion(`${distancia + 1} millas náuticas`, false, 'No es correcto: el producto exacto es entero.'),
          opcion(`${velocidad * (horas - 1)} millas náuticas`, false, 'No es correcto: falta una hora de navegación.'),
          opcion(`${distancia + horas} millas náuticas`, false, 'No es correcto: añade las horas a la distancia en vez de multiplicar.'),
        ]),
        hechos: [hecho.id],
      }
    },
  ],

  'tiempo-distancia-velocidad': [
    (rng, hecho) => {
      const velocidad = entero(rng, 2, 6) * 2
      const minutos = entero(rng, 1, 4) * 30
      const horas = minutos / 60
      const distancia = velocidad * horas
      return {
        tipo: 'calculo',
        dificultad: 2,
        enunciado: `¿Cuánto tarda una embarcación a ${velocidad} nudos en recorrer ${formatear(distancia)} millas?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${minutos} minutos`, true, `Correcto: ${formatear(distancia)} millas ÷ ${velocidad} nudos = ${formatear(horas)} h = ${minutos} minutos.`),
          opcion(`${minutos + 15} minutos`, false, 'No es correcto: añade un cuarto de hora al resultado.'),
          opcion(`${minutos + 30} minutos`, false, 'No es correcto: añade media hora al resultado.'),
          opcion(`${minutos + 45} minutos`, false, 'No es correcto: añade tres cuartos de hora al resultado.'),
        ]),
        hechos: [hecho.id],
      }
    },
  ],

  'velocidad-media': [
    (rng, hecho) => {
      const velocidad = entero(rng, 4, 12)
      const horas = entero(rng, 2, 5)
      const distancia = velocidad * horas
      return {
        tipo: 'calculo',
        dificultad: 1,
        enunciado: `${contexto(rng)} recorre ${distancia} millas en ${horas} horas. ¿Cuál es su velocidad media?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${velocidad} nudos`, true, `Correcto: ${distancia} millas ÷ ${horas} horas = ${velocidad} nudos.`),
          opcion(`${velocidad + 1} nudos`, false, 'No es correcto: añade un nudo al resultado de la división.'),
          opcion(`${Math.max(1, distancia - horas)} nudos`, false, 'No es correcto: resta horas a millas.'),
          opcion(`${velocidad + horas} nudos`, false, 'No es correcto: suma horas a la velocidad.'),
        ]),
        hechos: [hecho.id],
      }
    },
  ],

  // ---------- RIPA: riesgo alto, siempre cuarentena ----------
  'ripa-vigilancia': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Qué vigilancia debe mantener todo buque en todo momento?',
      opciones: cuatro(rng, [
        'Una vigilancia visual y auditiva eficaz, usando todos los medios disponibles apropiados.',
        'Correcto: la regla 5 exige vigilancia visual y auditiva eficaz y todos los medios disponibles.',
      ], [
        ['Solo vigilancia por radar, si el equipo funciona.', 'No es correcto: el radar es un medio más, no sustituye a la vigilancia visual y auditiva.'],
        ['Solo vigilancia visual durante el día.', 'No es correcto: la regla 5 se aplica en todo momento, de día y de noche.'],
        ['Vigilancia únicamente cuando la visibilidad es reducida.', 'No es correcto: la obligación es permanente.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-velocidad-seguridad': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Qué exige la regla 6 sobre la velocidad de seguridad?',
      opciones: cuatro(rng, [
        'Una velocidad que permita maniobrar a tiempo para evitar el abordaje y pararse a una distancia apropiada.',
        'Correcto: la velocidad de seguridad depende de las circunstancias y condiciones del momento.',
      ], [
        ['Mantener siempre la máxima velocidad permitida en la zona.', 'No es correcto: la velocidad se adapta a las circunstancias, no es un máximo fijo.'],
        ['Navegar a la velocidad mínima que dé gobierno al timón.', 'No es correcto: no basta con gobernar; hay que poder evitar el abordaje y detenerse.'],
        ['Navegar a velocidad constante una vez fijado el rumbo.', 'No es correcto: la regla exige evaluar las circunstancias en cada momento.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-riesgo-abordaje': [
    (rng, hecho) => ({
      tipo: 'aplicacion',
      dificultad: 2,
      enunciado: 'Un buque abriga dudas sobre si existe riesgo de abordaje. ¿Cómo debe actuar?',
      opciones: cuatro(rng, [
        'Considerar que el riesgo existe y actuar en consecuencia.',
        'Correcto: la regla 7 obliga a suponer que el riesgo existe cuando hay dudas.',
      ], [
        ['Mantener rumbo hasta confirmar la derrota del otro buque.', 'No es correcto: ante la duda, la regla 7 obliga a suponer que el riesgo existe.'],
        ['Esperar a que el otro buque maniobre primero.', 'No es correcto: cada buque debe determinar el riesgo por sus propios medios.'],
        ['Suponer que no existe si no hay ecos en el radar.', 'No es correcto: no se pueden hacer suposiciones basadas en información insuficiente.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-maniobra-antelacion': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Cómo debe ser una maniobra para evitar un abordaje?',
      opciones: cuatro(rng, [
        'Clara, con la debida antelación y respetando las buenas prácticas marineras.',
        'Correcto: la regla 8 pide una maniobra clara, temprana y conforme a las buenas prácticas.',
      ], [
        ['Una sucesión de pequeños cambios de rumbo.', 'No es correcto: la regla 8 evita la sucesión de pequeños cambios; deben ser amplios y perceptibles.'],
        ['Siempre un cambio de velocidad, nunca de rumbo.', 'No es correcto: cuando hay espacio, cambiar solo de rumbo puede ser la maniobra más eficaz.'],
        ['Una maniobra rápida y sin aviso al otro buque.', 'No es correcto: debe ser perceptible y, cuando proceda, indicada con señales.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-alcance': [
    (rng, hecho) => ({
      tipo: 'aplicacion',
      dificultad: 2,
      enunciado: 'Un buque se aproxima a otro desde más de 22,5 grados a popa del través y solo le ve la luz de alcance. ¿Qué obligación tiene?',
      opciones: cuatro(rng, [
        'Mantenerse apartado de la derrota del buque alcanzado.',
        'Correcto: la regla 13 considera que lo alcanza y le obliga a mantenerse apartado.',
      ], [
        ['Mantener rumbo y velocidad porque es el buque que sigue a rumbo.', 'No es correcto: en un alcance no hay buque que siga a rumbo; el que alcanza se aparta.'],
        ['Caer a estribor como en una vuelta encontrada.', 'No es correcto: la regla 14 no se aplica al buque que alcanza.'],
        ['Esperar a que el buque alcanzado cambie de rumbo.', 'No es correcto: la obligación corresponde al buque que alcanza.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-vuelta-encontrada': [
    (rng, hecho) => ({
      tipo: 'aplicacion',
      dificultad: 2,
      enunciado: 'Dos buques de propulsión mecánica navegan de proa con riesgo de abordaje. ¿Cómo deben maniobrar?',
      opciones: cuatro(rng, [
        'Cada uno cae a estribor y pasa por la banda de babor del otro.',
        'Correcto: es la maniobra que exige la regla 14 en una vuelta encontrada.',
      ], [
        ['El de mayor eslora mantiene rumbo y el otro se aparta.', 'No es correcto: en vuelta encontrada no hay un buque con preferencia.'],
        ['Ambos caen a babor para abrirse.', 'No es correcto: caer a babor acerca las bandas y aumenta el riesgo.'],
        ['Solo cae a estribor el buque que lleva la velocidad mayor.', 'No es correcto: la regla se aplica a los dos buques de propulsión mecánica.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-cruce': [
    (rng, hecho) => ({
      tipo: 'aplicacion',
      dificultad: 2,
      enunciado: 'Dos buques de propulsión mecánica se cruzan con riesgo de abordaje y uno tiene al otro por su costado de estribor. ¿Qué hace ese buque?',
      opciones: cuatro(rng, [
        'Se mantiene apartado de la derrota del otro y evita cortarle la proa si puede.',
        'Correcto: es la obligación del buque que tiene al otro por su estribor (regla 15).',
      ], [
        ['Mantiene rumbo y velocidad porque es el buque que sigue a rumbo.', 'No es correcto: en el cruce, el que tiene al otro por estribor cede el paso.'],
        ['Aumenta la velocidad para pasar antes de la proa.', 'No es correcto: debe evitar cortar la proa del otro buque.'],
        ['Cae a babor y pasa por la popa del otro buque.', 'No es correcto: la regla pide mantenerse apartado de su derrota y evitar cortarle la proa.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-cede-paso': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Cómo debe maniobrar el buque que está obligado a ceder el paso?',
      opciones: cuatro(rng, [
        'Con anticipación suficiente y de forma decidida para quedar bien franco del otro buque.',
        'Correcto: la regla 16 exige anticipación suficiente y maniobra decidida.',
      ], [
        ['Con pequeñas correcciones hasta ver la reacción del otro buque.', 'No es correcto: la maniobra debe ser decidida y con suficiente antelación.'],
        ['Solo cuando el otro buque lo acuse con señales acústicas.', 'No es correcto: la obligación de ceder el paso no depende de un aviso previo.'],
        ['Cuando estén a menos de una eslora de distancia.', 'No es correcto: debe maniobrar con anticipación suficiente.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-sigue-rumbo': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: 'Cuando uno de los dos buques debe apartarse de la derrota del otro, ¿qué hace el buque que sigue a rumbo?',
      opciones: cuatro(rng, [
        'Mantiene su rumbo y velocidad.',
        'Correcto: la regla 17 obliga al buque que sigue a rumbo a mantener rumbo y velocidad.',
      ], [
        ['Cambia de rumbo para facilitar la maniobra del otro.', 'No es correcto: mantener rumbo y velocidad hace previsible su posición.'],
        ['Aumenta la velocidad para salir antes de la zona de riesgo.', 'No es correcto: la regla general es mantener rumbo y velocidad.'],
        ['Se detiene hasta que el otro buque pase.', 'No es correcto: no es la regla general; puede actuar si es evidente que el otro no maniobra.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-obligaciones-categorias': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿De la derrota de qué buques debe mantenerse apartado un buque de propulsión mecánica en navegación?',
      opciones: cuatro(rng, [
        'De un buque sin gobierno, uno con maniobra restringida, uno dedicado a la pesca y un buque de vela.',
        'Correcto: la regla 18 establece esa jerarquía de obligaciones entre categorías de buques.',
      ], [
        ['Solo de los buques de vela.', 'No es correcto: también debe apartarse de los buques sin gobierno, con maniobra restringida y de pesca.'],
        ['Solo de los buques dedicados a la pesca.', 'No es correcto: la regla 18 incluye más categorías.'],
        ['De ningún buque: siempre tiene preferencia por ser de propulsión mecánica.', 'No es correcto: la propulsión mecánica cede el paso a las categorías indicadas.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-senales-pito': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: 'Un buque de propulsión mecánica en navegación emite dos pitadas cortas. ¿Qué indica?',
      opciones: cuatro(rng, [
        '«Caigo a babor».',
        'Correcto: una pitada corta indica «caigo a estribor»; dos, «caigo a babor»; tres, «estoy dando atrás».',
      ], [
        ['«Caigo a estribor».', 'No es correcto: caer a estribor se indica con una pitada corta.'],
        ['«Estoy dando atrás».', 'No es correcto: dar atrás se indica con tres pitadas cortas.'],
        ['«Voy a virar por avante».', 'No es correcto: no es una señal de maniobra de la regla 34.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-senales-niebla': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: 'En visibilidad reducida, ¿qué señal emite un buque de propulsión mecánica con arrancada?',
      opciones: cuatro(rng, [
        'Una pitada larga a intervalos que no excedan de dos minutos.',
        'Correcto: es la señal de la regla 35 para un buque de propulsión mecánica con arrancada.',
      ], [
        ['Tres pitadas consecutivas cada dos minutos.', 'No es correcto: esa señal corresponde a buques sin gobierno, con maniobra restringida, a vela o de pesca.'],
        ['Dos pitadas largas separadas por dos segundos.', 'No es correcto: esa señal es para un buque de propulsión mecánica parado y sin arrancada.'],
        ['Una pitada corta cada minuto.', 'No es correcto: la señal es una pitada larga a intervalos de dos minutos como máximo.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'ripa-senales-atencion': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: 'Para llamar la atención de otro buque, ¿qué luces deben evitarse?',
      opciones: cuatro(rng, [
        'Las luces intermitentes o giratorias de gran intensidad, como las estroboscópicas.',
        'Correcto: la regla 36 evita luces que puedan confundirse con una ayuda a la navegación.',
      ], [
        ['Una linterna de señales con haz dirigido, sin deslumbrar.', 'No es correcto: esa señal está permitida por la regla 36.'],
        ['Las luces de navegación reglamentarias.', 'No es correcto: las luces de navegación no son señales para llamar la atención.'],
        ['Una luz blanca visible en todas direcciones.', 'No es correcto: la prohibición se refiere a luces de gran intensidad que puedan confundirse.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  // ---------- RD 875/2014: definiciones, títulos y atribuciones ----------
  'navegacion-nocturna': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 1,
      enunciado: 'Según el Real Decreto 875/2014, ¿qué es la navegación nocturna?',
      opciones: cuatro(rng, [
        'Toda navegación que se realiza entre el ocaso y el orto.',
        'Correcto: el artículo 3 define la navegación nocturna entre el ocaso y el orto.',
      ], [
        ['Toda navegación que se realiza entre el orto y el ocaso.', 'No es correcto: eso es la navegación diurna.'],
        ['La navegación realizada únicamente con luz artificial.', 'No es correcto: la definición se basa en el ocaso y el orto.'],
        ['La navegación entre la puesta de luna y su salida.', 'No es correcto: la definición no usa las fases de la luna.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'navegacion-diurna': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 1,
      enunciado: 'Según el Real Decreto 875/2014, ¿qué es la navegación diurna?',
      opciones: cuatro(rng, [
        'Toda navegación que se realiza entre el orto y el ocaso.',
        'Correcto: el artículo 3 define la navegación diurna entre el orto y el ocaso.',
      ], [
        ['Toda navegación que se realiza entre el ocaso y el orto.', 'No es correcto: eso es la navegación nocturna.'],
        ['La navegación con visibilidad superior a cinco millas.', 'No es correcto: la definición se basa en el orto y el ocaso.'],
        ['La navegación con el sol por encima del horizonte.', 'No es correcto: la norma habla del orto y el ocaso, no de la altura del sol.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'eslora-definicion': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Cómo se mide la eslora según el Real Decreto 875/2014?',
      opciones: cuatro(rng, [
        'Paralelamente a la línea de flotación y al eje, entre dos planos verticales en proa y popa.',
        'Correcto: el artículo 3 define la eslora entre dos planos verticales situados en la parte más a proa y en la más a popa.',
      ], [
        ['En línea recta desde la proa hasta la popa por la cubierta.', 'No es correcto: la eslora se mide paralelamente a la línea de flotación y al eje.'],
        ['Desde la intersección del casco con el agua hasta la borda.', 'No es correcto: esa medida es una altura o francobordo, no la eslora.'],
        ['Entre los extremos de la cubierta, incluyendo siempre el timón y el motor.', 'No es correcto: la norma excluye las partes móviles desmontables sin afectar a la estructura.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'embarcacion-recreo-definicion': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Qué es una embarcación de recreo según el Real Decreto 875/2014?',
      opciones: cuatro(rng, [
        'La embarcación de cualquier tipo con casco de eslora entre 2,5 y 24 metros, destinada a fines deportivos o de recreo.',
        'Correcto: el artículo 3 fija la eslora de casco entre 2,5 y 24 metros para las embarcaciones de recreo.',
      ], [
        ['Toda embarcación de eslora superior a 24 metros.', 'No es correcto: por encima de 24 metros es un buque de recreo, no una embarcación de recreo.'],
        ['Solo las embarcaciones a motor o a vela con marcado CE.', 'No es correcto: la definición no exige marcado CE.'],
        ['Cualquier embarcación de eslora inferior a 6 metros.', 'No es correcto: ese límite se asocia a la licencia de navegación, no a la definición general.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'licencia-navegacion': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Qué documento habilita para el gobierno de embarcaciones de recreo y motos náuticas de hasta 6 metros de eslora?',
      opciones: cuatro(rng, [
        'La licencia de navegación.',
        'Correcto: la licencia de navegación habilita para embarcaciones y motos náuticas de hasta 6 metros de eslora.',
      ], [
        ['El título de Patrón para Navegación Básica.', 'No es correcto: el PNB permite hasta 8 metros de eslora y 5 millas de un abrigo.'],
        ['El título de Patrón de Embarcaciones de Recreo.', 'No es correcto: el PER permite hasta 15 metros de eslora y 12 millas.'],
        ['El título de Patrón de Yate.', 'No es correcto: el PY permite hasta 24 metros y 150 millas.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'titulos-dependencia': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Qué título de recreo se puede obtener de forma directa, sin estar en posesión de otro título?',
      opciones: cuatro(rng, [
        'Patrón de embarcaciones de recreo (PER).',
        'Correcto: la licencia, el PNB y el PER se obtienen de forma directa.',
      ], [
        ['Patrón de Yate.', 'No es correcto: para el Patrón de Yate hace falta el título inmediatamente inferior.'],
        ['Capitán de Yate.', 'No es correcto: para el Capitán de Yate hace falta el título inmediatamente inferior.'],
        ['Solo el Patrón de Yate y el Capitán de Yate.', 'No es correcto: esos son precisamente los que exigen el título inferior.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'titulos-edad': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 1,
      enunciado: '¿Qué edad mínima general se exige para obtener los títulos de recreo y la licencia de navegación?',
      opciones: cuatro(rng, [
        '18 años cumplidos en el momento de realizar las pruebas.',
        'Correcto: la regla general son 18 años cumplidos.',
      ], [
        ['16 años cumplidos en todos los casos.', 'No es correcto: con 16 años solo se puede obtener la licencia y el PNB con consentimiento de padres o tutores.'],
        ['21 años cumplidos en todos los casos.', 'No es correcto: la edad general son 18 años.'],
        ['No se exige edad mínima para la licencia de navegación.', 'No es correcto: la licencia exige 18 años o 16 con consentimiento.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'atribuciones-cy': [
    (rng, hecho) => ({
      tipo: 'aplicacion',
      dificultad: 2,
      enunciado: '¿Qué título faculta para gobernar una embarcación de recreo a motor de 24 metros sin límites geográficos?',
      opciones: cuatro(rng, [
        'Capitán de Yate.',
        'Correcto: el Capitán de Yate faculta para embarcaciones a motor de hasta 24 metros sin límites geográficos.',
      ], [
        ['Patrón de Yate.', 'No es correcto: el Patrón de Yate limita la navegación a 150 millas de la costa.'],
        ['Patrón de Embarcaciones de Recreo.', 'No es correcto: el PER llega a 15 metros y 12 millas.'],
        ['Patrón para Navegación Básica.', 'No es correcto: el PNB llega a 8 metros y 5 millas de un abrigo.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'atribuciones-py': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Hasta qué distancia de la costa faculta para navegar el título de Patrón de Yate?',
      opciones: cuatro(rng, [
        '150 millas náuticas.',
        'Correcto: el Patrón de Yate faculta para navegar hasta 150 millas de la costa.',
      ], [
        ['12 millas náuticas.', 'No es correcto: 12 millas es el límite básico del PER.'],
        ['25 millas náuticas.', 'No es correcto: 25 millas es la zona 3 de navegación, no el límite del PY.'],
        ['60 millas náuticas.', 'No es correcto: 60 millas es la zona 2 de navegación.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'atribuciones-per': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Hasta qué eslora de embarcación a motor faculta el título de Patrón de Embarcaciones de Recreo en sus atribuciones básicas?',
      opciones: cuatro(rng, [
        '15 metros.',
        'Correcto: el PER faculta para embarcaciones a motor de hasta 15 metros y 12 millas de la costa.',
      ], [
        ['8 metros.', 'No es correcto: 8 metros es el límite del PNB.'],
        ['24 metros.', 'No es correcto: 24 metros corresponde al Patrón de Yate y al Capitán de Yate.'],
        ['6 metros.', 'No es correcto: 6 metros es el límite de la licencia de navegación.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'atribuciones-pnb': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Qué límites fija el título de Patrón para Navegación Básica en sus atribuciones básicas?',
      opciones: cuatro(rng, [
        'Embarcaciones a motor de hasta 8 metros y no alejarse más de 5 millas de un puerto, marina o lugar de abrigo.',
        'Correcto: el PNB permite hasta 8 metros y 5 millas en cualquier dirección de un abrigo.',
      ], [
        ['Hasta 6 metros y navegación diurna sin límite de distancia.', 'No es correcto: esos límites no coinciden con el PNB.'],
        ['Hasta 15 metros y 12 millas de la costa.', 'No es correcto: eso corresponde al PER.'],
        ['Hasta 8 metros y 12 millas de la costa.', 'No es correcto: el límite del PNB son 5 millas de un abrigo.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'examen-pnb': [
    (rng, hecho) => ({
      tipo: 'calculo',
      dificultad: 2,
      enunciado: '¿Cuántas respuestas correctas se exigen como mínimo para aprobar el examen teórico del Patrón para Navegación Básica?',
      opciones: opcionesUnicas(rng, [
        opcion('17 respuestas correctas', true, 'Correcto: el examen del PNB tiene 27 preguntas y exige un mínimo de 17 correctas.'),
        opcion('14 respuestas correctas', false, 'No es correcto: 14 no llega al mínimo de 17 correctas.'),
        opcion('20 respuestas correctas', false, 'No es correcto: el mínimo es 17, no 20.'),
        opcion('27 respuestas correctas', false, 'No es correcto: 27 es el total de preguntas; el mínimo es 17.'),
      ]),
      hechos: [hecho.id],
    }),
  ],

  'radio-vhf-salvamento': [
    (rng, hecho) => ({
      tipo: 'calculo',
      dificultad: 1,
      enunciado: '¿Qué canal de VHF se utiliza para contactar con Salvamento Marítimo en caso de emergencia?',
      opciones: opcionesUnicas(rng, [
        opcion('Canal 16', true, 'Correcto: el canal 16 es el canal de socorro y llamada; también se usan el 112 y el 900 202 202.'),
        opcion('Canal 9', false, 'No es correcto: el canal 16 es el de socorro y llamada.'),
        opcion('Canal 72', false, 'No es correcto: el canal 72 es de comunicaciones entre embarcaciones, no de socorro.'),
        opcion('Canal 68', false, 'No es correcto: el canal 16 es el canal de emergencia.'),
      ]),
      hechos: [hecho.id],
    }),
  ],

  // ---------- RD 339/2021: seguridad, fondeo y material náutico ----------
  'zonas-navegacion': [
    (rng, hecho) => ({
      tipo: 'calculo',
      dificultad: 2,
      enunciado: '¿Hasta cuántas millas de la costa permite navegar la zona 3 de navegación?',
      opciones: opcionesUnicas(rng, [
        opcion('25 millas náuticas', true, 'Correcto: la zona 3 llega hasta 25 millas de la costa.'),
        opcion('12 millas náuticas', false, 'No es correcto: 12 millas corresponde a la zona 4.'),
        opcion('60 millas náuticas', false, 'No es correcto: 60 millas corresponde a la zona 2.'),
        opcion('5 millas náuticas', false, 'No es correcto: 5 millas corresponde a la zona 5 desde un abrigo o playa accesible.'),
      ]),
      hechos: [hecho.id],
    }),
    (rng, hecho) => ({
      tipo: 'calculo',
      dificultad: 2,
      enunciado: 'En la zona 5 de navegación, ¿a cuántas millas como máximo puede alejarse la embarcación de un abrigo o playa accesible?',
      opciones: opcionesUnicas(rng, [
        opcion('5 millas', true, 'Correcto: la zona 5 no se aleja más de 5 millas de un abrigo o playa accesible.'),
        opcion('2 millas', false, 'No es correcto: 2 millas corresponde a la zona 6.'),
        opcion('12 millas', false, 'No es correcto: 12 millas corresponde a la zona 4.'),
        opcion('25 millas', false, 'No es correcto: 25 millas corresponde a la zona 3.'),
      ]),
      hechos: [hecho.id],
    }),
  ],

  'seguridad-chaleco': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 1,
      enunciado: '¿Cuántos chalecos salvavidas debe llevar como mínimo una embarcación de recreo?',
      opciones: cuatro(rng, [
        'Uno por persona a bordo.',
        'Correcto: el artículo 7 exige como mínimo un chaleco salvavidas por persona a bordo.',
      ], [
        ['Solo dos, independientemente de la tripulación.', 'No es correcto: hace falta uno por persona a bordo.'],
        ['Uno por cada dos personas a bordo.', 'No es correcto: la norma pide uno por persona a bordo.'],
        ['Los que decida el patrón según el tiempo previsto.', 'No es correcto: el mínimo es un chaleco por persona a bordo.'],
      ]),
      hechos: [hecho.id],
    }),
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿En qué caso se puede prescindir de la luz del chaleco salvavidas?',
      opciones: cuatro(rng, [
        'En zonas 4, 5, 6 o 7, en navegaciones exclusivamente diurnas.',
        'Correcto: la norma permite prescindir de la luz en esas zonas y solo de día.',
      ], [
        ['En cualquier navegación diurna, sea cual sea la zona.', 'No es correcto: la excepción se limita a las zonas 4, 5, 6 o 7.'],
        ['Cuando se navega cerca de la costa en cualquier zona.', 'No es correcto: la excepción depende de la zona y de que sea de día.'],
        ['Nunca se puede prescindir de la luz del chaleco.', 'No es correcto: la norma prevé esa excepción para zonas 4 a 7 de día.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'seguridad-aro': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 1,
      enunciado: '¿Qué aro salvavidas deben llevar las embarcaciones de recreo que navegan en zonas 1, 2, 3 o 4?',
      opciones: cuatro(rng, [
        'Un aro salvavidas con luz y rabiza.',
        'Correcto: en zonas 1 a 4 se exige un aro con luz y rabiza; en zona 1, además, uno extra.',
      ], [
        ['Un aro salvavidas sin luz ni rabiza.', 'No es correcto: en zonas 1 a 4 el aro debe llevar luz y rabiza.'],
        ['Solo un aro salvavidas si navegan de noche.', 'No es correcto: la obligación no depende de navegar de noche.'],
        ['Dos aros salvavidas en todas las zonas.', 'No es correcto: el aro adicional solo se exige en zona 1.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'seguridad-bengalas': [
    (rng, hecho) => {
      const tabla = { 1: 6, 2: 6, 3: 6, 4: 3, 5: 3, 6: 3 }
      const zonas = [1, 2, 3, 4, 5, 6]
      const zona = zonas[entero(rng, 0, zonas.length - 1)]
      const cantidad = tabla[zona]
      return {
        tipo: 'calculo',
        dificultad: 2,
        enunciado: `Una embarcación de recreo navega en la zona ${zona}. ¿Cuántas bengalas de mano debe llevar?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${cantidad} bengalas de mano`, true, `Correcto: en la zona ${zona} la tabla exige ${cantidad} bengalas de mano.`),
          opcion(`${cantidad + 2} bengalas de mano`, false, 'No es correcto: añade bengalas de más a la tabla.'),
          opcion(`${cantidad + 1} bengalas de mano`, false, 'No es correcto: la tabla fija una cantidad exacta.'),
          opcion(`${Math.max(1, cantidad - 1)} bengalas de mano`, false, 'No es correcto: quita una bengala a la tabla.'),
        ]),
        hechos: [hecho.id],
      }
    },
  ],

  'seguridad-extintores': [
    (rng, hecho) => {
      const esloras = [11, 13, 17, 19, 21, 24]
      const eslora = esloras[entero(rng, 0, esloras.length - 1)]
      const cantidad = eslora < 15 ? 1 : eslora < 20 ? 2 : 3
      return {
        tipo: 'calculo',
        dificultad: 2,
        enunciado: `Una embarcación de recreo de ${eslora} metros de eslora, con espacio habitable cerrado, no lleva indicación del fabricante sobre extintores. ¿Cuántos extintores portátiles de tipo 34 B debe llevar como mínimo?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${cantidad} extintor${cantidad === 1 ? '' : 'es'} portátiles`, true, `Correcto: para ${eslora} m de eslora la tabla exige ${cantidad} extintor${cantidad === 1 ? '' : 'es'} de tipo 34 B.`),
          opcion(`${cantidad + 2} extintor${cantidad + 2 === 1 ? '' : 'es'} portátiles`, false, 'No es correcto: añade dos extintores de más a la tabla.'),
          opcion(`${cantidad + 3} extintor${cantidad + 3 === 1 ? '' : 'es'} portátiles`, false, 'No es correcto: añade tres extintores de más a la tabla.'),
          opcion(`${cantidad + 1} extintor${cantidad + 1 === 1 ? '' : 'es'} portátiles`, false, 'No es correcto: añade un extintor de más a la tabla.'),
        ]),
        hechos: [hecho.id],
      }
    },
  ],

  'fondeo-longitud-linea': [
    (rng, hecho) => {
      const eslora = entero(rng, 6, 18)
      const minimo = eslora * 5
      return {
        tipo: 'calculo',
        dificultad: 2,
        enunciado: `Una embarcación de recreo de ${eslora} metros de eslora va a fondear. ¿Cuál es la longitud mínima de la línea de fondeo?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${minimo} metros`, true, `Correcto: la línea de fondeo no puede ser inferior a cinco veces la eslora (${eslora} × 5 = ${minimo} m).`),
          opcion(`${eslora * 4} metros`, false, 'No es correcto: son cuatro veces la eslora; la norma exige cinco.'),
          opcion(`${eslora * 6} metros`, false, 'No es correcto: seis veces la eslora supera el mínimo exigido.'),
          opcion(`${eslora * 3} metros`, false, 'No es correcto: tres veces la eslora no llega al mínimo.'),
        ]),
        hechos: [hecho.id],
      }
    },
  ],

  'fondeo-cadena': [
    (rng, hecho) => {
      const eslora = entero(rng, 7, 18)
      return {
        tipo: 'calculo',
        dificultad: 2,
        enunciado: `Una embarcación de recreo de ${eslora} metros de eslora dispone de cadena en la línea de fondeo. ¿Cuál es la longitud mínima del tramo de cadena?`,
        opciones: opcionesUnicas(rng, [
          opcion(`${eslora} metros`, true, `Correcto: el tramo de cadena debe medir como mínimo la eslora (${eslora} m).`),
          opcion(`${eslora * 2} metros`, false, 'No es correcto: la norma exige como mínimo la eslora, no el doble.'),
          opcion(`${eslora + 5} metros`, false, 'No es correcto: la norma no añade cinco metros a la eslora.'),
          opcion(`${Math.max(1, eslora - 1)} metros`, false, 'No es correcto: un metro menos no llega al mínimo.'),
        ]),
        hechos: [hecho.id],
      }
    },
  ],

  'material-estachas': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 1,
      enunciado: '¿Qué material diverso exige llevar a bordo el Real Decreto 339/2021 en relación con las estachas de amarre?',
      opciones: cuatro(rng, [
        'Un mínimo de dos estachas de amarre adecuadas a la eslora de la embarcación.',
        'Correcto: el artículo 13 exige al menos dos estachas de longitud y resistencia adecuadas.',
      ], [
        ['Una sola estacha de amarre, sea cual sea la eslora.', 'No es correcto: la norma exige un mínimo de dos.'],
        ['Dos estachas solo si la embarcación supera los 15 metros.', 'No es correcto: la norma no limita la exigencia a esa eslora.'],
        ['Tres estachas de amarre de cualquier longitud.', 'No es correcto: el mínimo es dos y deben ser adecuadas a la eslora.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'material-cartas': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Qué cartas náuticas deben llevarse a bordo según el Real Decreto 339/2021?',
      opciones: cuatro(rng, [
        'Las cartas actualizadas que cubran los mares por los que se navegue y los portulanos de los puertos que se utilicen.',
        'Correcto: el artículo 12 exige cartas actualizadas de la zona y los portulanos de los puertos utilizados.',
      ], [
        ['Solo una carta general de la costa española.', 'No es correcto: deben cubrir los mares por los que se navegue y los puertos que se utilicen.'],
        ['Cartas de cualquier edición, siempre que cubran la zona.', 'No es correcto: la norma exige que estén actualizadas.'],
        ['Solo las cartas electrónicas del plotter.', 'No es correcto: la norma se refiere a cartas náuticas actualizadas y portulanos.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'material-publicaciones': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Qué publicaciones náuticas son obligatorias según el Real Decreto 339/2021?',
      opciones: cuatro(rng, [
        'El Derrotero, el Libro de faros y señales de niebla actualizados de la zona, y el Anuario de Mareas del año en curso (salvo en el Mediterráneo).',
        'Correcto: el artículo 12 detalla esas publicaciones obligatorias y la excepción del Anuario de Mareas en el Mediterráneo.',
      ], [
        ['Solo el Anuario de Mareas del año en curso.', 'No es correcto: también son obligatorios el Derrotero y el Libro de faros y señales de niebla.'],
        ['Cualquier guía náutica comercial actualizada.', 'No es correcto: la norma nombra publicaciones oficiales concretas.'],
        ['El Derrotero únicamente, sin el Libro de faros.', 'No es correcto: el Libro de faros y señales de niebla también es obligatorio.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  // ---------- RD 1835/1983: balizamiento (Región A) ----------
  'balizamiento-lateral-babor': [
    (rng, hecho) => ({
      tipo: 'aplicacion',
      dificultad: 2,
      enunciado: 'Entrando en un canal según el sentido convencional de balizamiento de la Región A, ¿de qué color es la marca lateral de babor?',
      opciones: cuatro(rng, [
        'Roja.',
        'Correcto: en la Región A la marca de babor es roja (cilíndrica, de castillete o de espeque).',
      ], [
        ['Verde.', 'No es correcto: el verde corresponde a la marca de estribor en la Región A.'],
        ['Negra con bandas rojas.', 'No es correcto: eso corresponde a la marca de peligro aislado.'],
        ['Amarilla.', 'No es correcto: el amarillo no identifica la marca lateral de babor.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'balizamiento-lateral-estribor': [
    (rng, hecho) => ({
      tipo: 'aplicacion',
      dificultad: 2,
      enunciado: 'Entrando en un canal según el sentido convencional de balizamiento de la Región A, ¿cómo es la marca lateral de estribor?',
      opciones: cuatro(rng, [
        'Verde, con forma cónica, de castillete o de espeque.',
        'Correcto: en la Región A la marca de estribor es verde y de forma cónica, de castillete o de espeque.',
      ], [
        ['Roja, con forma cilíndrica.', 'No es correcto: la marca roja y cilíndrica corresponde a babor en la Región A.'],
        ['Negra y amarilla, con dos conos.', 'No es correcto: eso corresponde a las marcas cardinales.'],
        ['Blanca con una banda roja.', 'No es correcto: no es la marca lateral de estribor de la Región A.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'balizamiento-peligro-aislado': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Qué indica una marca de peligro aislado?',
      opciones: cuatro(rng, [
        'Un peligro aislado de dimensiones limitadas, enteramente rodeado de aguas navegables.',
        'Correcto: la marca de peligro aislado señala un peligro rodeado de aguas navegables.',
      ], [
        ['Aguas más profundas en el cuadrante que da nombre a la marca.', 'No es correcto: eso corresponde a una marca cardinal.'],
        ['El centro de un canal o la proximidad de una zona de aguas navegables.', 'No es correcto: eso corresponde a una marca de aguas navegables.'],
        ['Una zona especial citada en las publicaciones náuticas.', 'No es correcto: eso corresponde a una marca especial.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'balizamiento-cardinales': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: '¿Para qué se utilizan las marcas cardinales?',
      opciones: cuatro(rng, [
        'Asociadas al compás del buque, para indicar dónde están las aguas navegables.',
        'Correcto: las marcas cardinales se asocian al compás e indican el cuadrante con las aguas navegables.',
      ], [
        ['Para indicar los lados de babor y estribor de un canal.', 'No es correcto: eso lo hacen las marcas laterales.'],
        ['Para señalar un peligro aislado rodeado de aguas navegables.', 'No es correcto: eso corresponde a la marca de peligro aislado.'],
        ['Para indicar zonas especiales de las publicaciones náuticas.', 'No es correcto: eso corresponde a las marcas especiales.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'balizamiento-aguas-navegables': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 1,
      enunciado: '¿Qué indica una marca de aguas navegables?',
      opciones: cuatro(rng, [
        'Que las aguas son navegables a su alrededor, por ejemplo, una marca de centro de canal.',
        'Correcto: la marca de aguas navegables señala aguas navegables a su alrededor.',
      ], [
        ['Un peligro aislado de dimensiones limitadas.', 'No es correcto: eso corresponde a la marca de peligro aislado.'],
        ['El lado de babor de un canal.', 'No es correcto: eso corresponde a una marca lateral.'],
        ['Una zona especial citada en las publicaciones náuticas.', 'No es correcto: eso corresponde a una marca especial.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'balizamiento-especiales': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 1,
      enunciado: '¿Cuál es el objetivo principal de una marca especial?',
      opciones: cuatro(rng, [
        'Indicar zonas o configuraciones a las que se hace referencia en las publicaciones náuticas.',
        'Correcto: la marca especial no ayuda directamente a la navegación; señala zonas o configuraciones citadas en las publicaciones.',
      ], [
        ['Indicar los lados de babor y estribor de un canal.', 'No es correcto: eso corresponde a las marcas laterales.'],
        ['Señalar un peligro aislado rodeado de aguas navegables.', 'No es correcto: eso corresponde a la marca de peligro aislado.'],
        ['Indicar el cuadrante con aguas más profundas.', 'No es correcto: eso corresponde a una marca cardinal.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  // ---------- AEMET: meteorología marítima ----------
  'aemet-avisos-maritimos': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 2,
      enunciado: 'Según AEMET, ¿cuándo se dan los avisos en alta mar?',
      opciones: cuatro(rng, [
        'Cuando se espera que, en las 48 horas siguientes, los vientos alcancen o superen la fuerza 8 de la escala Beaufort en el Atlántico y la fuerza 7 en el Mediterráneo.',
        'Correcto: AEMET fija esos umbrales de viento y plazos para los avisos en alta mar.',
      ], [
        ['Cuando sopla cualquier viento de fuerza 5 o superior en las 24 horas siguientes.', 'No es correcto: los umbrales son fuerza 8 en el Atlántico y fuerza 7 en el Mediterráneo.'],
        ['Cuando se espera viento de fuerza 8 en el Mediterráneo en las 12 horas siguientes.', 'No es correcto: en el Mediterráneo el umbral es fuerza 7 y el plazo de 48 horas.'],
        ['Solo cuando ya hay temporal declarado en la zona.', 'No es correcto: los avisos se dan cuando se espera que se alcancen esos umbrales.'],
      ]),
      hechos: [hecho.id],
    }),
  ],

  'aemet-prediccion-maritima': [
    (rng, hecho) => ({
      tipo: 'conceptual',
      dificultad: 1,
      enunciado: '¿Qué alcance temporal tienen los avisos, la predicción en texto y los mapas de AEMET en la predicción marítima?',
      opciones: cuatro(rng, [
        'Los avisos 48 horas, la predicción en texto 24 horas y los mapas hasta 5 días.',
        'Correcto: AEMET indica esos tres alcances en su página de interpretación de la predicción marítima.',
      ], [
        ['Los avisos 24 horas, la predicción en texto 48 horas y los mapas hasta 3 días.', 'No es correcto: los plazos están invertidos y los mapas llegan a 5 días.'],
        ['Todos los productos tienen un alcance de 24 horas.', 'No es correcto: los mapas llegan hasta 5 días.'],
        ['Los avisos 12 horas, la predicción 24 horas y los mapas 48 horas.', 'No es correcto: los avisos son de 48 horas y los mapas de hasta 5 días.'],
      ]),
      hechos: [hecho.id],
    }),
  ],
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
  maxPorHecho = 2,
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

  // Baraja los hechos de forma reproducible para que no siempre se generen
  // las mismas preguntas y para no priorizar siempre la misma unidad.
  const rngOrden = generadorAleatorio(semillaDe(`${semilla}|orden|3`))
  const ordenados = [...comprobados]
  for (let i = ordenados.length - 1; i > 0; i -= 1) {
    const j = entero(rngOrden, 0, i)
    ;[ordenados[i], ordenados[j]] = [ordenados[j], ordenados[i]]
  }

  for (const hecho of ordenados) {
    const plantillas = PLANTILLAS[hecho.id]
    if (!plantillas || plantillas.length === 0) {
      descartadas.push({ hechoId: hecho.id, motivo: 'Sin plantilla de generación' })
      continue
    }
    const veces = Math.min(maxPorHecho, plantillas.length)
    for (let indice = 0; indice < veces; indice += 1) {
      if (generadas.length >= maximo) break
      const semillaHecho = semillaDe(`${semilla}|${hecho.id}|${indice}|3`)
      let generado
      try {
        generado = plantillas[indice](generadorAleatorio(semillaHecho), hecho)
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
      const id = `gen3-${hecho.id}-${indice}-${semillaHecho.toString(36)}`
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
        origenConocimiento: hecho.origen,
        estadoVigencia: hecho.estadoVigencia,
        fechaComprobacion: hecho.fechaConsulta,
        fechaRevision: hecho.fechaRevision,
        fechaVerificacion: hecho.fechaRevision,
        fechaGeneracion: ahora,
        semilla: semillaHecho,
        versionGenerador: VERSION,
        procedencia: 'conocimiento-verificado',
        origenGeneracion: 'determinista',
        tipoGeneracion: 'plantilla',
        modeloIA: null,
        proveedorIA: null,
        estado: 'pendiente',
      })
      delLote.push(generado)
    }
  }

  return { generadas, descartadas }
}

export { numeros }
