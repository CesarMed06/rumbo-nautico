import type { Pregunta } from './tipos'

export const preguntasNomenclatura: Pregunta[] = [
  {
    id: 'n1',
    enunciado: '¿Cómo se llama la parte delantera del barco?',
    opciones: ['Popa', 'Proa', 'Través', 'Aleta'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La popa es la parte trasera del barco; en muchas embarcaciones la hélice queda cerca, pero no la define.',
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
  {
    id: 'n16',
    enunciado: '¿Cómo se llama la zona del costado más cercana a proa?',
    opciones: ['La aleta', 'La amura', 'El través', 'El codaste'],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La aleta es la zona del costado más cercana a popa.',
      'Correcto. La amura es la zona del costado más cercana a proa.',
      'Incorrecto. El través es la zona central del costado.',
      'Incorrecto. El codaste es una pieza de popa, no una zona del costado.',
    ],
    explicacion:
      'Cada costado se divide en tres zonas: amura hacia proa, través en el centro y aleta hacia popa.',
    fuente: 'RD 875/2014, UT1.1',
  },
  {
    id: 'n17',
    enunciado: '¿Qué es la bañera?',
    opciones: [
      'El espacio abierto de cubierta donde se maneja el barco',
      'El depósito de agua dulce',
      'La parte sumergida del casco',
      'El hueco del ancla',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La bañera es el espacio abierto de la cubierta donde se maneja el barco.',
      'Incorrecto. El depósito de agua es un tanque, no una parte de la cubierta.',
      'Incorrecto. La parte sumergida es la obra viva o carena.',
      'Incorrecto. El hueco del ancla se llama caja de ancla o escoben.',
    ],
    explicacion:
      'En los veleros pequeños la bañera suele estar en popa y es donde se sienta el patrón con la caña.',
    fuente: 'RD 875/2014, UT1.1',
  },
  {
    id: 'n18',
    enunciado: '¿Para qué sirven los imbornales?',
    opciones: [
      'Para ventilar la cabina',
      'Para desaguar el agua de la cubierta',
      'Para sujetar los cabos',
      'Para medir la profundidad',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La ventilación la hacen las lumbreras y los manguerotes.',
      'Correcto. Los imbornales son los agujeros que desaguan el agua de la cubierta.',
      'Incorrecto. Los cabos se sujetan en cornamusas y bitas.',
      'Incorrecto. La profundidad se mide con la sonda o la corredera.',
    ],
    explicacion:
      'Si los imbornales se tapan, el agua se queda en cubierta y el barco se vuelve inestable. Conviene revisarlos.',
    fuente: 'RD 875/2014, UT1.1',
  },
  {
    id: 'n19',
    enunciado: 'Las lumbreras son...',
    opciones: [
      'Aberturas que dan luz y aire al interior',
      'Los agujeros de desagüe de la cubierta',
      'Las ventanas del casco',
      'Las tapas del motor',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Las lumbreras son aberturas para que entre luz y aire al interior.',
      'Incorrecto. Los agujeros de desagüe son los imbornales.',
      'Incorrecto. Las ventanas del casco son los portillos.',
      'Incorrecto. La tapa del motor es el capó o el registro del motor.',
    ],
    explicacion:
      'Portillos en el casco, tragaluces en la cubierta y lumbreras para luz y ventilación: las tres son aberturas, pero no iguales.',
    fuente: 'RD 875/2014, UT1.1',
  },
  {
    id: 'n20',
    enunciado: 'La roda es...',
    opciones: [
      'La pieza de popa',
      'La pieza de proa que une la quilla con el casco',
      'La costilla transversal',
      'El tabique interior',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La pieza de popa es el codaste.',
      'Correcto. La roda es la pieza de proa que une la quilla con el casco.',
      'Incorrecto. La costilla transversal es la cuaderna.',
      'Incorrecto. El tabique interior es el mamparo.',
    ],
    explicacion:
      'Roda delante, codaste detrás, quilla en el fondo: las tres forman la espina dorsal del barco.',
    fuente: 'RD 875/2014, UT1.2',
  },
  {
    id: 'n21',
    enunciado: 'Las cuadernas son...',
    opciones: [
      'Las piezas transversales que sostienen la cubierta',
      'Las costillas transversales del casco',
      'Los tabiques interiores',
      'Los refuerzos de la borda',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Las que sostienen la cubierta son los baos.',
      'Correcto. Las cuadernas son las costillas transversales del casco.',
      'Incorrecto. Los tabiques interiores son los mamparos.',
      'Incorrecto. El remate de la borda es la regala.',
    ],
    explicacion:
      'Cuadernas y baos se parecen, pero las cuadernas forman el casco y los baos aguantan la cubierta.',
    fuente: 'RD 875/2014, UT1.2',
  },
  {
    id: 'n22',
    enunciado: 'Los baos son...',
    opciones: [
      'Las piezas transversales que sostienen la cubierta',
      'Las costillas del casco',
      'Los cables de la borda',
      'Las piezas de proa',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Los baos son las piezas transversales que sostienen la cubierta.',
      'Incorrecto. Las costillas del casco son las cuadernas.',
      'Incorrecto. Los cables de la borda son los guardamancebos.',
      'Incorrecto. La pieza de proa es la roda.',
    ],
    explicacion:
      'Los baos van de una banda a otra y sobre ellos se apoya la cubierta.',
    fuente: 'RD 875/2014, UT1.2',
  },
  {
    id: 'n23',
    enunciado: 'La regala es...',
    opciones: [
      'El remate de la borda',
      'El fondo del barco',
      'La pieza de popa',
      'La línea del agua',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La regala es el remate de la borda, la parte de arriba del costado.',
      'Incorrecto. El fondo del barco es el plan.',
      'Incorrecto. La pieza de popa es el codaste.',
      'Incorrecto. La línea del agua es la línea de flotación.',
    ],
    explicacion:
      'La borda es la parte superior del costado y la regala es su remate, lo que se ve como borde de la cubierta.',
    fuente: 'RD 875/2014, UT1.2',
  },
  {
    id: 'n24',
    enunciado: '¿Qué es la sentina?',
    opciones: [
      'El espacio inferior donde se acumula el agua',
      'La zona de descanso',
      'El depósito de combustible',
      'La parte de proa',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La sentina es el espacio inferior del barco donde se acumula el agua.',
      'Incorrecto. La zona de descanso es el camarote.',
      'Incorrecto. El combustible va en el tanque o depósito.',
      'Incorrecto. La parte de proa es la proa.',
    ],
    explicacion:
      'El agua de la sentina se saca con las bombas de achique. Los grifos de fondo son válvulas del casco para abrir o cerrar tomas de agua, no un desagüe de la sentina.',
    fuente: 'RD 875/2014, UT1.2',
  },
  {
    id: 'n25',
    enunciado: 'El arganeo del ancla es...',
    opciones: [
      'La anilla donde se une la línea de fondeo',
      'La punta que agarra el fondo',
      'El brazo del ancla',
      'La cadena del molinete',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El arganeo es la anilla del ancla donde se une la línea de fondeo.',
      'Incorrecto. Las puntas que agarran el fondo son las uñas o patas.',
      'Incorrecto. Los brazos salen de la cruz hacia las uñas; la caña va del arganeo a la cruz.',
      'Incorrecto. La cadena es la línea de fondeo, no una parte del ancla.',
    ],
    explicacion:
      'En un ancla sin cepo, la caña va del arganeo a la cruz y los brazos salen de la cruz hasta las uñas. Entre el arganeo y la cadena va el grillete de unión.',
    fuente: 'RD 875/2014, UT1.3; Junta de Andalucía, Marinero Pescador (2020), 1.7.1',
  },
  {
    id: 'n26',
    enunciado: '¿En qué fondo funciona mejor el rezón?',
    opciones: [
      'En arena fina',
      'En roca y fondos con algas',
      'En fango blando',
      'En cualquier fondo por igual',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. En arena fina agarran mejor el ancla Danforth o la de arado.',
      'Correcto. El rezón tiene varias uñas curvas y va bien en roca y fondos con algas.',
      'Incorrecto. En fango blando suele agarrar mejor el ancla de arado.',
      'Incorrecto. Cada ancla está pensada para un tipo de fondo.',
    ],
    explicacion:
      'El rezón se usa también para dragar o para recuperar objetos del fondo, por sus varias uñas curvas.',
    fuente: 'RD 875/2014, UT1.3',
  },
  {
    id: 'n27',
    enunciado: 'Filar la línea de fondeo es...',
    opciones: [
      'Recogerla',
      'Soltarla',
      'Limpiarla',
      'Medirla',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Recogerla es virar.',
      'Correcto. Filar es soltar la línea de fondeo.',
      'Incorrecto. Limpiarla no es un término de fondeo.',
      'Incorrecto. Medirla se hace con las marcas de la cadena.',
    ],
    explicacion:
      'Virar recoge y filar suelta. Al fondear se fila la cadena; al levar, se vira.',
    fuente: 'RD 875/2014, UT1.3',
  },
  {
    id: 'n28',
    enunciado: 'Levar el ancla es...',
    opciones: [
      'Echarla al fondo',
      'Sacarla del fondo',
      'Dejarla colgando',
      'Cambiarla de sitio',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Echarla al fondo es fondear o dar fondo.',
      'Correcto. Levar es sacar el ancla del fondo.',
      'Incorrecto. Llevarla colgando sin tocar el fondo es a la pendura.',
      'Incorrecto. Cambiarla de sitio no es levar.',
    ],
    explicacion:
      'Levar el ancla y zarpar suelen ir juntos: se leva el ancla y el barco sale del fondeadero.',
    fuente: 'RD 875/2014, UT1.3',
  },
  {
    id: 'n29',
    enunciado: 'La bocina de la hélice es...',
    opciones: [
      'La pieza por donde sale el eje y que evita que entre agua',
      'El centro de la hélice',
      'El cono que tapa el núcleo',
      'Una de las palas',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La bocina es la pieza por donde sale el eje y que evita que entre agua.',
      'Incorrecto. El centro de la hélice es el núcleo.',
      'Incorrecto. El cono que tapa el núcleo es el capacete.',
      'Incorrecto. Las palas son las aspas que empujan el agua.',
    ],
    explicacion:
      'Si la bocina pierde estanqueidad, entra agua por el eje. Es una revisión habitual antes de cada temporada.',
    fuente: 'RD 875/2014, UT1.5',
  },
  {
    id: 'n31',
    enunciado: 'Sotavento es...',
    opciones: [
      'El lado de donde viene el viento',
      'El lado hacia donde va el viento',
      'La banda de estribor',
      'La popa del barco',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El lado de donde viene el viento es barlovento.',
      'Correcto. Sotavento es el lado hacia donde va el viento.',
      'Incorrecto. Estribor es la banda derecha, mire el viento por donde mire.',
      'Incorrecto. La popa es un extremo del barco.',
    ],
    explicacion:
      'Al fondear se suele buscar abrigo a sotavento de la costa, es decir, con la costa protegiendo del viento.',
    fuente: 'RD 875/2014, UT1.7',
  },
  {
    id: 'n32',
    enunciado: 'A bordo se ha instalado un manguerote. ¿Qué función cumple?',
    opciones: [
      'Dar luz natural al interior del buque',
      'Permitir la entrada de agua de lluvia para limpiar las sentinas',
      'Conducir aire al interior, orientándolo adecuadamente',
      'Servir de vía de evacuación en emergencias',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. La luz natural entra por portillos, lumbreras y tragaluces.',
      'Incorrecto. El agua de lluvia no se recoge por ahí; al contrario, se evita que entre.',
      'Correcto. El manguerote es un tubo de ventilación que lleva aire al interior y se orienta para que entre o salga según el viento.',
      'Incorrecto. No es una vía de evacuación, es un conducto de ventilación.',
    ],
    explicacion:
      'Los manguerotes se orientan a favor del viento para ventilar la cámara y evitar acumulación de gases y humedad.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT1',
  },
  {
    id: 'n34',
    enunciado: 'El capacete de la hélice es la pieza que:',
    opciones: [
      'Aloja los rodamientos del eje dentro de la bocina',
      'Une el núcleo con el eje transmitiéndole el par del motor',
      'Cierra el extremo exterior del núcleo',
      'Regula el paso de la hélice',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. Los rodamientos van en la bocina, no en el capacete.',
      'Incorrecto. Esa unión la hace el cubo o el chavetero del eje.',
      'Correcto. El capacete es el cono o tapa que cierra el extremo exterior del núcleo de la hélice.',
      'Incorrecto. El paso variable es un sistema distinto.',
    ],
    explicacion:
      'El capacete protege el extremo del eje y da forma hidrodinámica al conjunto.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT1',
  },
  {
    id: 'n35',
    enunciado: 'La limera es:',
    opciones: [
      'El orificio por donde pasa la mecha del timón',
      'La pala del timón',
      'El cable que mueve el timón',
      'La rueda del timón',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La limera es el orificio del casco por donde pasa la mecha del timón.',
      'Incorrecto. La pala es la superficie que desvía el agua.',
      'Incorrecto. Los cables son los guardines.',
      'Incorrecto. La rueda es el mando.',
    ],
    explicacion:
      'La limera es también un punto que hay que vigilar: si su estanqueidad falla, entra agua.',
    fuente: 'RD 875/2014, UT1.4',
  },
  {
    id: 'n36',
    enunciado: 'El desplazamiento máximo de una embarcación es:',
    opciones: [
      'El peso de la carga que puede llevar',
      'El peso del barco completamente cargado, según su certificado',
      'El número máximo de personas a bordo',
      'El volumen de la bodega',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La carga máxima es otra cosa y también figura en el certificado.',
      'Correcto. Es el peso del barco totalmente cargado, equivalente al volumen de agua que desplaza en esa condición.',
      'Incorrecto. El número de personas es un dato distinto.',
      'Incorrecto. El volumen no es un peso.',
    ],
    explicacion:
      'No confundas desplazamiento, carga máxima y personas autorizadas: son tres datos diferentes del certificado.',
    fuente: 'RD 875/2014, UT1.6',
  },
  {
    id: 'n37',
    enunciado: 'El calado es:',
    opciones: [
      'La altura desde la quilla hasta la cubierta',
      'La distancia vertical entre la línea de flotación y la quilla',
      'La anchura máxima del casco',
      'La diferencia entre el calado de popa y el de proa',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Esa altura es el puntal.',
      'Correcto. El calado es lo que el barco se hunde bajo el agua: de la flotación a la quilla.',
      'Incorrecto. La anchura es la manga.',
      'Incorrecto. Esa diferencia es el asiento.',
    ],
    explicacion:
      'El calado cambia con la carga y el combustible. Hay calado de proa, de popa y medio.',
    fuente: 'RD 875/2014, UT1.6',
  },
  {
    id: 'n38',
    enunciado: 'El puntal es:',
    opciones: [
      'La altura desde la quilla hasta la cubierta',
      'La longitud de proa a popa',
      'La altura de la borda sobre el agua',
      'La distancia entre dos cuadernas',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El puntal es la altura interior del casco, de la quilla a la cubierta.',
      'Incorrecto. Eso es la eslora.',
      'Incorrecto. Eso es el franco bordo.',
      'Incorrecto. Esa distancia es la separación entre cuadernas.',
    ],
    explicacion:
      'Puntal es una medida del casco; franco bordo depende de cómo esté cargado el barco.',
    fuente: 'RD 875/2014, UT1.6',
  },
  {
    id: 'n39',
    enunciado: 'El franco bordo es:',
    opciones: [
      'La altura desde la línea de flotación hasta la cubierta',
      'La altura total del barco',
      'El calado medio',
      'La distancia de la quilla a la flotación',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Es lo que queda del casco fuera del agua, de la flotación a la cubierta.',
      'Incorrecto. La altura total no coincide con el franco bordo.',
      'Incorrecto. El calado medio está bajo el agua.',
      'Incorrecto. Esa es el calado.',
    ],
    explicacion:
      'Cuanto más cargado va el barco, menor franco bordo y menos margen ante una ola o una entrada de agua.',
    fuente: 'RD 875/2014, UT1.6',
  },
  {
    id: 'n40',
    enunciado: 'El asiento de una embarcación es:',
    opciones: [
      'La diferencia entre el calado de popa y el de proa',
      'La altura del palo',
      'El peso del barco vacío',
      'La inclinación a una banda',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El asiento compara el calado de popa con el de proa. Si es positivo, el barco está apopado.',
      'Incorrecto. La altura del palo no es el asiento.',
      'Incorrecto. El peso vacío es el desplazamiento en rosca.',
      'Incorrecto. La inclinación a una banda es la escora.',
    ],
    explicacion:
      'Asiento es proa-popa; escora es de banda a banda. Se corrige moviendo pesos o lastre.',
    fuente: 'RD 875/2014, UT1.6',
  },
  {
    id: 'n41',
    enunciado: 'Una hélice dextrógira, mirando desde popa hacia proa, gira:',
    opciones: [
      'En el sentido de las agujas del reloj',
      'En sentido contrario a las agujas del reloj',
      'Alternando sentidos',
      'No gira: es de paso fijo',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Dextrógira viene de diestra: gira a la derecha, en sentido horario visto desde popa hacia proa.',
      'Incorrecto. Ese es el sentido de una hélice levógira.',
      'Incorrecto. El sentido de giro es fijo.',
      'Incorrecto. El paso fijo no impide que gire.',
    ],
    explicacion:
      'El sentido de giro siempre se mira desde popa hacia proa. Cambiarlo al leer la pregunta es el error más habitual.',
    fuente: 'RD 875/2014, UT1.5',
  },
  {
    id: 'n44',
    enunciado: 'El codaste es:',
    opciones: [
      'La pieza de popa que cierra el casco y sostiene el timón',
      'La pieza de proa que corta el agua',
      'La cubierta superior',
      'El fondo del barco',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El codaste es la pieza vertical de popa, donde suele ir el timón.',
      'Incorrecto. La pieza de proa es la roda.',
      'Incorrecto. La cubierta cierra el casco por arriba.',
      'Incorrecto. El fondo se forma con la quilla y el plan.',
    ],
    explicacion:
      'Roda a proa, codaste a popa, quilla en el centro: las tres piezas longitudinales del casco.',
    fuente: 'RD 875/2014, UT1.2',
  },
]
