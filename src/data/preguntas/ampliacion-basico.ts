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
  {
    id: 'n1-x02',
    enunciado: '¿Qué mide el francobordo de un barco?',
    opciones: [
      'La altura desde la línea de flotación hasta la cubierta o la borda',
      'La longitud de proa a popa',
      'La profundidad desde la cubierta hasta la quilla',
      'La distancia entre los dos costados en el través',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El francobordo es la altura del costado que queda fuera del agua; cuanto mayor, más difícil es que entre agua.',
      'Incorrecto. Eso es la eslora.',
      'Incorrecto. Eso es la puntal o la altura de la bodega.',
      'Incorrecto. Eso es la manga.',
    ],
    explicacion:
      'Un francobordo generoso da más seguridad y más espacio, pero ofrece más superficie al viento.',
    fuente: 'Material propio basado en el RD 875/2014 · UT1',
  },
  {
    id: 'n1-x03',
    enunciado: 'Mirando el barco desde popa hacia proa, ¿cómo se llama el costado derecho?',
    opciones: ['Babor', 'Estribor', 'Amura', 'Aleta'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Babor es el costado izquierdo.',
      'Correcto. Estribor es el costado derecho mirando de popa a proa, el de la luz verde de noche.',
      'Incorrecto. La amura es la parte del costado próxima a la proa.',
      'Incorrecto. La aleta es la parte del costado próxima a la popa.',
    ],
    explicacion:
      'Truco: estribor es la banda derecha y de noche lleva la luz verde; babor lleva la roja.',
    fuente: 'Material propio basado en el RD 875/2014 · UT1',
  },
  {
    id: 'n1-x04',
    enunciado: 'La eslora de una embarcación es:',
    opciones: [
      'La anchura máxima del casco',
      'La distancia entre la proa y la popa',
      'La altura desde la quilla hasta la cubierta',
      'La profundidad del agua necesaria para navegar',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La anchura máxima es la manga.',
      'Correcto. La eslora es la longitud del barco de proa a popa y es la que fija las atribuciones de los títulos.',
      'Incorrecto. Esa altura es el puntal.',
      'Incorrecto. Esa profundidad es el calado.',
    ],
    explicacion:
      'La eslora se mide entre la perpendicular de proa y la de popa, y se expresa en metros en los papeles del barco.',
    fuente: 'Material propio basado en el RD 875/2014 · UT1',
  },
  {
    id: 'n1-x05',
    enunciado: 'El calado de un barco es:',
    opciones: [
      'La distancia vertical desde la flotación hasta la quilla',
      'La altura de la cubierta sobre el agua',
      'La longitud de la línea de flotación',
      'El peso total del barco cargado',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El calado es lo que el barco mete bajo el agua, y por eso condiciona por dónde puede pasar.',
      'Incorrecto. Eso es el francobordo.',
      'Incorrecto. La eslora de flotación es una longitud, no una profundidad.',
      'Incorrecto. El peso se llama desplazamiento.',
    ],
    explicacion:
      'En la carta, las sondas se comparan con tu calado. Si la sonda es menor que el calado, ese paso está cerrado.',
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
    id: 'a2-x03',
    enunciado: '¿Qué cabo impide que el barco se desplace hacia proa cuando está atracado?',
    opciones: ['Largo de proa', 'Esprín de proa', 'Través de popa', 'Largo de popa'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El largo de proa va hacia proa en el muelle y sujeta la proa, pero no impide que avance.',
      'Correcto. El esprín de proa sale de la proa hacia popa en el muelle y frena el movimiento del barco hacia proa.',
      'Incorrecto. El través de popa impide que el barco se separe del muelle.',
      'Incorrecto. El largo de popa sujeta la popa y evita que la proa se abra.',
    ],
    explicacion:
      'Los esprines trabajan en diagonal: el de proa frena el avance, el de popa frena el retroceso.',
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
    id: 'a2-x07',
    enunciado: '¿Para qué sirven las defensas de un barco?',
    opciones: [
      'Para proteger el casco de los golpes contra el muelle o contra otro barco',
      'Para frenar el barco en el atraque',
      'Para sujetar los cabos al noray',
      'Para tapar los desagües de la cubierta',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Las defensas son almohadillas que se cuelgan del costado para que el casco no roce ni golpee.',
      'Incorrecto. El barco se frena con el motor y los cabos; las defensas no frenan nada.',
      'Incorrecto. Los cabos se dan al noray o a la bita.',
      'Incorrecto. Los desagües se llaman imbornales y no se tapan.',
    ],
    explicacion:
      'Se ponen antes de llegar al muelle, a la altura del roce y bien sujetas, y se recogen al salir para que no arrastren.',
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
    id: 's3-x03',
    enunciado: 'Una bengala de mano con la fecha de caducidad pasada:',
    opciones: [
      'Se puede usar igual, porque solo es una recomendación',
      'No cuenta como material de seguridad y hay que sustituirla',
      'Se puede usar si se lanza de día',
      'Sirve como señal de socorro pero no como material obligatorio',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Las fechas no son una recomendación: el material caducado no es válido.',
      'Correcto. Una bengala caducada no está garantizada y no cuenta como material de seguridad; hay que reponerla.',
      'Incorrecto. La caducidad no depende de la hora a la que se use.',
      'Incorrecto. El material caducado no se considera material de seguridad en una inspección.',
    ],
    explicacion:
      'Las bengalas se revisan al empezar la temporada y se sustituyen antes de que caduquen, no el día que hacen falta.',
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
    id: 's3-x05',
    enunciado: '¿Qué es una radiobaliza EPIRB?',
    opciones: [
      'Un aparato que emite una alerta de socorro por satélite con la posición del barco',
      'Una radio portátil para hablar con el puerto',
      'Una boya que marca el lugar del fondeo',
      'Un reflector de radar para que te vean',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La EPIRB emite en 406 MHz y avisa por satélite a los servicios de salvamento, con la posición del barco.',
      'Incorrecto. Para hablar se usa la VHF.',
      'Incorrecto. Esa boya es el orinque o boyarín del ancla.',
      'Incorrecto. El reflector de radar es otra cosa y no emite alertas.',
    ],
    explicacion:
      'La radiobaliza se registra a nombre del barco y se activa sola al flotar o a mano. Se prueba solo siguiendo las instrucciones del fabricante.',
    fuente: 'Material propio basado en el RD 875/2014 · UT3',
  },
  {
    id: 's3-x06',
    enunciado: 'El aro salvavidas debe llevarse con:',
    opciones: [
      'Un cabo para poder lanzarlo y recuperarlo',
      'Una bengala atada',
      'Un ancla pequeña',
      'Nada: se lanza solo',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El aro se lanza con un cabo, para que la persona lo alcance y para poder recuperarlo.',
      'Incorrecto. Atar una bengala al aro es peligroso y no es lo reglamentario.',
      'Incorrecto. El aro no lleva ancla.',
      'Incorrecto. Sin cabo, el aro se pierde y la persona no puede agarrarse a él desde el barco.',
    ],
    explicacion:
      'Además del cabo, muchos aros llevan luz y silbato, que ayudan de noche y con mar.',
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
    id: 'l4-x01',
    enunciado: '¿Qué atribuciones tiene el título de Patrón de Embarcaciones de Recreo (PER)?',
    opciones: [
      'Hasta 8 metros y 5 millas de la costa',
      'Hasta 15 metros y 12 millas de la costa',
      'Hasta 24 metros y 150 millas de la costa',
      'Sin límite de eslora ni de distancia',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Esas son las atribuciones del PNB.',
      'Correcto. El PER permite mandar embarcaciones de hasta 15 metros y navegar hasta 12 millas de la costa.',
      'Incorrecto. Esas son las del Patrón de Yate.',
      'Incorrecto. Sin límite geográfico es el Capitán de Yate.',
    ],
    explicacion:
      'Las tres cifras del PER son 15 metros, 12 millas y navegación nocturna, además de motos náuticas sin límite de potencia.',
    fuente: 'Material propio basado en el RD 875/2014 · UT4',
  },
  {
    id: 'l4-x02',
    enunciado: 'El título de Patrón de Navegación Básica (PNB) permite:',
    opciones: [
      'Hasta 8 metros de eslora y 5 millas de puerto o abrigo',
      'Hasta 6 metros y 2 millas de puerto',
      'Hasta 15 metros y 12 millas de costa',
      'Navegar de noche sin límite',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El PNB llega a 8 metros de eslora y 5 millas de puerto o abrigo.',
      'Incorrecto. Esos límites son de la Licencia de Navegación.',
      'Incorrecto. Esos son del PER.',
      'Incorrecto. El PNB no habilita la navegación nocturna.',
    ],
    explicacion:
      'El PNB es el primer título con examen oficial. La Licencia de Navegación se obtiene con un curso, sin examen, y es más limitada.',
    fuente: 'Material propio basado en el RD 875/2014 · UT4',
  },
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
    id: 'l4-x04',
    enunciado: '¿Es obligatorio el seguro de responsabilidad civil para un barco de recreo?',
    opciones: [
      'Solo si se navega fuera de puerto',
      'Sí, es obligatorio para navegar',
      'Solo para barcos de más de 10 metros',
      'No, es una recomendación',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. También es obligatorio dentro de puerto y en aguas interiores.',
      'Correcto. El seguro de responsabilidad civil es obligatorio para las embarcaciones de recreo.',
      'Incorrecto. No depende de la eslora.',
      'Incorrecto. No es una recomendación: es una obligación legal.',
    ],
    explicacion:
      'El seguro cubre los daños que causes a terceros: otro barco, el muelle, una persona. Sin él, la sanción y el problema económico son dobles.',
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
  {
    id: 'l4-x07',
    enunciado: 'Si un tripulante resulta herido por una maniobra, ¿quién responde?',
    opciones: [
      'El patrón, que es el responsable de la seguridad a bordo',
      'El tripulante herido, siempre',
      'El fabricante del barco',
      'Nadie, si fue un accidente',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El patrón responde de la seguridad de la tripulación y del barco.',
      'Incorrecto. La culpa no se atribuye automáticamente al herido.',
      'Incorrecto. El fabricante no responde de una maniobra mal hecha.',
      'Incorrecto. Un accidente no exime de responsabilidad si hubo negligencia.',
    ],
    explicacion:
      'El patrón decide, organiza y responde. Por eso debe dar instrucciones claras antes de cada maniobra y comprobar que se cumplen.',
    fuente: 'Material propio basado en el RD 875/2014 · UT4',
  },
]
