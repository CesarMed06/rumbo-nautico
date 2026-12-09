import type { Pregunta } from './tipos'

export const preguntasCyCalculo: Pregunta[] = [
  {
    id: 'cy-cal-01',
    enunciado: '¿Qué es el error de índice de un sextante?',
    opciones: [
      'El desajuste del instrumento cuando el horizonte y su imagen no coinciden en 0°',
      'La altura del ojo del observador',
      'La refracción de la luz en la atmósfera',
      'El radio aparente del Sol',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El error de índice se comprueba mirando el horizonte y se corrige en cada lectura.',
      'Incorrecto. La altura del ojo se usa para la depresión.',
      'Incorrecto. La refracción es otra corrección.',
      'Incorrecto. El radio aparente es el semidiámetro.',
    ],
    explicacion:
      'Si el error es «a favor» se resta; si es «en contra» se suma. Se comprueba al inicio y al final de la observación.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
  {
    id: 'cy-cal-02',
    enunciado: '¿De qué depende la depresión del horizonte?',
    opciones: [
      'De la altura del ojo del observador sobre el nivel del mar',
      'De la declinación del astro',
      'De la longitud del barco',
      'De la presión atmosférica',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Cuanto más alto está el ojo, más baja se ve la línea del horizonte.',
      'Incorrecto. La declinación es una coordenada del astro.',
      'Incorrecto. La eslora no determina la depresión.',
      'Incorrecto. La presión no entra en esta corrección.',
    ],
    explicacion:
      'La depresión siempre se resta de la altura observada. En un velero pequeño es pequeña; en un barco grande puede ser importante.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
  {
    id: 'cy-cal-03',
    enunciado: '¿Cómo se aplica la refracción atmosférica a la altura de un astro?',
    opciones: [
      'Se resta, porque el astro parece más alto de lo que está',
      'Se suma, porque el astro parece más bajo',
      'No se aplica nunca',
      'Se multiplica por la declinación',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La refracción hace que el astro parezca más alto; por eso se resta.',
      'Incorrecto. El efecto es el contrario.',
      'Incorrecto. La refracción se aplica siempre, sobre todo cerca del horizonte.',
      'Incorrecto. No se multiplica por la declinación.',
    ],
    explicacion:
      'La refracción es mayor cerca del horizonte y disminuye con la altura. Las tablas del Almanaque dan el valor para cada altura.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
  {
    id: 'cy-cal-04',
    enunciado: '¿Qué es la paralaje de un astro?',
    opciones: [
      'La diferencia entre la dirección vista desde la Tierra y desde su centro',
      'El desvío de la luz por la atmósfera',
      'El radio aparente del astro',
      'La altura del ojo del observador',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La paralaje corrige la diferencia entre el observador y el centro de la Tierra.',
      'Incorrecto. El desvío por la atmósfera es la refracción.',
      'Incorrecto. El radio aparente es el semidiámetro.',
      'Incorrecto. La altura del ojo se usa para la depresión.',
    ],
    explicacion:
      'La paralaje es apreciable para la Luna y el Sol, y casi nula para las estrellas. Se suma a la altura observada.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
  {
    id: 'cy-cal-05',
    enunciado: '¿Qué es el semidiámetro del Sol?',
    opciones: [
      'El radio aparente del disco solar',
      'La mitad de la altura del Sol',
      'La mitad de la declinación',
      'El error de índice del sextante',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El semidiámetro es el radio aparente del disco solar.',
      'Incorrecto. No es la mitad de la altura.',
      'Incorrecto. No es la mitad de la declinación.',
      'Incorrecto. El error de índice es otra corrección.',
    ],
    explicacion:
      'Si se mide el limbo inferior del Sol, el semidiámetro se suma para llevar la altura al centro del astro. Con el limbo superior se resta.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
  {
    id: 'cy-cal-06',
    enunciado: 'En la meridiana, si el Sol culmina al sur del cenit, ¿cómo se calcula la latitud?',
    opciones: [
      'Latitud = 90° − altura + declinación',
      'Latitud = declinación − distancia cenital',
      'Latitud = altura − declinación',
      'Latitud = declinación − 90°',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Con el Sol al sur del cenit se usa latitud = 90° − altura + declinación.',
      'Incorrecto. La distancia cenital no se resta así de la declinación.',
      'Incorrecto. Esa fórmula no corresponde a esta culminación.',
      'Incorrecto. La latitud no puede salir de restar 90° a la declinación.',
    ],
    explicacion:
      'La fórmula cambia según que el astro culmine al norte o al sur del cenit. Conviene dibujar la situación antes de calcular.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
  {
    id: 'cy-cal-07',
    enunciado: '¿Cómo se obtiene la longitud por cronómetro?',
    opciones: [
      'Comparando la hora UTC de la observación con el AHG del astro',
      'Midiendo la altura del Sol y restando la declinación',
      'Con la altura de la Polar',
      'Con la presión atmosférica',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La longitud se obtiene de la relación entre la hora UTC y el ángulo horario del astro.',
      'Incorrecto. Esa operación da la latitud en la meridiana.',
      'Incorrecto. La Polar sirve para la latitud.',
      'Incorrecto. La presión no da la longitud.',
    ],
    explicacion:
      'La longitud es la diferencia entre la hora local del fenómeno y la hora UTC, expresada en grados. Quince grados equivalen a una hora.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
  {
    id: 'cy-cal-08',
    enunciado: 'Si el intercepto es positivo, ¿hacia dónde se lleva la recta de altura?',
    opciones: [
      'Hacia el astro, desde la posición asumida',
      'En sentido contrario al astro',
      'Hacia el norte, siempre',
      'No se lleva: se queda en la posición asumida',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Un intercepto positivo indica que la posición observada está más cerca del astro.',
      'Incorrecto. En sentido contrario se lleva un intercepto negativo.',
      'Incorrecto. La dirección la marca el azimut, no el norte.',
      'Incorrecto. La recta se desplaza desde la posición asumida.',
    ],
    explicacion:
      'El intercepto se mide en millas sobre el azimut. Después se traza la recta perpendicular a ese azimut.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
  {
    id: 'cy-cal-09',
    enunciado: '¿Qué fórmula permite calcular la altura de un astro?',
    opciones: [
      'sen h = sen l · sen d + cos l · cos d · cos AH',
      'h = l + d + AH',
      'h = 90° − l − d',
      'h = d − l',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Es la fórmula de la altura a partir de la latitud, la declinación y el ángulo horario.',
      'Incorrecto. La suma directa de ángulos no da la altura.',
      'Incorrecto. Esa expresión no es la fórmula esférica.',
      'Incorrecto. La resta de declinación y latitud no da la altura.',
    ],
    explicacion:
      'La fórmula se resuelve con calculadora o con tablas. Hay que comprobar que la calculadora está en grados, no en radianes.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
  {
    id: 'cy-cal-10',
    enunciado: '¿Para qué se calcula el azimut de un astro en una recta de altura?',
    opciones: [
      'Para saber en qué dirección llevar el intercepto',
      'Para medir la temperatura del agua',
      'Para calcular la marea',
      'Para conocer la velocidad del barco',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El azimut indica la dirección en la que se traza la recta y se lleva el intercepto.',
      'Incorrecto. La temperatura no se obtiene del azimut.',
      'Incorrecto. La marea se calcula con tablas.',
      'Incorrecto. La velocidad se mide de otra forma.',
    ],
    explicacion:
      'El azimut se mide desde el norte verdadero. La recta de altura es perpendicular a ese azimut.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
  {
    id: 'cy-cal-11',
    enunciado: '¿En qué unidad se expresa el intercepto?',
    opciones: ['En millas náuticas', 'En grados Celsius', 'En nudos', 'En hectopascales'],
    correcta: 0,
    explicaciones: [
      'Correcto. El intercepto es una diferencia de alturas y se mide en minutos de arco, que equivalen a millas.',
      'Incorrecto. Los grados Celsius miden temperatura.',
      'Incorrecto. Los nudos miden velocidad.',
      'Incorrecto. Los hectopascales miden presión.',
    ],
    explicacion:
      'Un minuto de arco equivale a una milla náutica. Por eso el intercepto se lleva directamente sobre la carta con la escala de latitudes.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
  {
    id: 'cy-cal-12',
    enunciado: '¿Qué se hace al final de un cálculo de recta de altura?',
    opciones: [
      'Comprobar que el corte cae cerca de la estima y revisar los signos',
      'Redondear todos los datos al grado',
      'Ignorar la estima',
      'Cambiar el rumbo sin dibujar la recta',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Se comprueba la coherencia del corte con la estima y se revisan los signos de las correcciones.',
      'Incorrecto. Redondear al grado introduce errores enormes.',
      'Incorrecto. La estima es la referencia para detectar errores.',
      'Incorrecto. La recta debe dibujarse para obtener la posición.',
    ],
    explicacion:
      'Un corte muy lejos de la estima suele indicar un error de hora, de corrección o de identificación del astro. Conviene repetir el cálculo.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT4',
  },
]
