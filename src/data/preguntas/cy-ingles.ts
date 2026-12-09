import type { Pregunta } from './tipos'

export const preguntasCyIngles: Pregunta[] = [
  {
    id: 'cy-ing-01',
    enunciado: 'In nautical English, what does «port» mean?',
    opciones: ['Babor', 'Estribor', 'Proa', 'Popa'],
    correcta: 0,
    explicaciones: [
      'Correcto. «Port» es babor; «starboard» es estribor.',
      'Incorrecto. Estribor es «starboard».',
      'Incorrecto. Proa es «bow».',
      'Incorrecto. Popa es «stern».',
    ],
    explicacion:
      'Una traducción literal de «port» como puerto puede cambiar una orden de maniobra. En náutica, «port» es el costado izquierdo.',
    fuente: 'OMI, SMCP · RD 875/2014, módulo genérico de CY · UT2',
  },
  {
    id: 'cy-ing-02',
    enunciado: 'Which message means grave and imminent danger?',
    opciones: ['Mayday', 'Pan-pan', 'Sécurité', 'Over'],
    correcta: 0,
    explicaciones: [
      'Correcto. «Mayday» se usa para peligro grave e inminente.',
      'Incorrecto. «Pan-pan» indica urgencia.',
      'Incorrecto. «Sécurité» es un aviso de seguridad.',
      'Incorrecto. «Over» indica el final del turno de palabra.',
    ],
    explicacion:
      'La señal se repite tres veces y se da la identidad, la posición y la naturaleza del peligro. Es la máxima prioridad en el canal 16.',
    fuente: 'OMI, SMCP · RD 875/2014, anexo IV',
  },
  {
    id: 'cy-ing-03',
    enunciado: 'What is the English word for «calado»?',
    opciones: ['Draught', 'Beam', 'Heading', 'Bearing'],
    correcta: 0,
    explicaciones: [
      'Correcto. «Draught» (o «draft») es el calado.',
      'Incorrecto. «Beam» es la manga.',
      'Incorrecto. «Heading» es el rumbo.',
      'Incorrecto. «Bearing» es la demora.',
    ],
    explicacion:
      'En los avisos de puerto se indica el calado máximo permitido. Confundirlo con la manga puede dejar el barco fuera de la entrada.',
    fuente: 'OMI, SMCP · RD 875/2014, módulo genérico de CY · UT2',
  },
  {
    id: 'cy-ing-04',
    enunciado: 'What does «starboard» mean?',
    opciones: ['Estribor', 'Babor', 'Proa', 'Popa'],
    correcta: 0,
    explicaciones: [
      'Correcto. «Starboard» es estribor.',
      'Incorrecto. Babor es «port».',
      'Incorrecto. Proa es «bow».',
      'Incorrecto. Popa es «stern».',
    ],
    explicacion:
      'Las luces de estribor son verdes y las de babor rojas. La palabra «starboard» aparece en las reglas de rumbo del RIPA.',
    fuente: 'OMI, SMCP · RD 875/2014, módulo genérico de CY · UT2',
  },
  {
    id: 'cy-ing-05',
    enunciado: 'Which phrase asks for a repetition on the radio?',
    opciones: ['Say again', 'Stand by', 'Over and out', 'Make fast'],
    correcta: 0,
    explicaciones: [
      'Correcto. «Say again» pide que se repita el mensaje.',
      'Incorrecto. «Stand by» pide esperar.',
      'Incorrecto. «Over and out» cierra la comunicación.',
      'Incorrecto. «Make fast» significa amarrar.',
    ],
    explicacion:
      'Las frases normalizadas evitan ambigüedades. «Say again» se usa en lugar de repetir la pregunta de forma improvisada.',
    fuente: 'OMI, SMCP · RD 875/2014, módulo genérico de CY · UT2',
  },
  {
    id: 'cy-ing-06',
    enunciado: 'What is a «gale warning»?',
    opciones: ['Un aviso de temporal', 'Un aviso de niebla', 'Una carta náutica', 'Una práctica de vela'],
    correcta: 0,
    explicaciones: [
      'Correcto. «Gale warning» es un aviso de temporal.',
      'Incorrecto. La niebla es «fog».',
      'Incorrecto. La carta es «chart».',
      'Incorrecto. La práctica de vela es «sailing practice».',
    ],
    explicacion:
      'Los avisos de temporal se emiten por radio y por los servicios meteorológicos. Hay que revisarlos antes de salir.',
    fuente: 'OMI, SMCP · RD 875/2014, módulo genérico de CY · UT2',
  },
  {
    id: 'cy-ing-07',
    enunciado: 'What does «moor the vessel alongside» mean?',
    opciones: ['Atracar el barco de costado al muelle', 'Fondear el barco', 'Remolcar el barco', 'Varar el barco'],
    correcta: 0,
    explicaciones: [
      'Correcto. «Moor alongside» es atracar de costado.',
      'Incorrecto. Fondear es «anchor».',
      'Incorrecto. Remolcar es «tow».',
      'Incorrecto. Varar es «beach» o «run aground».',
    ],
    explicacion:
      'En las instrucciones de puerto se distingue entre atracar de costado, de punta y fondear. La orden debe entenderse sin dudas.',
    fuente: 'OMI, SMCP · RD 875/2014, módulo genérico de CY · UT2',
  },
  {
    id: 'cy-ing-08',
    enunciado: 'Which document lists the people on board?',
    opciones: ['The crew list', 'The logbook', 'The insurance policy', 'The chart'],
    correcta: 0,
    explicaciones: [
      'Correcto. La «crew list» es la lista de tripulantes.',
      'Incorrecto. El «logbook» es el cuaderno de bitácora.',
      'Incorrecto. La «insurance policy» es la póliza de seguro.',
      'Incorrecto. La «chart» es la carta náutica.',
    ],
    explicacion:
      'La lista de tripulantes se presenta a las autoridades del puerto. Debe coincidir con las personas que van a bordo.',
    fuente: 'OMI, SMCP · RD 875/2014, módulo genérico de CY · UT2',
  },
  {
    id: 'cy-ing-09',
    enunciado: 'What is the difference between «heading» and «bearing»?',
    opciones: [
      'Heading es el rumbo del barco; bearing es la demora a un objeto',
      'Son sinónimos exactos',
      'Heading es la distancia; bearing es la velocidad',
      'Heading es la marea; bearing es el viento',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El «heading» es la dirección de la proa; el «bearing» es la dirección a un objeto.',
      'Incorrecto. No son sinónimos.',
      'Incorrecto. Ninguno de los dos es una distancia o velocidad.',
      'Incorrecto. No son fenómenos meteorológicos.',
    ],
    explicacion:
      'En una llamada de socorro se pide el «heading» del barco y la «bearing» del objeto o del peligro. La diferencia es importante.',
    fuente: 'OMI, SMCP · RD 875/2014, módulo genérico de CY · UT2',
  },
  {
    id: 'cy-ing-10',
    enunciado: 'What does «over» mean at the end of a radio message?',
    opciones: [
      'Que se espera respuesta',
      'Que la comunicación ha terminado para siempre',
      'Que hay peligro grave',
      'Que se debe cambiar de canal',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. «Over» indica que el turno de palabra pasa al otro y se espera respuesta.',
      'Incorrecto. Para terminar se usa «out».',
      'Incorrecto. El peligro grave se anuncia con «mayday».',
      'Incorrecto. Cambiar de canal se indica de otra forma.',
    ],
    explicacion:
      '«Over» y «out» no se usan juntos en la misma frase. «Over» pide respuesta; «out» cierra la comunicación.',
    fuente: 'OMI, SMCP · RD 875/2014, anexo IV',
  },
  {
    id: 'cy-ing-11',
    enunciado: 'What is «sécurité» used for?',
    opciones: [
      'Para un aviso de seguridad o meteorológico',
      'Para un peligro grave e inminente',
      'Para una urgencia médica',
      'Para una llamada de rutina',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. «Sécurité» anuncia un aviso de seguridad, por ejemplo meteorológico o de navegación.',
      'Incorrecto. El peligro grave usa «mayday».',
      'Incorrecto. La urgencia usa «pan-pan».',
      'Incorrecto. La rutina no usa esta señal.',
    ],
    explicacion:
      'La señal se repite tres veces y se transmite en el canal 16. Después se pasa al canal de trabajo para dar el aviso.',
    fuente: 'OMI, SMCP · RD 875/2014, anexo IV',
  },
  {
    id: 'cy-ing-12',
    enunciado: 'What does «I require a pilot» mean?',
    opciones: ['Necesito un práctico', 'Necesito combustible', 'Necesito un remolque', 'Necesito un amarre'],
    correcta: 0,
    explicaciones: [
      'Correcto. «Pilot» es el práctico del puerto.',
      'Incorrecto. Combustible es «fuel».',
      'Incorrecto. Remolque es «tow».',
      'Incorrecto. Amarre es «berth» o «mooring».',
    ],
    explicacion:
      'En puertos con practicaje obligatorio se solicita el práctico por radio antes de entrar. La frase forma parte de las comunicaciones portuarias.',
    fuente: 'OMI, SMCP · RD 875/2014, módulo genérico de CY · UT2',
  },
]
