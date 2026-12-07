import type { Pregunta } from './tipos'

export const ampliacionNomenclatura: Pregunta[] = [
  {
    id: 'n1-x01',
    enunciado: '¿Cómo se llama la parte del casco que queda por debajo de la línea de flotación?',
    opciones: ['Obra muerta', 'Obra viva', 'Francobordo', 'Borda'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La obra muerta es la parte del casco que queda por encima de la flotación.',
      'Correcto. La obra viva o carena es la parte sumergida del casco, la que se ve al varar el barco.',
      'Incorrecto. El francobordo es la altura entre la flotación y la cubierta.',
      'Incorrecto. La borda es el borde superior del costado.',
    ],
    explicacion:
      'Obra viva es lo que moja el agua; obra muerta, lo que queda fuera. Al limpiar el casco se limpia la obra viva.',
    fuente: 'Material propio basado en el RD 875/2014 · UT1',
  },
]

export const ampliacionAmarre: Pregunta[] = [
  {
    id: 'a2-x01',
    enunciado: '¿Para qué sirve el nudo de as de guía?',
    opciones: [
      'Para unir dos cabos de distinto grosor',
      'Para hacer una gaza fija en el extremo de un cabo, que no se corre',
      'Para acortar un cabo sin cortarlo',
      'Para sujetar un cabo a un noray y soltarlo rápido',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Para unir dos cabos se usa la vuelta de escota o el nudo plano.',
      'Correcto. El as de guía forma una gaza fija en el extremo y no se corre; se usa para pasar un cabo por un anillo o para amarrar a un palo.',
      'Incorrecto. Para acortar se hace un acortamiento o un nudo de ocho.',
      'Incorrecto. Para el noray se da una vuelta y dos cotes, no un as de guía.',
    ],
    explicacion:
      'El as de guía aguanta bien y se deshace fácil. Es el nudo más usado a bordo después de la vuelta al noray.',
    fuente: 'Material propio basado en el RD 875/2014 · UT2',
  },
  {
    id: 'a2-x02',
    enunciado: '¿Qué es un noray?',
    opciones: [
      'Un cabo fino que se lanza al muelle',
      'Un poste del muelle donde se dan las vueltas de los cabos',
      'La pieza donde se hace firme un cabo en el palo',
      'La defensa que se cuelga del costado',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El cabo que se lanza al muelle es el menestral o el cabo guía.',
      'Correcto. El noray es el poste, normalmente de hierro, donde se amarran los cabos del barco en el muelle.',
      'Incorrecto. La pieza del palo es la cornamusa.',
      'Incorrecto. La defensa es la almohadilla que protege el casco.',
    ],
    explicacion:
      'En el noray se da una vuelta, un cote y una vuelta cruzada, para que el cabo aguante y se pueda soltar con facilidad.',
    fuente: 'Material propio basado en el RD 875/2014 · UT2',
  },
  {
    id: 'a2-x04',
    enunciado: 'Al fondear, ¿qué longitud de cabo o cadena se debe largar?',
    opciones: [
      'La misma que la profundidad',
      'Entre tres y cinco veces la profundidad con cadena; con cabo, más',
      'La mitad de la profundidad',
      'Diez veces la profundidad, siempre',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Con la misma longitud que el fondo, el ancla no trabaja y garrea con facilidad.',
      'Correcto. Con cadena se larga del orden de tres a cinco veces la profundidad de fondeo; con cabo, de cinco a siete. Con mal tiempo, más.',
      'Incorrecto. Es demasiado poco para que el ancla agarre.',
      'Incorrecto. Diez veces no es una regla fija: depende del viento, la corriente, el fondo y el equipo.',
    ],
    explicacion:
      'La relación clásica es 3 a 1 con cadena y 5 a 1 con cabo en buen tiempo, y más si hay viento. La profundidad de fondeo incluye la sonda y la altura de salida de la línea.',
    fuente: 'Material propio basado en el RD 875/2014 · UT2',
  },
  {
    id: 'a2-x05',
    enunciado: '¿Qué significa que un ancla «garrea»?',
    opciones: [
      'Que se ha enganchado en una roca y no se puede levar',
      'Que se arrastra por el fondo porque no agarra',
      'Que está a pique, justo debajo del barco',
      'Que ha perdido las uñas',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Enganchada es lo contrario: el ancla sujeta demasiado y no se puede levar.',
      'Correcto. Garrear es arrastrarse por el fondo sin agarrar, y el barco se va a la deriva sin que el ancla lo sujete.',
      'Incorrecto. A pique es una posición de la línea, no que el ancla se arrastre.',
      'Incorrecto. Las uñas no se pierden: el ancla se dobla o se engancha, pero no pierde las uñas.',
    ],
    explicacion:
      'Para comprobar que no garrea, da atrás despacio y mira una referencia en tierra: si el barco se mueve, el ancla no ha agarrado.',
    fuente: 'Material propio basado en el RD 875/2014 · UT2',
  },
  {
    id: 'a2-x06',
    enunciado: '¿Cómo se da correctamente un cabo a una cornamusa?',
    opciones: [
      'Con una sola vuelta, para poder soltarlo rápido',
      'Con una vuelta, un cote y una vuelta cruzada en ocho',
      'Con un nudo fijo y una gaza',
      'Con dos vueltas y un as de guía',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Una sola vuelta se corre con la tensión y el cabo se va.',
      'Correcto. La vuelta, el cote y la vuelta cruzada en ocho sujetan sin correrse y se sueltan rápido.',
      'Incorrecto. Un nudo fijo en la cornamusa se agarrota y cuesta deshacerlo.',
      'Incorrecto. El as de guía no es para una cornamusa.',
    ],
    explicacion:
      'La vuelta cruzada en ocho reparte la tensión y evita que el cabo se corra. Siempre se deja un chicote suficiente para trabajar.',
    fuente: 'Material propio basado en el RD 875/2014 · UT2',
  },
  {
    id: 'a2-x08',
    enunciado: 'En un fondeo con mal tiempo, ¿qué es lo primero que hay que vigilar?',
    opciones: [
      'Que el ancla no garree y el barco no se acerque a la costa',
      'Que las velas estén recogidas',
      'Que el motor esté frío',
      'Que la radio esté apagada para ahorrar batería',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Con viento fuerte el ancla puede garrear y el barco acercarse a la costa o a otro barco: hay que vigilar la posición.',
      'Incorrecto. Las velas se recogen antes, pero no es lo que se vigila durante el temporal.',
      'Incorrecto. El motor debe estar listo para arrancar, no frío por norma.',
      'Incorrecto. La radio se deja encendida en el canal 16: es la vía de socorro.',
    ],
    explicacion:
      'Con mal tiempo se larga más cabo, se deja el motor listo y se hace guardia. Si el ancla garrea de noche, hay que levar y volver a fondear o salir a mar abierto.',
    fuente: 'Material propio basado en el RD 875/2014 · UT2',
  },
]

export const ampliacionSeguridad: Pregunta[] = [
  {
    id: 's3-x01',
    enunciado: '¿Cuántos chalecos salvavidas debe llevar una embarcación de recreo?',
    opciones: [
      'Uno por cada persona a bordo, del tamaño adecuado',
      'Dos en total, para toda la tripulación',
      'Solo para los niños',
      'Uno por cada dos personas',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Debe haber un chaleco por persona, homologado y del tamaño de cada uno, incluidos los niños.',
      'Incorrecto. Dos no cubren a una tripulación de cuatro o cinco personas.',
      'Incorrecto. Los adultos también caen al agua y también necesitan chaleco.',
      'Incorrecto. Un chaleco para dos personas no sirve para ninguna de las dos.',
    ],
    explicacion:
      'El chaleco se elige por peso y talla, y se ajusta bien. Uno grande que se sale por la cabeza no salva.',
    fuente: 'Material propio basado en el RD 875/2014 · UT3',
  },
  {
    id: 's3-x02',
    enunciado: '¿Qué caracteriza a la zona de navegación 7?',
    opciones: [
      'Es la de aguas protegidas: puertos, rías, bahías y aguas interiores',
      'Es la que permite navegar sin límite',
      'Es la que llega hasta 12 millas de la costa',
      'Es la reservada a embarcaciones profesionales',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La zona 7 son aguas protegidas, donde el material de seguridad exigido es el mínimo.',
      'Incorrecto. Sin límite es la zona 1.',
      'Incorrecto. Hasta 12 millas es la zona 4.',
      'Incorrecto. Las zonas de recreo no son para profesionales.',
    ],
    explicacion:
      'Cuanto menor es el número de zona, más lejos se navega y más material se exige. La 7 es la más cercana a puerto.',
    fuente: 'Material propio basado en el RD 875/2014 · UT3',
  },
  {
    id: 's3-x04',
    enunciado: 'Se declara un incendio en la zona del motor, con gasóleo ardiendo. ¿Qué se usa?',
    opciones: [
      'Agua a presión',
      'Extintor de polvo ABC, nunca agua',
      'Una manta mojada sobre el combustible',
      'Arena del fondo del mar',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El agua no apaga el gasóleo: lo enfría por un lado y lo extiende por otro.',
      'Correcto. El polvo ABC sofoca el fuego de líquidos. El agua extendería el combustible ardiendo.',
      'Incorrecto. Una manta mojada no es un medio adecuado para un fuego de combustible.',
      'Incorrecto. La arena no es un medio de extinción a bordo.',
    ],
    explicacion:
      'Primero se corta el combustible y la corriente, y después se ataca el fuego con polvo ABC apuntando a la base de las llamas.',
    fuente: 'Material propio basado en el RD 875/2014 · UT3',
  },
  {
    id: 's3-x07',
    enunciado: 'La licencia de estación de barco sirve para:',
    opciones: [
      'Usar legalmente la radio VHF a bordo',
      'Permitir la navegación nocturna',
      'Acreditar que el barco es seguro',
      'Pagar menos tasas en el puerto',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Es la autorización administrativa para tener y usar la estación de radio del barco.',
      'Incorrecto. La navegación nocturna depende del título del patrón.',
      'Incorrecto. Eso lo acredita el certificado de navegabilidad.',
      'Incorrecto. No tiene nada que ver con tasas portuarias.',
    ],
    explicacion:
      'Sin licencia de estación de barco no se puede usar la VHF. Se solicita a Telecomunicaciones y va asociada al equipo y al MMSI.',
    fuente: 'Material propio basado en el RD 875/2014 · UT3',
  },
  {
    id: 's3-x08',
    enunciado: 'Antes de arrancar el motor, ¿qué se comprueba en relación con las personas?',
    opciones: [
      'Que nadie esté en el agua cerca de la hélice',
      'Que todos estén sentados en popa',
      'Que la radio esté apagada',
      'Que las velas estén izadas',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Antes de arrancar hay que asegurarse de que no hay nadie en el agua ni nadie trabajando cerca de la hélice.',
      'Incorrecto. No es una norma de seguridad al arrancar.',
      'Incorrecto. La radio puede estar encendida; lo que importa es la hélice.',
      'Incorrecto. Izar las velas antes de arrancar no tiene relación con la seguridad en ese momento.',
    ],
    explicacion:
      'La hélice no se ve y gira sin avisar. Se comprueba el agua alrededor y se avisa en voz alta antes de arrancar.',
    fuente: 'Material propio basado en el RD 875/2014 · UT3',
  },
]

export const ampliacionLegislacion: Pregunta[] = [
  {
    id: 'l4-x03',
    enunciado: '¿Qué título permite navegar sin límite geográfico?',
    opciones: ['Patrón de Yate', 'Capitán de Yate', 'PER', 'PNB'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El Patrón de Yate llega hasta 150 millas de la costa.',
      'Correcto. El Capitán de Yate no tiene límite geográfico, con eslora máxima de 24 metros.',
      'Incorrecto. El PER llega a 12 millas.',
      'Incorrecto. El PNB llega a 5 millas de puerto o abrigo.',
    ],
    explicacion:
      'Capitán de Yate es el nivel más alto de la náutica de recreo. No confundas «sin límite geográfico» con «sin límite de eslora»: la eslora máxima son 24 metros.',
    fuente: 'Material propio basado en el RD 875/2014 · UT4',
  },
  {
    id: 'l4-x05',
    enunciado: '¿Qué documento acredita que el barco está registrado y puede navegar?',
    opciones: [
      'El certificado de navegabilidad o de matriculación',
      'El título del patrón',
      'La licencia de estación de barco',
      'El recibo del amarre',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El certificado de navegabilidad o de matriculación acredita que el barco está registrado y en condiciones de navegar.',
      'Incorrecto. El título acredita al patrón, no al barco.',
      'Incorrecto. La licencia de estación es solo para la radio.',
      'Incorrecto. El recibo del amarre no acredita nada del barco.',
    ],
    explicacion:
      'A bordo van los papeles del barco y los del patrón. Si falta el certificado, el barco no está en regla aunque el patrón tenga título.',
    fuente: 'Material propio basado en el RD 875/2014 · UT4',
  },
  {
    id: 'l4-x06',
    enunciado: '¿Qué edad mínima se exige para obtener el PNB o el PER?',
    opciones: ['16 años', '18 años', '21 años', 'No hay edad mínima'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Los 16 años son la edad mínima de la Licencia de Navegación, con autorización.',
      'Correcto. Para el PNB y los títulos superiores se exigen 18 años.',
      'Incorrecto. No se exigen 21 años para la náutica de recreo.',
      'Incorrecto. Sí hay edad mínima.',
    ],
    explicacion:
      'La edad se acredita con el DNI y se comprueba al presentar la documentación del título, no solo en el examen.',
    fuente: 'Material propio basado en el RD 875/2014 · UT4',
  },
]
