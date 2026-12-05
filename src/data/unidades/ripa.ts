import type { UnidadContenido } from './tipos'

export const unidadRipa: UnidadContenido = {
  id: 'ripa',
  titulo: 'Reglamento (RIPA)',
  introduccion:
    'El RIPA es el código de circulación del mar: quién pasa primero, qué luces se encienden de noche y qué pitidos se hacen para avisar de una maniobra. Es la unidad que más preguntas tiene en el examen del PER, así que conviene entenderla, no memorizarla.',
  secciones: [
    {
      id: 'reglas-generales',
      titulo: 'Las tres reglas que lo explican todo',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Antes de las preferencias están las obligaciones básicas: mirar, ir a una velocidad segura y no crear riesgo de abordaje. Si se cumple esto, la mayoría de los conflictos ni llegan a producirse.',
        },
        {
          tipo: 'lista',
          items: [
            'Vigilancia: hay que mirar y escuchar todo el tiempo, con la vista y el oído, y usar todos los medios disponibles (radar, radio, prismáticos).',
            'Velocidad de seguridad: la que permita parar a tiempo según la visibilidad, el tráfico, el estado de la mar y la maniobrabilidad del barco.',
            'Riesgo de abordaje: si al mirar una embarcación su demora no cambia y la distancia disminuye, hay riesgo. Entonces se maniobra pronto y con decisión.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Maniobrar pronto y claro',
          texto:
            'Una maniobra pequeña, tarde y dubitativa es la peor de las decisiones. Cuando hay riesgo, se cambia el rumbo o la velocidad de forma amplia y evidente, para que el otro barco entienda qué vas a hacer.',
        },
      ],
    },
    {
      id: 'preferencias',
      titulo: 'Quién tiene preferencia',
      bloques: [
        {
          tipo: 'tabla',
          titulo: 'Reglas de rumbo entre dos barcos',
          cabecera: ['Situación', 'Quién cede el paso'],
          filas: [
            ['Vuelta encontrada (de proa)', 'Los dos caen a estribor y pasan de babor a babor'],
            ['Cruce', 'El que tiene al otro por su propio costado de estribor. Si el otro está por tu babor, pasas tú primero'],
            ['Alcance', 'El que alcanza, sea cual sea su tipo. El alcanzado mantiene rumbo y velocidad'],
            ['Motor y vela', 'El de motor cede, salvo que el velero lo alcance'],
            ['Dos veleros, viento por bandas contrarias', 'Cede el que lleva el viento por babor'],
            ['Dos veleros, viento por la misma banda', 'Cede el que está a barlovento'],
            ['Moto náutica y barco', 'La moto náutica cede, salvo reglas especiales de su normativa'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'En el cruce no decide el color de la luz, sino la demora: si el otro buque está por delante de tu través de estribor y las demoras se mantienen, cedes tú; si está por tu babor, sigues a rumbo y velocidad. En la vuelta encontrada, los dos caen a estribor para dejar el otro a babor. El que alcanza siempre cede: da igual que sea más grande, más rápido o que vaya a vela.',
        },
        {
          tipo: 'lista',
          items: [
            'Nunca se tiene preferencia frente a un buque sin gobierno, con capacidad de maniobra restringida, dedicado a la pesca o restringido por su calado.',
            '«Dedicado a la pesca» es el buque que pesca con redes, líneas, arrastre u otro arte que limita su maniobra. Un barco con una caña o pescando al curricán no tiene esa consideración.',
            '«Restringido por su calado» es el buque que, por la profundidad o la anchura del agua navegable, no puede desviarse de su rumbo sin peligro.',
            'Los canales estrechos se navegan por el lado de estribor y sin cruzarlos si se puede.',
            'En una zona de separación de tráfico se circula por el carril correspondiente y se cruza en ángulo recto.',
            'Ceder el paso no es solo cambiar de rumbo: también vale reducir o parar.',
          ],
        },
      ],
    },
    {
      id: 'luces',
      titulo: 'Luces y marcas',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'De noche, cada barco enciende una combinación de luces que dice qué es y qué está haciendo. Las luces de costado son roja a babor y verde a estribor; la de popa es blanca y la de tope también, pero más alta y visible por delante.',
        },
        {
          tipo: 'tabla',
          titulo: 'Luces básicas por tipo de barco',
          cabecera: ['Barco', 'Luces'],
          filas: [
            ['Motor en marcha', 'Costados, popa y una o dos luces de tope blanca'],
            ['Vela en marcha', 'Costados y popa; puede llevar roja y verde en el tope del palo'],
            ['Fondeado', 'Una luz blanca todo horizonte en el palo o en la proa'],
            ['Sin gobierno', 'Dos luces rojas todo horizonte, una encima de otra'],
            ['Restringido por calado', 'Tres luces rojas todo horizonte, una encima de otra'],
            ['Remolcando', 'Dos luces de tope, una encima de otra, y las de costado y popa'],
            ['Pesca de arrastre', 'Dos luces todo horizonte: verde arriba, blanca abajo'],
            [
              'Pesca distinta del arrastre',
              'Roja arriba y blanca abajo; si el arte se extiende más de 150 m, se añade una luz blanca todo horizonte en dirección al arte',
            ],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'La regla 26 tiene una señal adicional que se confunde con facilidad: cuando el arte de pesca se extiende horizontalmente más de 150 metros, el buque añade una luz blanca todo horizonte en la dirección del arte, además de sus luces de pesca. De día, esa misma dirección se señala con un cono negro con el vértice hacia arriba. No se sustituyen las luces roja y blanca por otra combinación: se añade una luz más.',
        },
        {
          tipo: 'lista',
          items: [
            'Las luces de costado se ven desde la proa hasta 22,5 grados por detrás del través.',
            'La luz de popa se ve desde 67,5 grados a cada lado de la popa.',
            'Las luces todo horizonte se ven 360 grados.',
            'Las marcas son figuras negras que se ven de día: una esfera, un cono, dos conos, un cilindro.',
            'Un barco fondeado de día lleva una bola negra en la proa.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'El color no decide: decide la demora',
          texto:
            'Ver a la vez la roja y la verde significa que el otro buque viene de proa: es una vuelta encontrada y los dos caen a estribor. Ver una sola luz de costado dice por qué lado te está viendo el otro, pero no basta para saber quién cede. Lo que manda es la demora: si el otro está por delante de tu través de estribor y se acerca, cedes tú; si está por tu babor, sigues a rumbo y velocidad. Antes de aplicar nada, descarta que sea un alcance o una vuelta encontrada.',
        },
      ],
    },
    {
      id: 'senales',
      titulo: 'Señales acústicas y luminosas',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Un pitido corto dura un segundo; uno largo, de cuatro a seis. Las señales sirven para avisar de una maniobra o para expresar duda, y también para entenderse con niebla.',
        },
        {
          tipo: 'tabla',
          titulo: 'Señales acústicas en buena visibilidad',
          cabecera: ['Señal', 'Significado'],
          filas: [
            ['Un pitido corto', 'Caigo a estribor'],
            ['Dos pitidos cortos', 'Caigo a babor'],
            ['Tres pitidos cortos', 'Estoy dando atrás (marcha atrás)'],
            ['Cinco pitidos cortos rápidos', 'Duda o advertencia: no entiendo tus intenciones'],
            ['Dos pitidos largos y dos cortos', 'Voy a alcanzarte por tu babor'],
            ['Dos pitidos largos y un corto', 'Voy a alcanzarte por tu estribor'],
          ],
        },
        {
          tipo: 'tabla',
          titulo: 'Señales en niebla o visibilidad reducida',
          cabecera: ['Barco', 'Señal'],
          filas: [
            ['Motor con arrancada', 'Un pitido largo cada dos minutos'],
            ['Motor parado', 'Dos pitidos largos separados'],
            ['Vela', 'Un largo y dos cortos'],
            ['Fondeado', 'Campana, o cinco segundos de campana rápida si es largo'],
            ['Sin gobierno o restringido', 'Un largo y dos cortos, repetido'],
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Cinco pitidos = atención',
          texto:
            'Cinco pitidos cortos y rápidos significan «no entiendo lo que haces» o «hay peligro». No es un insulto: es la señal reglamentaria para que el otro barco repita su maniobra o aclare su intención.',
        },
      ],
    },
  ],
  resumen: [
    'Vigilancia, velocidad de seguridad y maniobrar pronto: la base de todo el RIPA.',
    'Vuelta encontrada: los dos caen a estribor. Cruce: cede el que ve al otro por estribor. Alcance: cede siempre el que alcanza.',
    'Veleros: con el viento por bandas contrarias cede el que lo lleva por babor; con el viento por la misma banda cede el de barlovento.',
    'De noche: rojo a babor, verde a estribor, blanco en popa; el fondeado, una blanca todo horizonte y una bola de día.',
    'Pesca de día y de noche: arrastre, verde sobre blanca; las demás, roja sobre blanca; con arte a más de 150 m, luz blanca hacia el arte y cono con el vértice hacia arriba.',
    'Pitidos: 1 corto estribor, 2 babor, 3 marcha atrás, 5 duda.',
    'Nunca tienes preferencia ante un barco sin gobierno, restringido por calado o dedicado a la pesca.',
  ],
}
