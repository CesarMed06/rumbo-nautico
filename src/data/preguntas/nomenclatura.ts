import type { Pregunta } from './tipos'

export const preguntasNomenclatura: Pregunta[] = [
  {
    id: 'n1',
    enunciado: '¿Cómo se llama la parte delantera del barco?',
    opciones: ['Popa', 'Proa', 'Través', 'Aleta'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La popa es la parte trasera, por donde sale la hélice.',
      'Correcto. La proa es la parte delantera, la que corta el agua cuando el barco avanza.',
      'Incorrecto. El través es la dirección perpendicular a la línea de crujía, no un extremo.',
      'Incorrecto. La aleta es la zona del costado más cercana a popa.',
    ],
    explicacion:
      'Proa y popa son los dos extremos del eje longitudinal. Todo lo que hay a bordo se sitúa respecto a ellos: a proa, a popa, por la amura o por la aleta.',
    fuente: 'RD 875/2014, UT1.1',
  },
  {
    id: 'n2',
    enunciado: 'Mirando hacia la proa, ¿qué banda queda a la derecha?',
    opciones: ['Babor', 'Estribor', 'La amura', 'La aleta'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Babor es la banda izquierda mirando hacia proa.',
      'Correcto. Estribor es la banda derecha mirando hacia proa.',
      'Incorrecto. La amura es la zona del costado más cercana a proa, en cualquiera de las dos bandas.',
      'Incorrecto. La aleta es la zona del costado más cercana a popa.',
    ],
    explicacion:
      'El truco es mirar siempre hacia proa. Si te giras, tu derecha cambia, pero estribor sigue siendo la derecha del barco.',
    fuente: 'RD 875/2014, UT1.1',
  },
  {
    id: 'n3',
    enunciado: 'La línea de crujía es...',
    opciones: [
      'La línea del centro que divide el barco en dos mitades',
      'La línea del agua',
      'El borde de la cubierta',
      'La línea que separa la obra viva',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La crujía es la línea central que va de proa a popa y divide el barco en dos mitades simétricas.',
      'Incorrecto. La línea del agua es la línea de flotación.',
      'Incorrecto. El borde de la cubierta es la borda o la regala.',
      'Incorrecto. La línea que separa la obra viva de la obra muerta es la línea de flotación.',
    ],
    explicacion:
      'La crujía también da nombre al plano vertical que contiene esa línea. Decir que algo está a crujía significa que está en el centro.',
    fuente: 'RD 875/2014, UT1.1',
  },
  {
    id: 'n4',
    enunciado: 'La obra viva es...',
    opciones: [
      'La parte del casco que queda sumergida',
      'La parte del casco que queda fuera del agua',
      'La cubierta',
      'El interior del barco',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La obra viva o carena es toda la parte del casco que queda por debajo de la línea de flotación.',
      'Incorrecto. La parte que queda fuera del agua es la obra muerta.',
      'Incorrecto. La cubierta es la superficie superior que cierra el casco.',
      'Incorrecto. El interior no es una parte del casco: es el espacio de dentro.',
    ],
    explicacion:
      'La línea de flotación es la frontera. Lo que se moja es obra viva; lo que no, obra muerta.',
    fuente: 'RD 875/2014, UT1.1',
  },
  {
    id: 'n5',
    enunciado: 'La eslora mide...',
    opciones: [
      'La altura del barco',
      'La longitud de proa a popa',
      'La anchura máxima',
      'La parte sumergida',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La altura se mide con el puntal o el franco bordo, no con la eslora.',
      'Correcto. La eslora es la longitud del barco de proa a popa.',
      'Incorrecto. La anchura es la manga.',
      'Incorrecto. La parte sumergida se describe con el calado o la obra viva.',
    ],
    explicacion:
      'La eslora puede ser total, con los balcones incluidos, o de flotación, pero siempre es una medida de longitud.',
    fuente: 'RD 875/2014, UT1.6',
  },
  {
    id: 'n6',
    enunciado: 'La manga máxima es...',
    opciones: [
      'La altura desde la quilla',
      'La longitud total',
      'La anchura mayor del casco',
      'La distancia a la flotación',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. La altura desde la quilla es el puntal.',
      'Incorrecto. La longitud total es la eslora.',
      'Correcto. La manga máxima es la anchura mayor del casco.',
      'Incorrecto. La distancia a la flotación se relaciona con el calado y el franco bordo.',
    ],
    explicacion:
      'La manga se mide en el punto más ancho. En un barco con balcones o defensas, la manga máxima puede incluir esos elementos.',
    fuente: 'RD 875/2014, UT1.6',
  },
  {
    id: 'n7',
    enunciado: 'El puntal es...',
    opciones: [
      'La altura desde la quilla hasta la cubierta',
      'La parte sumergida',
      'La anchura del casco',
      'La diferencia entre calados',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El puntal es la altura desde la quilla hasta la cubierta.',
      'Incorrecto. La parte sumergida es la obra viva.',
      'Incorrecto. La anchura es la manga.',
      'Incorrecto. La diferencia entre calados es el asiento.',
    ],
    explicacion:
      'El puntal mide la altura interior del casco. No hay que confundirlo con el franco bordo, que se mide desde el agua.',
    fuente: 'RD 875/2014, UT1.6',
  },
  {
    id: 'n8',
    enunciado: 'El calado es...',
    opciones: [
      'La altura desde la flotación hasta la quilla',
      'La longitud de proa a popa',
      'La altura desde la quilla hasta la cubierta',
      'La anchura máxima',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El calado es la distancia vertical desde la línea de flotación hasta la quilla.',
      'Incorrecto. La longitud es la eslora.',
      'Incorrecto. La distancia de quilla a cubierta es el puntal.',
      'Incorrecto. La anchura es la manga.',
    ],
    explicacion:
      'El calado indica cuánta agua necesita el barco. Si el calado es 1,8 m, con menos profundidad se toca el fondo.',
    fuente: 'RD 875/2014, UT1.6',
  },
  {
    id: 'n9',
    enunciado: 'El franco bordo es...',
    opciones: [
      'La distancia entre la flotación y la cubierta',
      'La distancia entre proa y popa',
      'La parte sumergida',
      'La altura de la quilla',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El franco bordo es la altura entre la línea de flotación y la cubierta.',
      'Incorrecto. La distancia de proa a popa es la eslora.',
      'Incorrecto. La parte sumergida es la obra viva.',
      'Incorrecto. La altura de la quilla a la cubierta es el puntal.',
    ],
    explicacion:
      'Cuanto mayor es el franco bordo, más difícil es que entre agua en cubierta. Es una medida de seguridad.',
    fuente: 'RD 875/2014, UT1.6',
  },
  {
    id: 'n10',
    enunciado: '¿Qué es el través?',
    opciones: [
      'La zona del costado perpendicular a la crujía',
      'La parte delantera',
      'La zona trasera',
      'La línea del agua',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El través es la dirección perpendicular a la crujía.',
      'Incorrecto. La parte delantera es la proa.',
      'Incorrecto. La parte trasera es la popa.',
      'Incorrecto. La línea del agua es la línea de flotación.',
    ],
    explicacion:
      'Cuando el viento llega por el través, llega de lado. Es una de las expresiones más usadas para dar rumbo.',
    fuente: 'RD 875/2014, UT1.1',
  },
  {
    id: 'n11',
    enunciado: '¿Qué hace el molinete?',
    opciones: [
      'Gobierna el timón',
      'Virar y filar la línea de fondeo',
      'Ventila la cabina',
      'Mide el calado',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El timón se gobierna con la caña o la rueda.',
      'Correcto. El molinete vira, recoge, y fila, suelta, la línea de fondeo.',
      'Incorrecto. La ventilación la hacen los manguerotes y las lumbreras.',
      'Incorrecto. El calado se mide con una sonda o se lee en las marcas del casco.',
    ],
    explicacion:
      'El molinete es el motor del fondeo. El barbotén agarra la cadena, el embrague conecta el motor y el freno controla la caída.',
    fuente: 'RD 875/2014, UT1.3',
  },
  {
    id: 'n12',
    enunciado: '¿Qué es escorar?',
    opciones: [
      'Inclinar el barco hacia una banda',
      'Volver a la vertical',
      'Navegar con viento de popa',
      'Fondear el ancla',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Escorar es inclinar el barco hacia una banda.',
      'Incorrecto. Volver a la vertical es adrizar.',
      'Incorrecto. Navegar con viento de popa es navegar en popa o en empopada.',
      'Incorrecto. Fondear es echar el ancla.',
    ],
    explicacion:
      'La escora puede ser por el viento, por el peso o por una maniobra. Adrizar es corregirla.',
    fuente: 'RD 875/2014, UT1.7',
  },
  {
    id: 'n13',
    enunciado: 'La mecha del timón une...',
    opciones: [
      'La caña o rueda con la pala',
      'El motor con la hélice',
      'La quilla con la roda',
      'El ancla con la cadena',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La mecha es el eje vertical que une la caña o la rueda con la pala.',
      'Incorrecto. El motor se une a la hélice por el eje.',
      'Incorrecto. La quilla y la roda son piezas estructurales del casco.',
      'Incorrecto. El ancla se une a la cadena por el grillete.',
    ],
    explicacion:
      'La mecha pasa por la limera. Al girar la caña o la rueda, la mecha mueve la pala y el agua empuja la popa.',
    fuente: 'RD 875/2014, UT1.4',
  },
  {
    id: 'n14',
    enunciado: 'Una hélice dextrógira gira...',
    opciones: [
      'A derechas vista desde popa',
      'A izquierdas vista desde popa',
      'Siempre hacia proa',
      'Solo en marcha atrás',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Dextrógira gira a derechas vista desde popa, en el sentido de las agujas del reloj.',
      'Incorrecto. Ese es el giro de una hélice levógira.',
      'Incorrecto. El giro es circular; no va hacia proa.',
      'Incorrecto. El sentido de giro no depende de si vas avante o atrás.',
    ],
    explicacion:
      'Dextrógira viene de diestro, derecha. Levógira, de izquierda. Mirando desde popa hacia proa, dextrógira es el sentido de las agujas del reloj.',
    fuente: 'RD 875/2014, UT1.5',
  },
  {
    id: 'n15',
    enunciado: 'Barlovento es...',
    opciones: [
      'El lado de donde viene el viento',
      'El lado hacia donde va el viento',
      'La proa',
      'La popa',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Barlovento es el lado de donde viene el viento.',
      'Incorrecto. El lado hacia donde va el viento es sotavento.',
      'Incorrecto. La proa es un extremo del barco, no un lado del viento.',
      'Incorrecto. La popa es el otro extremo.',
    ],
    explicacion:
      'Barlovento y sotavento se usan para todo: para fondear, para elegir el lado del atraque y para explicar una maniobra.',
    fuente: 'RD 875/2014, UT1.7',
  },
]
