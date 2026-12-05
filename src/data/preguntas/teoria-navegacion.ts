import type { Pregunta } from './tipos'

export const preguntasTeoriaNavegacion: Pregunta[] = [
  {
    id: 'tn10-1',
    enunciado: 'El desvío de la aguja para cada rumbo se obtiene de:',
    opciones: [
      'La declinación magnética de la carta',
      'La tablilla de desvíos del barco',
      'El rumbo verdadero menos el rumbo de aguja',
      'La sonda de la carta',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La declinación es el ángulo entre el norte verdadero y el magnético, y va en la carta.',
      'Correcto. El desvío depende del barco y de su rumbo, y se obtiene de la tablilla de desvíos.',
      'Incorrecto. Esa resta da la corrección total, no el desvío.',
      'Incorrecto. La sonda no tiene relación con la aguja.',
    ],
    explicacion:
      'Corrección total = declinación + desvío. La declinación viene de la carta; el desvío, de la tablilla del barco.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT10',
  },
  {
    id: 'tn10-2',
    enunciado: 'En una carta náutica aparece «FW» junto a una señal luminosa. ¿Qué significa?',
    opciones: [
      'Destello blanco',
      'Destello aislado blanco',
      'Luz blanca fija',
      'No existe esa abreviatura',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. El destello se abrevia Fl.',
      'Incorrecto. El destello aislado se abrevia Fl(1) o LFl.',
      'Correcto. F viene de fixed y W de white: luz blanca fija.',
      'Incorrecto. Es una abreviatura habitual en las cartas.',
    ],
    explicacion:
      'Las cartas usan abreviaturas internacionales: Fl destellos, Oc ocultaciones, Iso isofase, Q centelleos, LFl destello largo.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT10',
  },
  {
    id: 'tn10-3',
    enunciado: 'La unidad de velocidad equivalente a una milla náutica por hora se llama:',
    opciones: ['Coeficiente de corredera', 'Milla verdadera', 'Nudo', 'Sonda'],
    correcta: 2,
    explicaciones: [
      'Incorrecto. El coeficiente de corredera ajusta el instrumento, no es una unidad.',
      'Incorrecto. La milla es una distancia, no una velocidad.',
      'Correcto. Un nudo es una milla náutica por hora, es decir, 1.852 metros por hora.',
      'Incorrecto. La sonda mide profundidad.',
    ],
    explicacion:
      'La milla náutica equivale a un minuto de latitud: 1.852 metros. Es la unidad natural en la navegación.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT10',
  },
  {
    id: 'tn10-4',
    enunciado: 'La sonda sirve para conocer:',
    opciones: ['La profundidad', 'El francobordo', 'El calado', 'La velocidad'],
    correcta: 0,
    explicaciones: [
      'Correcto. La sonda mide la profundidad del agua bajo el barco.',
      'Incorrecto. El francobordo es una medida del casco.',
      'Incorrecto. El calado es una característica del barco, no lo que mide la sonda.',
      'Incorrecto. La velocidad la mide la corredera.',
    ],
    explicacion:
      'Ojo: la sonda da profundidad bajo el transductor, no necesariamente bajo la quilla. Hay que saber cómo está instalada.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT10',
  },
  {
    id: 'tn10-5',
    enunciado: 'La marcación es igual a:',
    opciones: [
      'La demora más el rumbo',
      'La demora menos el rumbo',
      'El rumbo menos la demora',
      'La corrección total menos la demora',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Sumar no da la marcación.',
      'Correcto. Marcación = demora − rumbo, medidos desde el norte.',
      'Incorrecto. El orden de la resta importa.',
      'Incorrecto. La corrección total no entra en esa resta.',
    ],
    explicacion:
      'La marcación se mide desde la proa del barco, de 0 a 360 por la derecha o de 0 a 180 por cada banda. La demora se mide desde el norte.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT10',
  },
  {
    id: 'tn10-6',
    enunciado: 'La corrección total es:',
    opciones: [
      'La declinación menos el desvío',
      'La declinación más el desvío',
      'El rumbo verdadero menos el rumbo magnético',
      'La demora menos la marcación',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Se suman algebraicamente, cada una con su signo.',
      'Correcto. Ct = declinación + desvío, con sus signos.',
      'Incorrecto. Esa resta no define la corrección total.',
      'Incorrecto. Esa resta da la marcación, no la corrección total.',
    ],
    explicacion:
      'Para pasar de rumbo de aguja a verdadero: Rv = Ra + Ct. Para el contrario: Ra = Rv − Ct.',
    fuente: 'RD 875/2014, UT10',
  },
  {
    id: 'tn10-7',
    enunciado: 'La declinación magnética es:',
    opciones: [
      'El ángulo entre el norte verdadero y el norte magnético',
      'El error propio de la aguja del barco',
      'La diferencia entre dos rumbos',
      'La variación de la presión',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Es el ángulo entre el norte geográfico y el norte magnético, y cambia con el lugar y con los años.',
      'Incorrecto. El error propio de la aguja es el desvío.',
      'Incorrecto. La diferencia entre dos rumbos no es la declinación.',
      'Incorrecto. La presión es meteorología.',
    ],
    explicacion:
      'La carta indica la declinación y su variación anual. Hay que actualizarla al año en que se navega.',
    fuente: 'RD 875/2014, UT10',
  },
  {
    id: 'tn10-8',
    enunciado: 'Un minuto de latitud equivale a:',
    opciones: ['Una milla náutica', 'Un kilómetro', 'Diez millas', 'Un grado'],
    correcta: 0,
    explicaciones: [
      'Correcto. Un minuto de latitud son 1.852 metros, una milla náutica.',
      'Incorrecto. Un kilómetro son 1.000 metros.',
      'Incorrecto. Diez millas son diez minutos de latitud.',
      'Incorrecto. Un grado son 60 minutos.',
    ],
    explicacion:
      'Por eso las distancias se miden en la escala de latitudes del borde de la carta, no en la de longitudes.',
    fuente: 'RD 875/2014, UT10',
  },
  {
    id: 'tn10-9',
    enunciado: 'Los paralelos son:',
    opciones: [
      'Círculos máximos que pasan por los polos',
      'Círculos paralelos al Ecuador, menores que él',
      'Líneas que unen los polos',
      'Meridianos',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Los círculos máximos que pasan por los polos son los meridianos, no los paralelos.',
      'Correcto. Los paralelos son círculos paralelos al Ecuador y menores que él; solo el Ecuador es un círculo máximo.',
      'Incorrecto. Las líneas que unen los polos son los meridianos.',
      'Incorrecto. Los meridianos no son paralelos: se unen en los polos.',
    ],
    explicacion:
      'El Ecuador es el paralelo 0 y el único círculo máximo entre los paralelos. La latitud se mide desde él.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT10',
  },
  {
    id: 'tn10-10',
    enunciado: 'La corredera mide:',
    opciones: [
      'La profundidad',
      'La velocidad del barco y la distancia recorrida',
      'La dirección del viento',
      'La presión atmosférica',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La profundidad la mide la sonda.',
      'Correcto. La corredera da la velocidad y, acumulada, la distancia navegada.',
      'Incorrecto. La dirección del viento la da la veleta.',
      'Incorrecto. La presión se mide con el barómetro.',
    ],
    explicacion:
      'La corredera mide la velocidad respecto al agua, no respecto al fondo. Con corriente, la velocidad real sobre el fondo es otra.',
    fuente: 'RD 875/2014, UT10',
  },
]
