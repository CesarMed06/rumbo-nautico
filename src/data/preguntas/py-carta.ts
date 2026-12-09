import type { Pregunta } from './tipos'

export const preguntasPyCarta: Pregunta[] = [
  {
    id: 'py-car-01',
    enunciado: '¿Qué indica la escala 1:50.000 de una carta náutica?',
    opciones: [
      'Que una unidad en la carta representa 50.000 en la realidad',
      'Que la carta cubre 50.000 millas',
      'Que la profundidad máxima es de 50 metros',
      'Que el norte está a 50°',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La escala es una relación entre la carta y la realidad.',
      'Incorrecto. La escala no indica la extensión de la carta.',
      'Incorrecto. La profundidad se lee en las sondas.',
      'Incorrecto. La orientación de la carta no se mide con la escala.',
    ],
    explicacion:
      'Una escala 1:50.000 es más detallada que una 1:250.000. Para entrar a puerto se usa una carta de mayor escala, con más detalle.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
  {
    id: 'py-car-02',
    enunciado: '¿Cómo se mide una distancia en la carta náutica?',
    opciones: [
      'Con la escala de latitudes del margen',
      'Con la escala de longitudes del margen',
      'Con el compás de puntas sobre la rosa de los vientos',
      'Con el barómetro',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La escala de latitudes del margen permite medir millas náuticas.',
      'Incorrecto. La escala de longitudes no da millas directamente.',
      'Incorrecto. La rosa de los vientos da direcciones, no distancias.',
      'Incorrecto. El barómetro mide presión.',
    ],
    explicacion:
      'Se toma la distancia con el compás de puntas y se compara con la escala de latitudes a la misma altura de la carta.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
  {
    id: 'py-car-03',
    enunciado: '¿Qué es una situación por dos demoras?',
    opciones: [
      'El corte de dos líneas de posición tomadas a objetos conocidos',
      'La posición estimada por rumbo y velocidad',
      'La altura del Sol sobre el horizonte',
      'La profundidad bajo la quilla',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Dos demoras que se cortan con un ángulo adecuado dan una posición observada.',
      'Incorrecto. La estima usa rumbo, velocidad y tiempo.',
      'Incorrecto. La altura del Sol es una observación astronómica.',
      'Incorrecto. La profundidad se mide con la sonda.',
    ],
    explicacion:
      'Conviene que las demoras se corten con un ángulo cercano a 90°. Si son casi paralelas, el punto de corte es impreciso.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
  {
    id: 'py-car-04',
    enunciado: '¿Qué es el abatimiento?',
    opciones: [
      'El desvío de la derrota por el viento',
      'El desvío de la aguja por el magnetismo del barco',
      'La diferencia entre pleamar y bajamar',
      'El error del sextante',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El viento empuja el barco y separa la derrota de la línea de proa.',
      'Incorrecto. Ese es el desvío de la aguja.',
      'Incorrecto. Esa diferencia es la amplitud de la marea.',
      'Incorrecto. El error del sextante es otra corrección.',
    ],
    explicacion:
      'El abatimiento se corrige hacia barlovento. Si el barco abate 5° a sotavento, hay que gobernar 5° hacia barlovento para mantener la derrota.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
  {
    id: 'py-car-05',
    enunciado: '¿Qué es una demora verdadera?',
    opciones: [
      'El ángulo medido desde el norte verdadero hasta la visual',
      'El ángulo medido desde la proa hasta la popa',
      'La distancia desde el barco al objeto',
      'La altura del objeto sobre el nivel del mar',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La demora verdadera se mide desde el norte verdadero, de 0° a 360°.',
      'Incorrecto. La proa y la popa definen el eje del barco.',
      'Incorrecto. La demora es un ángulo, no una distancia.',
      'Incorrecto. La altura del objeto no es una demora.',
    ],
    explicacion:
      'La demora de aguja se pasa a verdadera con la corrección total. En la carta se trazan demoras verdaderas.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
  {
    id: 'py-car-06',
    enunciado: '¿Para qué sirve una demarcación de peligro?',
    opciones: [
      'Para comprobar que un peligro queda fuera de un límite de seguridad',
      'Para medir la velocidad del barco',
      'Para calcular la marea',
      'Para identificar una baliza por su color',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La demarcación de peligro es una línea de posición que marca el límite seguro respecto a un peligro.',
      'Incorrecto. La velocidad se mide con la corredera o el GPS.',
      'Incorrecto. La marea se calcula con tablas.',
      'Incorrecto. El color de la baliza no se deduce de una demarcación.',
    ],
    explicacion:
      'Si la demora al peligro queda del lado seguro, el barco pasa a salvo. Si cruza la demarcación, hay que cambiar de rumbo.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
  {
    id: 'py-car-07',
    enunciado: '¿Qué son las sondas de una carta náutica?',
    opciones: [
      'Las profundidades referidas al cero hidrográfico',
      'Las distancias a la costa',
      'Las alturas de los faros',
      'Las corrientes de marea',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Las sondas indican la profundidad del agua respecto al cero de la carta.',
      'Incorrecto. La distancia a la costa se mide con la escala.',
      'Incorrecto. La altura de un faro es otro dato.',
      'Incorrecto. Las corrientes se representan con flechas y tablas.',
    ],
    explicacion:
      'La sonda real es la sonda de la carta más la altura de la marea. Hay que compararla con el calado del barco y dejar un margen de seguridad.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
  {
    id: 'py-car-08',
    enunciado: '¿Qué es una situación por estima y una observada?',
    opciones: [
      'La estima se calcula; la observada se obtiene de demoras o astros',
      'Las dos se calculan solo con el GPS',
      'La estima es siempre más exacta',
      'La observada no se puede dibujar en la carta',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La estima usa rumbo, velocidad y tiempo; la observada usa líneas de posición.',
      'Incorrecto. El GPS es una ayuda, no la definición de ambas.',
      'Incorrecto. La estima acumula errores; la observada suele ser más fiable.',
      'Incorrecto. La posición observada se dibuja en la carta.',
    ],
    explicacion:
      'Comparar la estima con la observada permite detectar corriente, abatimiento o errores de rumbo. La diferencia se llama error de estima.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
  {
    id: 'py-car-09',
    enunciado: '¿Cómo se calcula la sonda en un momento dado con la marea?',
    opciones: [
      'Sonda de la carta más la altura de la marea en ese momento',
      'Sonda de la carta menos la altura de la marea',
      'Solo con la sonda de la carta',
      'Con la velocidad del barco',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La altura de la marea se suma a la sonda de la carta.',
      'Incorrecto. Restar la marea daría una profundidad menor de la real.',
      'Incorrecto. La sonda de la carta es la referencia, no la profundidad actual.',
      'Incorrecto. La velocidad no interviene en el cálculo de la sonda.',
    ],
    explicacion:
      'La altura de la marea se interpola entre pleamar y bajamar. Después se compara la sonda resultante con el calado y se deja un margen.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
  {
    id: 'py-car-10',
    enunciado: '¿Qué indica una línea de veril en la carta?',
    opciones: [
      'El límite de una zona de poco fondo o de un canal',
      'La dirección del viento dominante',
      'La ruta de los ferris',
      'La posición de un faro',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El veril marca un cambio de profundidad o el borde de un canal.',
      'Incorrecto. El viento no se representa con un veril.',
      'Incorrecto. Las rutas de ferris tienen otras marcas.',
      'Incorrecto. Los faros tienen su propio símbolo.',
    ],
    explicacion:
      'Cruzar un veril hacia aguas menos profundas exige comprobar la sonda y la marea. No se debe cortar un veril sin saber qué hay al otro lado.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
  {
    id: 'py-car-11',
    enunciado: '¿Qué se hace si el GPS y la situación de carta no coinciden?',
    opciones: [
      'Comprobar la carta, la escala, el datum y la posición con otra fuente',
      'Confiar siempre en el GPS y borrar la carta',
      'Apagar el GPS y seguir a ojo',
      'Aumentar la velocidad',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Hay que verificar el datum, la escala y la posición antes de decidir.',
      'Incorrecto. El GPS puede tener un error de configuración o de datum.',
      'Incorrecto. Navegar a ojo sin comprobar la posición es peligroso.',
      'Incorrecto. La velocidad no resuelve la discrepancia.',
    ],
    explicacion:
      'Una diferencia grande suele indicar un error de datum, una carta desactualizada o una posición mal introducida. Se contrasta con demoras visuales y con la sonda.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
  {
    id: 'py-car-12',
    enunciado: '¿Para qué sirve la rosa de los vientos de la carta?',
    opciones: [
      'Para medir y trazar rumbos y demoras',
      'Para medir la profundidad',
      'Para calcular la marea',
      'Para conocer la temperatura del agua',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La rosa de los vientos permite orientar y medir ángulos sobre la carta.',
      'Incorrecto. La profundidad se lee en las sondas.',
      'Incorrecto. La marea se calcula con tablas.',
      'Incorrecto. La temperatura no se mide con la rosa.',
    ],
    explicacion:
      'La rosa indica el norte verdadero y las graduaciones. Se usa con el transportador o las paralelas para llevar rumbos y demoras.',
    fuente: 'RD 875/2014, módulo de navegación de PY · UT4',
  },
]
