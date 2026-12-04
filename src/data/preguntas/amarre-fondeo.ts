import type { Pregunta } from './tipos'

export const preguntasAmarreFondeo: Pregunta[] = [
  {
    id: 'a2-1',
    enunciado: '¿Qué es el orinque de un ancla?',
    opciones: [
      'El cabo que une el ancla con el molinete',
      'Un cabo con una boya amarrado a la cruz del ancla, para saber dónde está fondeada',
      'El cabo que sujeta el barco al noray',
      'La cadena que hace de línea de fondeo',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La línea de fondeo es la que une el ancla con el barco; el orinque es otra cosa.',
      'Correcto. El orinque se amarra a la cruz del ancla y lleva una boya o boyarín en superficie, que señala dónde está el ancla.',
      'Incorrecto. Ese es un cabo de amarre, no de fondeo.',
      'Incorrecto. La cadena puede formar parte de la línea de fondeo, pero no es el orinque.',
    ],
    explicacion:
      'El orinque sirve para dos cosas: saber dónde está el ancla y poder largarla si se engancha. Se amarra siempre a la cruz, nunca a las uñas.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT2',
  },
  {
    id: 'a2-2',
    enunciado:
      'Antes de iniciar el fondeo, ¿cómo debe quedar el molinete para que el ancla quede a la pendura y se pueda controlar la salida de la cadena?',
    opciones: [
      'Embragado y sin freno, para que la cadena caiga libre',
      'Desembragado y sin freno, para que caiga por su peso',
      'Con el freno aplicado y desembragado',
      'Embragado y con el freno aplicado',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. Con el molinete embragado y sin freno la cadena se iría sola y sin control.',
      'Incorrecto. Sin freno no hay forma de sujetar el ancla a la pendura.',
      'Correcto. Con el freno puesto y el molinete desembragado, el ancla aguanta colgando y el freno regula la salida de la cadena.',
      'Incorrecto. Embragado no se puede dar salida progresiva con el freno.',
    ],
    explicacion:
      'El embrague conecta el molinete con el barbotén; el freno lo frena. Para fondear se desembraga y se controla con el freno.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT2',
  },
  {
    id: 'a2-3',
    enunciado: '¿Qué significa que la línea de fondeo está «a pique»?',
    opciones: [
      'Que el ancla se ha quedado enganchada en el fondo',
      'Que el ancla está apoyada en el fondo y el barco se ha desplazado',
      'Que la línea está vertical y tensa sobre el ancla, con el barco justo encima',
      'Que se ha filado toda la línea disponible',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. Enganchada es otra cosa: el ancla no puede salir.',
      'Incorrecto. Esa es la posición normal de fondeado, con la línea tumbada, no a pique.',
      'Correcto. A pique describe la línea vertical y tensa, con el barco encima del ancla. Es la posición a la que se lleva el ancla para arrancarla del fondo.',
      'Incorrecto. Filada entera no es estar a pique.',
    ],
    explicacion:
      'No confundas «a pique» con «tocando el fondo». A pique habla de cómo está la línea, no de dónde está el ancla.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT2',
  },
  {
    id: 'a2-4',
    enunciado:
      'Un cabo sale de la proa del barco y va hacia popa sobre el muelle. ¿Cómo se llama y qué impide?',
    opciones: [
      'Largo de proa; impide que la popa se abra',
      'Esprín de proa; impide que el barco avance',
      'Esprín de popa; impide que el barco retroceda',
      'Través de proa; impide que el barco se separe del muelle',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El largo de proa va de proa hacia proa en el muelle.',
      'Correcto. El esprín de proa sale de proa y va hacia popa; al estar tenso, impide que el barco se desplace hacia proa.',
      'Incorrecto. El esprín de popa sale de popa y va hacia proa.',
      'Incorrecto. El través sale del costado, perpendicular al muelle.',
    ],
    explicacion:
      'Regla fácil: el esprín sale de un extremo y va hacia el otro lado del muelle. Esprín de proa frena el avance; esprín de popa frena el retroceso.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT2',
  },
  {
    id: 'a2-5',
    enunciado: '¿Para qué se usa el nudo de as de guía?',
    opciones: [
      'Para unir dos cabos del mismo grosor',
      'Para hacer una gaza firme en el extremo de un cabo, que no se corre',
      'Para amarrar un cabo a un poste con dos cotes',
      'Para sujetar el ancla al molinete',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Para unir cabos del mismo grosor está el nudo llano.',
      'Correcto. El as de guía forma una gaza que aguanta la tensión y se deshace con facilidad.',
      'Incorrecto. Eso es el ballestrinque.',
      'Incorrecto. El ancla se une con un grillete, no con un as de guía.',
    ],
    explicacion:
      'El as de guía es el nudo más útil a bordo: sirve para pasar un cabo por una anilla, para izar a una persona o para hacer firme un cabo en un noray.',
    fuente: 'RD 875/2014, UT2',
  },
  {
    id: 'a2-6',
    enunciado: 'El nudo que se hace con dos cotes cruzados y sirve para amarrar un cabo a un poste es el:',
    opciones: ['As de guía', 'Ballestrinque', 'Nudo de escota', 'Nudo llano'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El as de guía hace una gaza en el extremo del cabo.',
      'Correcto. El ballestrinque se hace con dos cotes cruzados alrededor del poste o la barandilla.',
      'Incorrecto. El nudo de escota une dos cabos de distinto grosor.',
      'Incorrecto. El nudo llano une dos cabos del mismo grosor y se corre si trabaja.',
    ],
    explicacion:
      'El ballestrinque aguanta bien si hay tensión constante, pero se afloja si la carga cambia de golpe. En un noray se dan vueltas y se hace firme con un cote.',
    fuente: 'RD 875/2014, UT2',
  },
  {
    id: 'a2-7',
    enunciado: '¿Qué nudo se utiliza para unir dos cabos de distinto grosor?',
    opciones: ['As de guía', 'Nudo llano', 'Nudo de escota', 'Ballestrinque'],
    correcta: 2,
    explicaciones: [
      'Incorrecto. El as de guía no une cabos.',
      'Incorrecto. El nudo llano une cabos del mismo grosor y puede correrse.',
      'Correcto. El nudo de escota une cabos de distinto grosor y se deshace con facilidad.',
      'Incorrecto. El ballestrinque amarra a un poste.',
    ],
    explicacion:
      'Si los cabos son muy distintos, mejor unir por seno con dos medios nudos o usar un grillete. El nudo de escota es el recurso rápido.',
    fuente: 'RD 875/2014, UT2',
  },
  {
    id: 'a2-8',
    enunciado:
      'Fondeas con cabo en un fondo de arena, con buen tiempo. ¿Cuánta línea conviene filar, como referencia?',
    opciones: [
      'La misma longitud que la profundidad de fondeo',
      'El doble de la profundidad de fondeo',
      'Entre cinco y siete veces la profundidad de fondeo',
      'Cien metros, sea cual sea la profundidad',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. Con esa longitud el ancla trabajaría en vertical y garrearía.',
      'Incorrecto. Es poco para un cabo, que no tiene el peso de la cadena.',
      'Correcto. Con cabo se fila del orden de cinco a siete veces la profundidad de fondeo; con cadena, de tres a cinco. Con mal tiempo, más.',
      'Incorrecto. La cantidad depende de la profundidad y de las condiciones, no de una cifra fija.',
    ],
    explicacion:
      'La profundidad de fondeo es la sonda más la altura del punto de salida de la línea sobre el agua. La línea debe quedar tumbada para que el ancla trabaje horizontalmente. Cuanto más viento, más línea y más espacio para girar.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT2',
  },
  {
    id: 'a2-9',
    enunciado: 'Al levar el ancla, decimos que sale «clara y libre» cuando:',
    opciones: [
      'Sale del agua sin enganches, sin cabos ni algas',
      'Sale con la cadena vertical y tensa',
      'Sale arrastrando el fondo',
      'Se queda en el fondo y el barco se va',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Clara y libre significa que el ancla sube limpia, sin nada enganchado.',
      'Incorrecto. Eso describe la posición a pique.',
      'Incorrecto. Arrastrar el ancla es garrear, y es un fallo de fondeo.',
      'Incorrecto. Eso sería perder el ancla.',
    ],
    explicacion:
      'Si el ancla no sale clara, puede traer basura o un cabo de otro barco. Hay que limpiarla antes de guardarla.',
    fuente: 'RD 875/2014, UT2',
  },
  {
    id: 'a2-10',
    enunciado: '¿Para qué sirven las defensas?',
    opciones: [
      'Para aumentar la estabilidad del barco en navegación',
      'Para proteger el casco del roce con el muelle o con otro barco',
      'Para sujetar los cabos a los norays',
      'Para frenar el barco al atracar',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Las defensas no cambian la estabilidad; solo protegen el casco.',
      'Correcto. Se cuelgan del costado y absorben el golpe y el roce contra el muelle o contra otra embarcación.',
      'Incorrecto. Para eso están los cabos y los norays.',
      'Incorrecto. El barco se frena con la máquina y los cabos, no con las defensas.',
    ],
    explicacion:
      'En el examen también aparece como «defensas o balones». Se colocan antes de atracar y en el punto donde el casco va a tocar.',
    fuente: 'RD 875/2014, UT2',
  },
]
