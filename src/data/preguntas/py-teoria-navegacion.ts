import type { Pregunta } from './tipos'

export const preguntasPyTeoriaNavegacion: Pregunta[] = [
  {
    id: 'py-teo-01',
    enunciado: '¿Cuánto mide un minuto de latitud?',
    opciones: ['Una milla náutica', 'Un kilómetro', 'Diez millas náuticas', 'Un grado de longitud'],
    correcta: 0,
    explicaciones: [
      'Correcto. Un minuto de latitud equivale a una milla náutica, es decir, 1.852 metros.',
      'Incorrecto. El kilómetro es una unidad terrestre y no coincide con un minuto de latitud.',
      'Incorrecto. Diez millas serían diez minutos de latitud.',
      'Incorrecto. Un grado de longitud no mide lo mismo en todos los paralelos.',
    ],
    explicacion:
      'La milla náutica se define a partir de un minuto de arco de latitud. Por eso las distancias en la carta se miden con la escala de latitudes.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
  {
    id: 'py-teo-02',
    enunciado: '¿Cómo se calcula el rumbo verdadero a partir del rumbo de aguja?',
    opciones: [
      'Rv = Ra + Ct, con Este positivo y Oeste negativo',
      'Rv = Ra − Ct, siempre',
      'Rv = Ra × Ct',
      'Rv = 360° − Ra',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La corrección total se suma con su signo: Este positivo y Oeste negativo.',
      'Incorrecto. Restar siempre la corrección ignora el signo.',
      'Incorrecto. La corrección total es un ángulo que se suma o resta, no un factor.',
      'Incorrecto. Esa operación no pasa de aguja a verdadero.',
    ],
    explicacion:
      'Si la corrección total es 4° W, se resta 4°. Si es 3° E, se suma 3°. El resultado se normaliza entre 0° y 360°.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
  {
    id: 'py-teo-03',
    enunciado: 'Un barco navega a 6 nudos durante 2 horas y 30 minutos. ¿Qué distancia recorre?',
    opciones: ['15 millas', '8,5 millas', '12 millas', '18 millas'],
    correcta: 0,
    explicaciones: [
      'Correcto. 2,5 horas × 6 nudos = 15 millas náuticas.',
      'Incorrecto. 8,5 millas saldrían de sumar mal el tiempo o la velocidad.',
      'Incorrecto. 12 millas corresponden a 2 horas a 6 nudos.',
      'Incorrecto. 18 millas corresponden a 3 horas a 6 nudos.',
    ],
    explicacion:
      'La fórmula es D = V × T. El tiempo debe estar en horas: 2 horas y 30 minutos son 2,5 horas.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
  {
    id: 'py-teo-04',
    enunciado: '¿Qué es la corrección total?',
    opciones: [
      'La suma de la declinación magnética y el desvío de la aguja',
      'La diferencia entre la velocidad y la corriente',
      'El ángulo entre la proa y la popa',
      'La altura de la marea sobre el cero',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Ct = dm + dv, cada una con su signo.',
      'Incorrecto. La corriente es un movimiento del agua, no una corrección de la aguja.',
      'Incorrecto. La proa y la popa definen la línea longitudinal del barco.',
      'Incorrecto. La altura de la marea es otra magnitud.',
    ],
    explicacion:
      'La declinación es el error del norte magnético y el desvío es el error propio de la aguja del barco. La corrección total corrige ambos.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
  {
    id: 'py-teo-05',
    enunciado: '¿Qué es la estima?',
    opciones: [
      'La posición calculada con rumbo, velocidad y tiempo',
      'La posición obtenida con dos demoras',
      'La altura del Sol en la meridiana',
      'La profundidad medida con la sonda',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La estima calcula la posición a partir del movimiento propio del barco.',
      'Incorrecto. Dos demoras dan una situación observada, no una estima.',
      'Incorrecto. La altura del Sol es una observación astronómica.',
      'Incorrecto. La sonda mide profundidad.',
    ],
    explicacion:
      'La estima no corrige todavía viento ni corriente. Se compara con la posición observada para detectar errores y desvíos.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
  {
    id: 'py-teo-06',
    enunciado: '¿Cómo se compensa una corriente que empuja el barco hacia el este?',
    opciones: [
      'Corrigiendo el rumbo hacia el oeste',
      'Aumentando la velocidad sin cambiar el rumbo',
      'Corrigiendo el rumbo hacia el este',
      'Esperando a que cambie la marea',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Para contrarrestar una corriente que lleva al este, se navega algo hacia el oeste.',
      'Incorrecto. Aumentar la velocidad no corrige la deriva lateral.',
      'Incorrecto. Corregir hacia el este aumenta el desplazamiento.',
      'Incorrecto. Esperar no es una corrección de rumbo.',
    ],
    explicacion:
      'La corriente se representa como un vector. El rumbo de gobierno se elige para que la suma del movimiento propio y la corriente lleve el barco a la derrota deseada.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
  {
    id: 'py-teo-07',
    enunciado: '¿Qué es la pleamar?',
    opciones: [
      'El momento de altura máxima de la marea',
      'El momento de altura mínima',
      'La diferencia entre pleamar y bajamar',
      'La corriente que genera la marea',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La pleamar es el nivel máximo del agua en un ciclo de marea.',
      'Incorrecto. El nivel mínimo es la bajamar.',
      'Incorrecto. La diferencia se llama amplitud.',
      'Incorrecto. La corriente de marea es un movimiento horizontal.',
    ],
    explicacion:
      'Las tablas de marea dan las horas y alturas de pleamar y bajamar en un puerto de referencia. Entre ambas se interpola la altura.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
  {
    id: 'py-teo-08',
    enunciado: '¿Qué es el cero hidrográfico de una carta?',
    opciones: [
      'El nivel de referencia al que se refieren las sondas',
      'El nivel del mar en pleamar',
      'La profundidad máxima de la carta',
      'El punto más alto de la costa',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Las sondas de la carta se miden respecto al cero hidrográfico.',
      'Incorrecto. La pleamar está por encima de ese cero.',
      'Incorrecto. La sonda máxima no define el cero.',
      'Incorrecto. El cero hidrográfico es un nivel de referencia, no un punto de la costa.',
    ],
    explicacion:
      'El cero hidrográfico se elige para que casi siempre haya agua suficiente sobre las sondas. La altura de la marea se suma a la sonda de la carta.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
  {
    id: 'py-teo-09',
    enunciado: '¿Qué diferencia hay entre rumbo y derrota?',
    opciones: [
      'El rumbo es la dirección de la proa; la derrota es el camino sobre el agua',
      'Son exactamente lo mismo',
      'El rumbo se mide en millas y la derrota en grados',
      'La derrota solo existe en la carta',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El rumbo es un ángulo; la derrota es la trayectoria que sigue el barco.',
      'Incorrecto. La corriente y el abatimiento separan la derrota del rumbo.',
      'Incorrecto. El rumbo se mide en grados y la derrota en millas.',
      'Incorrecto. La derrota existe en la realidad y se representa en la carta.',
    ],
    explicacion:
      'Si no hay viento ni corriente, rumbo y derrota coinciden. Con abatimiento o corriente, la derrota se separa de la línea de proa.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
  {
    id: 'py-teo-10',
    enunciado: '¿Para qué se usa el tiempo universal coordinado (UTC) en navegación?',
    opciones: [
      'Para tener una referencia horaria común en los cálculos',
      'Para medir la velocidad del viento',
      'Para calcular la altura de la marea',
      'Para identificar el puerto de salida',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. UTC es la referencia común para comparar observaciones y cálculos.',
      'Incorrecto. La velocidad del viento se mide con el anemómetro.',
      'Incorrecto. La marea se calcula con las tablas del puerto.',
      'Incorrecto. El puerto de salida no se identifica con la hora.',
    ],
    explicacion:
      'La hora legal cambia con el país y la estación. En los cálculos náuticos se pasa siempre a UTC para evitar errores.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
  {
    id: 'py-teo-11',
    enunciado: '¿Qué es una derrota ortodrómica?',
    opciones: [
      'El arco de círculo máximo entre dos puntos',
      'Una línea de rumbo constante',
      'Una derrota que sigue un paralelo',
      'Una derrota solo válida en el ecuador',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La ortodrómica es el camino más corto sobre la esfera: un arco de círculo máximo.',
      'Incorrecto. La línea de rumbo constante es la loxodrómica.',
      'Incorrecto. Seguir un paralelo no es, salvo en el ecuador, el camino más corto.',
      'Incorrecto. La ortodrómica se usa en cualquier latitud.',
    ],
    explicacion:
      'En travesías largas la ortodrómica ahorra distancia, pero obliga a cambiar de rumbo continuamente. La loxodrómica es más sencilla de navegar.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
  {
    id: 'py-teo-12',
    enunciado: '¿Qué ocurre con la longitud de un grado de longitud al acercarse a los polos?',
    opciones: [
      'Se acorta',
      'Se alarga',
      'No cambia nunca',
      'Se duplica en el polo',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Los meridianos convergen en los polos y un grado de longitud mide menos distancia.',
      'Incorrecto. No se alarga: la distancia entre meridianos disminuye.',
      'Incorrecto. Solo un grado de latitud mantiene una longitud aproximadamente constante.',
      'Incorrecto. En el polo la longitud no está definida.',
    ],
    explicacion:
      'Por eso las cartas usan la escala de latitudes para medir distancias, no la de longitudes. Un minuto de latitud siempre es una milla.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT3',
  },
]
