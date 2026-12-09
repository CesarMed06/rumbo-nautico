import type { Pregunta } from './tipos'

export const preguntasCyTeoriaNavegacion: Pregunta[] = [
  {
    id: 'cy-teo-01',
    enunciado: '¿Qué es la declinación de un astro?',
    opciones: [
      'El ángulo desde el ecuador celeste hasta el astro',
      'El ángulo desde el meridiano del lugar',
      'La altura del astro sobre el horizonte',
      'La distancia en millas al astro',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La declinación se mide desde el ecuador celeste, de 0° a 90° norte o sur.',
      'Incorrecto. El ángulo desde el meridiano es el ángulo horario.',
      'Incorrecto. La altura se mide desde el horizonte.',
      'Incorrecto. La declinación es un ángulo, no una distancia.',
    ],
    explicacion:
      'La declinación es el equivalente celeste de la latitud. El Almanaque Náutico la da para cada astro y cada hora.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
  {
    id: 'cy-teo-02',
    enunciado: '¿Cómo se calcula el ángulo horario local de un astro?',
    opciones: [
      'AHL = AHG + longitud, con Este positivo',
      'AHL = AHG − latitud',
      'AHL = 90° − altura',
      'AHL = declinación + azimut',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Se suma la longitud al ángulo horario de Greenwich, con Este positivo y Oeste negativo.',
      'Incorrecto. La latitud no interviene en el ángulo horario.',
      'Incorrecto. 90° − altura es la distancia cenital.',
      'Incorrecto. La declinación y el azimut son otras coordenadas.',
    ],
    explicacion:
      'Si el resultado es negativo se suma 360°. El AHL se usa para calcular la altura y el azimut del astro.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
  {
    id: 'cy-teo-03',
    enunciado: '¿Qué tiempo se usa en los cálculos de navegación astronómica?',
    opciones: ['UTC', 'La hora legal del puerto de salida', 'La hora local del barco', 'La hora de la marea'],
    correcta: 0,
    explicaciones: [
      'Correcto. Los cálculos usan UTC para comparar con el Almanaque Náutico.',
      'Incorrecto. La hora legal cambia con el país y la estación.',
      'Incorrecto. La hora local del barco no es una referencia común.',
      'Incorrecto. La marea no es una escala horaria de cálculo.',
    ],
    explicacion:
      'La hora legal se convierte a UTC antes de entrar en el Almanaque. Un error de una hora desplaza 15° la longitud.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
  {
    id: 'cy-teo-04',
    enunciado: '¿Qué mide el sextante?',
    opciones: [
      'La altura de un astro sobre el horizonte',
      'La presión atmosférica',
      'La velocidad del barco',
      'La profundidad del agua',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El sextante mide el ángulo entre el astro y el horizonte.',
      'Incorrecto. La presión se mide con el barómetro.',
      'Incorrecto. La velocidad se mide con la corredera o el GPS.',
      'Incorrecto. La profundidad se mide con la sonda.',
    ],
    explicacion:
      'La lectura del sextante se corrige por error de índice, depresión, refracción, paralaje y semidiámetro antes de usarla.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
  {
    id: 'cy-teo-05',
    enunciado: '¿Qué es el intercepto en una recta de altura?',
    opciones: [
      'La diferencia entre la altura observada y la calculada',
      'La distancia entre dos astros',
      'El ángulo entre el norte y el astro',
      'La altura del ojo del observador',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El intercepto es la diferencia entre la altura observada y la calculada para la posición asumida.',
      'Incorrecto. La distancia entre astros no es el intercepto.',
      'Incorrecto. El ángulo desde el norte es el azimut.',
      'Incorrecto. La altura del ojo se usa para la depresión.',
    ],
    explicacion:
      'El intercepto se mide en millas. Si es positivo, la posición observada está más cerca del astro que la asumida.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
  {
    id: 'cy-teo-06',
    enunciado: '¿Qué representa un círculo de igual altura?',
    opciones: [
      'Todos los puntos desde los que un astro se ve con la misma altura',
      'La órbita del astro alrededor de la Tierra',
      'La línea del ecuador celeste',
      'La trayectoria del barco',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El círculo de igual altura es el lugar geométrico de los observadores que ven el astro con la misma altura.',
      'Incorrecto. La órbita aparente es otra cosa.',
      'Incorrecto. El ecuador celeste es una coordenada de referencia.',
      'Incorrecto. La trayectoria del barco no es un círculo de altura.',
    ],
    explicacion:
      'En la práctica se sustituye el círculo por una recta tangente, la recta de altura, porque el radio es muy grande.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
  {
    id: 'cy-teo-07',
    enunciado: '¿Cómo se obtiene la latitud con la estrella Polar?',
    opciones: [
      'La altura de la Polar sobre el horizonte es aproximadamente la latitud',
      'La Polar siempre está en el ecuador',
      'La latitud es el doble de la altura de la Polar',
      'La Polar solo sirve para calcular la longitud',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La altura de la Polar es aproximadamente igual a la latitud del observador.',
      'Incorrecto. La Polar está cerca del polo norte celeste.',
      'Incorrecto. No se multiplica por dos.',
      'Incorrecto. La Polar sirve para la latitud, no para la longitud.',
    ],
    explicacion:
      'La Polar no está exactamente en el polo, por eso se aplica una corrección según la hora. Aun así, es una referencia muy útil en el hemisferio norte.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
  {
    id: 'cy-teo-08',
    enunciado: '¿Qué ocurre en el equinoccio?',
    opciones: [
      'El Sol cruza el ecuador celeste y el día dura aproximadamente igual que la noche',
      'El Sol alcanza su máxima declinación norte',
      'La Tierra está más lejos del Sol',
      'La marea es siempre mínima',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. En el equinoccio el Sol cruza el ecuador celeste y la duración del día y la noche se iguala.',
      'Incorrecto. La máxima declinación norte ocurre en el solsticio de junio.',
      'Incorrecto. La distancia al Sol no define el equinoccio.',
      'Incorrecto. La marea depende de la Luna y del Sol, no solo del equinoccio.',
    ],
    explicacion:
      'El equinoccio marca el inicio astronómico de la primavera o del otoño. La declinación del Sol es aproximadamente 0°.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
  {
    id: 'cy-teo-09',
    enunciado: '¿Qué es el triángulo de posición?',
    opciones: [
      'El triángulo formado por el polo, el astro y el cenit del observador',
      'El triángulo formado por proa, popa y través',
      'La ruta entre tres puertos',
      'El área de un círculo de altura',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Sus vértices son el polo elevado, el astro y el cenit.',
      'Incorrecto. Esos puntos no forman el triángulo de posición.',
      'Incorrecto. La ruta entre puertos no es un triángulo de posición.',
      'Incorrecto. El círculo de altura es otra construcción.',
    ],
    explicacion:
      'Sus lados son la colatitud, la distancia polar y la distancia cenital. Con él se calculan la altura y el azimut.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
  {
    id: 'cy-teo-10',
    enunciado: '¿Qué es la ascensión recta de un astro?',
    opciones: [
      'El ángulo medido desde el punto Aries hacia el este',
      'El ángulo medido desde el meridiano del lugar',
      'La altura sobre el horizonte',
      'La distancia al polo celeste',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La ascensión recta se mide desde el punto Aries hacia el este.',
      'Incorrecto. Desde el meridiano del lugar se mide el ángulo horario.',
      'Incorrecto. La altura se mide desde el horizonte.',
      'Incorrecto. La distancia al polo es la colatitud o la distancia polar.',
    ],
    explicacion:
      'La ascensión recta se usa para localizar estrellas con el tiempo sidéreo. Es una coordenada fija del astro.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
  {
    id: 'cy-teo-11',
    enunciado: '¿Qué es el tiempo sidéreo?',
    opciones: [
      'El ángulo horario del punto Aries en un lugar',
      'La hora legal del puerto',
      'El tiempo que tarda el Sol en salir',
      'La duración de la marea',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El tiempo sidéreo local es el ángulo horario del punto Aries.',
      'Incorrecto. La hora legal es una convención administrativa.',
      'Incorrecto. El orto y el ocaso son fenómenos del Sol.',
      'Incorrecto. La marea tiene su propio ciclo.',
    ],
    explicacion:
      'El tiempo sidéreo se usa para identificar estrellas y para relacionar la ascensión recta con el ángulo horario.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
  {
    id: 'cy-teo-12',
    enunciado: '¿Cuánto cambia el ángulo horario de un astro en un minuto de tiempo?',
    opciones: ['15 minutos de arco', '1 minuto de arco', '60 grados', 'No cambia'],
    correcta: 0,
    explicaciones: [
      'Correcto. La Tierra gira 15° por hora, es decir, 15 minutos de arco por minuto de tiempo.',
      'Incorrecto. Un minuto de arco corresponde a cuatro segundos de tiempo.',
      'Incorrecto. 60 grados serían cuatro horas.',
      'Incorrecto. El ángulo horario cambia continuamente.',
    ],
    explicacion:
      'Por eso la hora de la observación debe anotarse con precisión. Un minuto de error en el tiempo produce 15 millas de error en la posición.',
    fuente: 'RD 875/2014, módulo de navegación de CY · UT3',
  },
]
