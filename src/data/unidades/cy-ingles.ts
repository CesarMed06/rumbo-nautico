import type { UnidadContenido } from './tipos'

export const unidadCyIngles: UnidadContenido = {
  id: 'cy-gen-ingles',
  titulo: 'Inglés náutico',
  introduccion:
    'El módulo genérico de Capitán de Yate incluye inglés náutico. No se trata de literatura: se evalúa la comprensión de órdenes, mensajes de socorro, partes meteorológicos y documentos de a bordo.',
  secciones: [
    {
      id: 'vocabulario',
      titulo: 'Vocabulario esencial',
      bloques: [
        {
          tipo: 'tabla',
          titulo: 'Partes del barco y maniobra',
          cabecera: ['Español', 'Inglés', 'Ejemplo'],
          filas: [
            ['Proa', 'Bow', 'The bow is to the north'],
            ['Popa', 'Stern', 'The stern is against the quay'],
            ['Babor', 'Port', 'Port side, please'],
            ['Estribor', 'Starboard', 'Keep to starboard'],
            ['Amarrar', 'Moor', 'Moor the vessel alongside'],
            ['Fondear', 'Anchor', 'Anchor in five metres'],
            ['Timón', 'Rudder', 'Rudder amidships'],
            ['Hélice', 'Propeller', 'Propeller stopped'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'Heading: rumbo. Bearing: demora. Course: derrota.',
            'Draught: calado. Beam: manga. Length overall: eslora total.',
            'Tide: marea. Current: corriente. Wind: viento.',
            'Life jacket: chaleco salvavidas. Life raft: balsa salvavidas.',
            'Fire: incendio. Leak: vía de agua. Collision: abordaje.',
          ],
        },
      ],
    },
    {
      id: 'smcp',
      titulo: 'Frases normalizadas de comunicación marítima',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Las Standard Marine Communication Phrases (SMCP) de la OMI reducen la ambigüedad en las comunicaciones. Se usan para maniobras, avisos y socorro. La estructura suele ser breve y directa: quién habla, qué ocurre y qué se debe hacer.',
        },
        {
          tipo: 'tabla',
          titulo: 'Mensajes de socorro',
          cabecera: ['Mensaje', 'Uso', 'Ejemplo'],
          filas: [
            ['Mayday', 'Peligro grave e inminente', 'Mayday, mayday, mayday, this is…'],
            ['Pan-pan', 'Urgencia', 'Pan-pan, pan-pan, pan-pan, this is…'],
            ['Sécurité', 'Seguridad o aviso', 'Sécurité, sécurité, sécurité, this is…'],
            ['Over', 'Fin de turno de palabra', 'Message received, over'],
            ['Out', 'Fin de comunicación', 'Radio check complete, out'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'En una llamada de socorro se dice la identidad, la posición, la naturaleza del peligro, el número de personas a bordo y la asistencia requerida. Se repite la información importante y se confirma su recepción.',
        },
      ],
    },
    {
      id: 'meteorologia',
      titulo: 'Meteorología y navegación en inglés',
      bloques: [
        {
          tipo: 'lista',
          items: [
            'High pressure: anticiclón. Low pressure: borrasca.',
            'Cold front: frente frío. Warm front: frente cálido. Occluded front: frente ocluido.',
            'Gale warning: aviso de temporal. Small craft warning: aviso para embarcaciones pequeñas.',
            'Visibility: visibilidad. Fog: niebla. Squall: turbonada.',
            'Sea state: estado de la mar. Swell: mar de fondo. Rough: gruesa.',
            'Tidal stream: corriente de marea. Chart datum: cero hidrográfico.',
          ],
        },
        {
          tipo: 'texto',
          texto:
            'Un parte meteorológico marítimo suele indicar el área, el periodo de validez, el viento, el estado de la mar, la visibilidad y los fenómenos. Las abreviaturas más frecuentes son N, S, E, W para los puntos cardinales, y kt para nudos.',
        },
        {
          tipo: 'destacado',
          titulo: 'No traduzcas literalmente',
          texto:
            'En inglés náutico «port» es babor, no puerto. «Starboard» es estribor. Una traducción literal puede cambiar una orden de maniobra.',
        },
      ],
    },
    {
      id: 'documentos',
      titulo: 'Documentos y comunicaciones',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'A bordo se manejan certificados, pólizas, listas de tripulación y cuadernos de bitácora. En inglés aparecen como certificate of registry, insurance policy, crew list y logbook. También es frecuente la correspondencia con puertos y autoridades.',
        },
        {
          tipo: 'lista',
          items: [
            'Certificate of registry: certificado de registro del buque.',
            'Certificate of competency: título de competencia.',
            'Insurance policy: póliza de seguro.',
            'Crew list: lista de tripulantes.',
            'Logbook: cuaderno de bitácora.',
            'Port clearance: despacho de puerto.',
          ],
        },
        {
          tipo: 'texto',
          texto:
            'En una comunicación con un puerto se identifica el barco, se indica la posición y se pide instrucciones. Frases útiles: «Request permission to enter», «What is my berth?», «I require a pilot» y «Please repeat»',
        },
      ],
    },
  ],
  resumen: [
    'Port es babor; starboard es estribor.',
    'Mayday es peligro grave; pan-pan es urgencia; sécurité es seguridad.',
    'Las SMCP buscan mensajes breves y sin ambigüedad.',
    'En los partes se leen área, validez, viento, mar y visibilidad.',
    'Los documentos básicos tienen nombres concretos en inglés.',
  ],
  recursos: [
    {
      tipo: 'oficial',
      titulo: 'OMI · Standard Marine Communication Phrases',
      descripcion: 'Frases normalizadas de comunicación marítima de la Organización Marítima Internacional.',
      url: 'https://www.imo.org/en/OurWork/Safety/Pages/StandardMarineCommunicationPhrases.aspx',
    },
  ],
}
