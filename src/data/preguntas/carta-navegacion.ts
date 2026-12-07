import type { Pregunta } from './tipos'

export const preguntasCartaNavegacion: Pregunta[] = [
  {
    id: 'c11-1',
    enunciado: 'En una carta náutica española, las sondas se expresan normalmente en:',
    opciones: ['Metros', 'Pies', 'Brazas', 'Millas'],
    correcta: 0,
    explicaciones: [
      'Correcto. Las cartas españolas dan las sondas en metros.',
      'Incorrecto. Los pies se usan en otras cartas, pero no es la norma en España.',
      'Incorrecto. La braza es una unidad antigua, de 6 pies.',
      'Incorrecto. La milla es una distancia, no una profundidad.',
    ],
    explicacion:
      'Comprueba siempre la unidad y el cero de referencia: la sonda de la carta se mide desde el cero de la carta, que suele ser la bajamar más baja.',
    fuente: 'RD 875/2014, UT11',
  },
  {
    id: 'c11-2',
    enunciado: 'Entre una carta a escala 1:50.000 y otra a 1:150.000, ¿cuál tiene más detalle?',
    opciones: [
      'La de 1:50.000',
      'La de 1:150.000',
      'Las dos igual',
      'Depende del color',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. A menor número de escala, más detalle: 1:50.000 es una carta de más detalle que 1:150.000.',
      'Incorrecto. 1:150.000 cubre más zona con menos detalle.',
      'Incorrecto. La escala cambia el nivel de detalle.',
      'Incorrecto. El color no influye.',
    ],
    explicacion:
      'Para navegar cerca de la costa y de los bajos se usa la carta de mayor escala (más detallada).',
    fuente: 'RD 875/2014, UT11',
  },
  {
    id: 'c11-3',
    enunciado: 'La abreviatura «Fl(3) 10s» en una luz de la carta significa:',
    opciones: [
      'Tres destellos en un periodo de 10 segundos',
      'Luz fija durante 10 segundos',
      'Tres ocultaciones cada 10 segundos',
      'Un destello cada 3 segundos',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Fl son destellos; el (3) indica cuántos y 10s el periodo completo.',
      'Incorrecto. La luz fija se abrevia F.',
      'Incorrecto. Las ocultaciones se abrevian Oc.',
      'Incorrecto. La lectura correcta es 3 destellos cada 10 segundos.',
    ],
    explicacion:
      'Aprender a leer los ritmos de las luces es imprescindible para identificar un faro o una boya de noche.',
    fuente: 'RD 875/2014, UT11',
  },
  {
    id: 'c11-4',
    enunciado: 'Una enfilación permite:',
    opciones: [
      'Conocer la profundidad',
      'Situarse con seguridad siguiendo dos marcas alineadas',
      'Medir la velocidad del viento',
      'Calcular la marea',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La profundidad la da la sonda.',
      'Correcto. Dos marcas alineadas forman una línea de posición segura para entrar a un puerto o pasar un canal.',
      'Incorrecto. El viento se mide con anemómetro.',
      'Incorrecto. La marea se consulta en tablas.',
    ],
    explicacion:
      'Las enfilaciones suelen estar en puertos y canales. Si las dos marcas se ven alineadas, el barco está en la línea correcta.',
    fuente: 'RD 875/2014, UT11',
  },
  {
    id: 'c11-5',
    enunciado: 'La latitud se mide:',
    opciones: [
      'De 0 a 90 grados hacia el norte o hacia el sur',
      'De 0 a 180 grados hacia el este o el oeste',
      'De 0 a 360 grados',
      'En millas',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La latitud va de 0 en el Ecuador a 90 en los polos, norte o sur.',
      'Incorrecto. Esa es la longitud, de 0 a 180 este u oeste.',
      'Incorrecto. Los 360 grados son de un rumbo o una demora.',
      'Incorrecto. La latitud se mide en grados, minutos y segundos.',
    ],
    explicacion:
      'Latitud: norte-sur. Longitud: este-oeste. Primero se da la latitud y después la longitud.',
    fuente: 'RD 875/2014, UT11',
  },
  {
    id: 'c11-6',
    enunciado: 'El norte que se usa en la carta náutica es:',
    opciones: ['El norte magnético', 'El norte verdadero', 'El norte de la aguja', 'El norte del viento'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El magnético es el que marca la aguja, con declinación.',
      'Correcto. La carta está orientada al norte verdadero o geográfico.',
      'Incorrecto. El norte de la aguja incluye declinación y desvío.',
      'Incorrecto. No existe el norte del viento como referencia de carta.',
    ],
    explicacion:
      'Los rumbos y demoras que se trazan en la carta son verdaderos. Para gobernar hay que pasarlos a rumbos de aguja.',
    fuente: 'RD 875/2014, UT11',
  },
  {
    id: 'c11-7',
    enunciado: 'Si la corrección total es +6º y la demora de aguja es 100º, la demora verdadera es:',
    opciones: ['94º', '106º', '100º', '6º'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Restar la corrección daría el paso contrario.',
      'Correcto. Dv = Da + Ct = 100 + 6 = 106º.',
      'Incorrecto. La corrección hay que aplicarla.',
      'Incorrecto. 6º es la corrección, no la demora.',
    ],
    explicacion:
      'De aguja a verdadero se suma la corrección total. De verdadero a aguja se resta.',
    fuente: 'RD 875/2014, UT11',
  },
  {
    id: 'c11-8',
    enunciado:
      'Quieres gobernar al rumbo verdadero 090º y la corrección total es +6º. ¿Qué rumbo de aguja debes poner?',
    opciones: ['096º', '084º', '090º', '006º'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Sumar te aleja del rumbo verdadero.',
      'Correcto. Ra = Rv − Ct = 90 − 6 = 84º: al rumbo verdadero se le resta la corrección total.',
      'Incorrecto. Hay que corregir la aguja.',
      'Incorrecto. 6º es la corrección, no el rumbo.',
    ],
    explicacion:
      'Regla: aguja + corrección = verdadero. Por eso, para llegar a un rumbo verdadero, se resta la corrección.',
    fuente: 'RD 875/2014, UT11',
  },
  {
    id: 'c11-9',
    enunciado: '¿Qué significa «Oc» junto a una luz en la carta?',
    opciones: ['Destellos', 'Ocultaciones', 'Luz fija', 'Centelleos'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Los destellos se abrevian Fl.',
      'Correcto. Oc son ocultaciones: la luz está encendida y se apaga brevemente en cada periodo.',
      'Incorrecto. La luz fija es F.',
      'Incorrecto. Los centelleos se abrevian Q.',
    ],
    explicacion:
      'Oc son ocultaciones: la luz está encendida la mayor parte del tiempo y se apaga brevemente en cada periodo. Fl son destellos: la luz está apagada la mayor parte del tiempo y brilla un instante. Para recordarlo: el destello se ve como un fogonazo sobre fondo oscuro y la ocultación, como un apagón sobre fondo iluminado.',
    fuente: 'RD 875/2014, UT11',
  },
  {
    id: 'c11-10',
    enunciado: 'La línea que une puntos de igual profundidad en la carta se llama:',
    opciones: ['Veril', 'Derrota', 'Meridiano', 'Enfilación'],
    correcta: 0,
    explicaciones: [
      'Correcto. El veril une puntos de igual sonda y ayuda a ver dónde cae el fondo.',
      'Incorrecto. La derrota es el camino trazado del barco.',
      'Incorrecto. El meridiano es una línea de longitud.',
      'Incorrecto. La enfilación es una alineación de marcas.',
    ],
    explicacion:
      'Los veriles se dibujan con líneas discontinuas y son la referencia rápida para no meterse en un bajo.',
    fuente: 'RD 875/2014, UT11',
  },
]
