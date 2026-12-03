import type { Pregunta } from './tipos'

export const preguntasBalizamiento: Pregunta[] = [
  {
    id: 'b5-1',
    enunciado: 'En la Región de Balizamiento A, una marca lateral de canal principal a babor es de color:',
    opciones: ['Verde', 'Blanca', 'Roja', 'Amarilla'],
    correcta: 2,
    explicaciones: [
      'Incorrecto. El verde corresponde a estribor en la Región A.',
      'Incorrecto. El blanco es de las marcas de aguas navegables y de peligro aislado.',
      'Correcto. En la Región A las marcas de babor son rojas, con forma de cilindro o boya y luz roja.',
      'Incorrecto. El amarillo identifica las marcas especiales.',
    ],
    explicacion:
      'En la Región A, entrando a puerto: rojo a babor, verde a estribor. Si vienes de vuelta, la interpretación se invierte.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT5',
  },
  {
    id: 'b5-2',
    enunciado: 'La marca de tope de una marca cardinal Sur es:',
    opciones: [
      'Dos conos negros con los vértices hacia arriba',
      'Dos conos negros con los vértices hacia abajo',
      'Dos conos negros opuestos por sus vértices',
      'Dos conos negros opuestos por sus bases',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Los vértices hacia arriba indican cardinal Norte.',
      'Correcto. Los dos vértices hacia abajo apuntan al sur: es la cardinal Sur.',
      'Incorrecto. Opuestos por los vértices es la cardinal Oeste, que parece una copa.',
      'Incorrecto. Opuestos por las bases es la cardinal Este, que parece un rombo.',
    ],
    explicacion:
      'Truco: los conos apuntan hacia donde está el agua navegable. Si apuntan abajo, el agua está al sur de la marca.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT5',
  },
  {
    id: 'b5-3',
    enunciado: 'La marca cardinal Este indica aguas navegables en su cuadrante Este y su luz es:',
    opciones: [
      'Nueve centelleos cada 10 o 15 segundos',
      'Tres centelleos, en grupo, cada 5 o 10 segundos',
      'Seis centelleos más un destello largo cada 10 o 15 segundos',
      'Dos destellos blancos cada 5 segundos',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Los nueve centelleos son de la cardinal Oeste.',
      'Correcto. La cardinal Este emite grupos de tres centelleos: VQ(3) cada 5 s o Q(3) cada 10 s, como las tres de un reloj.',
      'Incorrecto. Seis centelleos más uno largo es la cardinal Sur.',
      'Incorrecto. Dos destellos es la marca de peligro aislado.',
    ],
    explicacion:
      'El número de destellos coincide con la posición en el reloj: 3 en el Este, 6 en el Sur, 9 en el Oeste. La Norte no tiene grupo: centellea sin parar.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT5',
  },
  {
    id: 'b5-4',
    enunciado: 'La luz de las marcas de aguas navegables, cuando la tienen, es:',
    opciones: [
      'Amarilla, en grupos de dos destellos',
      'Blanca, en grupos de dos destellos',
      'Blanca, isofase, con ocultaciones, con un destello largo cada 10 segundos o con la letra A del morse',
      'Roja, con ocultación simple',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. El amarillo es de las marcas especiales.',
      'Incorrecto. Dos destellos blancos identifican el peligro aislado.',
      'Correcto. Las aguas navegables llevan luz blanca con ritmos de seguridad: isofase, ocultaciones, destello largo o Morse «A».',
      'Incorrecto. La luz roja es de las marcas laterales de babor.',
    ],
    explicacion:
      'Son marcas de franjas verticales rojas y blancas, con una esfera roja en la punta. Señalan el centro del canal o la entrada a puerto.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT5',
  },
  {
    id: 'b5-5',
    enunciado: 'El ritmo de la luz de una marca cardinal Sur es:',
    opciones: [
      'Nueve centelleos rápidos cada 10 o 15 segundos',
      'Tres centelleos cada 5 o 10 segundos',
      'Seis centelleos más un destello largo, cada 10 o 15 segundos',
      'Dos destellos cada 5 segundos',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. Los nueve centelleos son de la cardinal Oeste.',
      'Incorrecto. Los tres centelleos son de la cardinal Este.',
      'Correcto. La Sur emite seis centelleos y un destello largo: Q(6)+LFl cada 15 s o VQ(6)+LFl cada 10 s.',
      'Incorrecto. Dos destellos es el peligro aislado.',
    ],
    explicacion:
      'El destello largo permite distinguirla de noche sin dudar. Seis destellos y uno largo: Sur.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT5',
  },
  {
    id: 'b5-6',
    enunciado: 'Una marca con dos esferas negras en la punta y bandas rojas y negras señala:',
    opciones: [
      'Aguas navegables',
      'Un peligro aislado',
      'Una marca especial',
      'Una marca cardinal',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Las aguas navegables llevan una esfera roja sobre franjas verticales.',
      'Correcto. El peligro aislado es negro con una o varias bandas rojas y dos esferas negras; su luz es blanca de dos destellos.',
      'Incorrecto. La marca especial es amarilla con un aspa.',
      'Incorrecto. Las cardinales llevan dos conos, no esferas.',
    ],
    explicacion:
      'El peligro aislado marca un obstáculo pequeño con agua navegable alrededor. Se puede pasar por cualquier lado, pero con cuidado.',
    fuente: 'RD 875/2014, UT5',
  },
  {
    id: 'b5-7',
    enunciado: '¿Qué marca es amarilla, con una cruz o aspa en la punta y luz amarilla?',
    opciones: ['Cardinal Norte', 'Marca especial', 'Peligro aislado', 'Aguas navegables'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La cardinal Norte es negra y amarilla, con dos conos hacia arriba.',
      'Correcto. La marca especial es amarilla, con aspa en la punta y luz amarilla. Señala zonas, boyas de amarre, tuberías o actividades.',
      'Incorrecto. El peligro aislado es negro y rojo, con dos esferas.',
      'Incorrecto. Las aguas navegables son rojas y blancas.',
    ],
    explicacion:
      'La marca especial no indica un canal ni un peligro: informa. Puede señalar una zona de baño, una toma de agua o un campo de boyas.',
    fuente: 'RD 875/2014, UT5',
  },
  {
    id: 'b5-8',
    enunciado: 'Entrando a puerto en la Región A, ¿por qué lado hay que dejar una marca lateral roja?',
    opciones: ['Por estribor', 'Por babor', 'Da igual', 'Hay que pasar siempre por fuera'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Por estribor se dejan las verdes.',
      'Correcto. Entrando, la roja se deja por babor y la verde por estribor.',
      'Incorrecto. El lado importa: indica dónde está el canal.',
      'Incorrecto. No es una regla general; hay que seguir el canal.',
    ],
    explicacion:
      'Regla de la Región A: «rojo a babor, verde a estribor» al entrar. Al salir, se invierte.',
    fuente: 'RD 875/2014, UT5',
  },
  {
    id: 'b5-9',
    enunciado: 'La marca cardinal Norte tiene:',
    opciones: [
      'Dos conos negros con los vértices hacia arriba',
      'Dos conos negros con los vértices hacia abajo',
      'Dos esferas negras',
      'Un aspa amarilla',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Los dos conos apuntan hacia arriba, hacia el norte. La luz es blanca de centelleos continuos.',
      'Incorrecto. Vértices hacia abajo es la cardinal Sur.',
      'Incorrecto. Las dos esferas son del peligro aislado.',
      'Incorrecto. El aspa amarilla es de la marca especial.',
    ],
    explicacion:
      'La cardinal Norte es negra arriba y amarilla abajo. Indica que el agua navegable está al norte de la marca.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT5',
  },
  {
    id: 'b5-10',
    enunciado: 'La marca cardinal Oeste emite:',
    opciones: [
      'Tres centelleos en grupo',
      'Seis centelleos más un destello largo',
      'Nueve centelleos en grupo',
      'Centelleos continuos',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. Tres centelleos es la Este.',
      'Incorrecto. Seis más uno largo es la Sur.',
      'Correcto. Nueve centelleos, como las nueve del reloj, para la cardinal Oeste: VQ(9) cada 10 s o Q(9) cada 15 s.',
      'Incorrecto. Los centelleos continuos son de la cardinal Norte.',
    ],
    explicacion:
      'Las cardinales siguen el reloj: 3 al Este, 6 al Sur, 9 al Oeste. La Norte no tiene número porque el agua está en todas partes menos al sur.',
    fuente: 'RD 875/2014, UT5',
  },
  {
    id: 'b5-11',
    enunciado: 'Una marca lateral de estribor en la Región A tiene forma:',
    opciones: ['Cilíndrica', 'Cónica', 'Esférica', 'De aspa'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La cilíndrica es la de babor.',
      'Correcto. Las de estribor son cónicas, verdes y con luz verde.',
      'Incorrecto. La esfera aparece en aguas navegables y peligro aislado.',
      'Incorrecto. El aspa es de la marca especial.',
    ],
    explicacion:
      'Forma y color van juntos: cilindro rojo a babor, cono verde a estribor.',
    fuente: 'RD 875/2014, UT5',
  },
  {
    id: 'b5-12',
    enunciado: '¿Qué indica una marca cardinal?',
    opciones: [
      'El lado del canal por el que hay que pasar',
      'El cuadrante donde están las aguas navegables respecto al peligro',
      'La entrada a un puerto',
      'Una zona de baño',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El lado del canal lo indican las laterales.',
      'Correcto. La cardinal señala en qué cuadrante (N, S, E, O) está el agua navegable alrededor de un peligro.',
      'Incorrecto. La entrada a puerto la marcan las laterales y las de aguas navegables.',
      'Incorrecto. Las zonas de baño se señalan con marcas especiales.',
    ],
    explicacion:
      'Se colocan alrededor de un peligro y hay que rodearlas por el lado que indica su nombre.',
    fuente: 'RD 875/2014, UT5',
  },
]
