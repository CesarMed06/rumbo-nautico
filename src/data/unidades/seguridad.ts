import type { UnidadContenido } from './tipos'

export const unidadSeguridad: UnidadContenido = {
  id: 'seguridad',
  titulo: 'Seguridad en la mar',
  introduccion:
    'La seguridad no es un trámite: es lo que separa un susto de una desgracia. Esta unidad repasa el material que debe llevar el barco según dónde navegues, cómo se usa y qué se revisa antes de salir. Es una de las unidades con más preguntas fijas en el examen.',
  secciones: [
    {
      id: 'antes-de-salir',
      titulo: 'Antes de salir: la lista de comprobación',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Muchos incidentes en la náutica de recreo se pueden evitar con una revisión previa: combustible, batería, pronóstico, tapones de desagüe o el tiempo que va a hacer. Antes de soltar amarras conviene seguir siempre el mismo orden, para no olvidar nada.',
        },
        {
          tipo: 'lista',
          items: [
            'Mira el pronóstico y los avisos de AEMET: fuerza y dirección del viento, estado de la mar y visibilidad prevista.',
            'Revisa casco, cabos, defensas, tapones de desagüe y la hélice (sin nadie en el agua y con el motor parado).',
            'Comprueba combustible, aceite, batería, luces de navegación y el nivel de la sentina.',
            'Cuenta y revisa el material de seguridad: chalecos, extintor, bengalas en fecha y botiquín.',
            'Comprueba la radio (canal 16) y lleva el móvil cargado, mejor en una bolsa estanca.',
            'Di adónde vas, con quién y cuándo piensas volver. Si cambias de plan, avisa.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'El patrón es el responsable',
          texto:
            'El patrón decide si se sale o no, aunque la tripulación tenga ganas. Si el parte es malo o la tripulación no está en condiciones, la decisión correcta es quedarse en tierra. Nadie te va a preguntar por qué no saliste.',
        },
      ],
    },
    {
      id: 'material',
      titulo: 'El material de seguridad y las zonas de navegación',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El material obligatorio depende de la zona de navegación autorizada del barco. Cuanto más lejos de la costa, más cosas hay que llevar: no es lo mismo navegar por aguas protegidas que cruzar a otro país. Las zonas van de la 1 (navegación sin límite) a la 7 (aguas protegidas).',
        },
        {
          tipo: 'tabla',
          titulo: 'Zonas de navegación de las embarcaciones de recreo',
          cabecera: ['Zona', 'Dónde se navega'],
          filas: [
            ['Zona 1', 'Sin límite: cualquier mar y océano'],
            ['Zona 2', 'Hasta 60 millas de la costa'],
            ['Zona 3', 'Hasta 25 millas de la costa'],
            ['Zona 4', 'Hasta 12 millas de la costa'],
            ['Zona 5', 'Hasta 5 millas de la costa'],
            ['Zona 6', 'Hasta 2 millas de la costa'],
            ['Zona 7', 'Aguas protegidas: puertos, rías, bahías y aguas interiores'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'Un chaleco salvavidas por persona a bordo, homologado y adecuado a su peso y talla, también para niños y bebés. La flotabilidad mínima depende de la zona: 275 N en zona 1, 150 N en las zonas 2, 3 y 4, y 100 N en las zonas 5, 6 y 7.',
            'Cada chaleco lleva una luz, salvo en las zonas 4, 5, 6 y 7 cuando la navegación es exclusivamente diurna. En zona 1 hay que llevar además un chaleco salvavidas adicional.',
            'Un aro salvavidas con cabo, para lanzarlo a quien caiga al agua.',
            'Extintor o extintores de polvo polivalente ABC, en buen estado y revisados.',
            'Bengalas y señales pirotécnicas: de mano, de paracaídas y de humo, según la zona. Todas llevan fecha de caducidad y caducadas no cuentan.',
            'Espejo de señales, bocina o pito, y un recipiente para achicar el agua.',
            'Botiquín de primeros auxilios y mantas.',
            'Radiobaliza de emergencia (EPIRB) y equipo de radio en las zonas más alejadas.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'El chaleco se lleva puesto, no guardado',
          texto:
            'Un chaleco en el armario no salva a nadie. En cuanto el tiempo empeora, de noche o si vas solo, se pone y se ajusta. Los niños lo llevan puesto siempre que estén en cubierta.',
        },
      ],
    },
    {
      id: 'senales',
      titulo: 'Señales de socorro y radiobalizas',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Cuando hay un peligro real, pedir ayuda rápido es parte de la seguridad. Las señales pirotécnicas se manejan siempre siguiendo las instrucciones del fabricante y de Salvamento Marítimo: el cohete se lanza a sotavento, con el brazo extendido fuera de cubierta y apuntando prácticamente en vertical; la bengala de mano se enciende por sotavento, lejos de otras personas y de material inflamable; el bote de humo se enciende y se deja flotar. Nunca se apuntan hacia una persona ni se lanzan contra el viento.',
        },
        {
          tipo: 'tabla',
          titulo: 'Señales pirotécnicas',
          cabecera: ['Señal', 'Cómo se usa', 'Para qué sirve'],
          filas: [
            ['Cohete con paracaídas', 'Se lanza a sotavento, con el brazo extendido fuera de cubierta y prácticamente vertical', 'Señala tu posición a mucha distancia; es la más visible de noche'],
            ['Bengala de mano', 'Se enciende a sotavento, lejos de personas y de material inflamable, y se sujeta fuera de la borda', 'Ilumina y señala cerca; dura un minuto o dos'],
            ['Bengala de humo', 'Se enciende por sotavento y se deja flotar', 'Señala tu posición de día, sobre todo desde el aire'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'Radiobaliza EPIRB: la alerta de socorro se transmite por satélite en 406 MHz, con la identidad y la posición del barco. La señal de 121,5 MHz (y en algunos modelos el AIS) sirve para que el equipo de rescate te localice. Se registra a nombre del barco y solo se activa en una emergencia real. Se activa sola al caer al agua únicamente si el modelo lleva soporte de liberación automática; si no, hay que accionarla a mano.',
            'SART (transpondedor de radar): responde a los radares de los barcos de salvamento señalando tu posición en su pantalla.',
            'Radio VHF: el canal 16 es el de socorro y llamada, y se mantiene a la escucha según el equipo y la obligación que corresponda a la zona. Con DSC, la alerta se envía pulsando el botón de socorro y la escucha se complementa con el canal 70.',
            'El teléfono móvil sirve de apoyo, pero en el mar no hay cobertura en todas partes: la radio es el equipo principal.',
          ],
        },
      ],
    },
    {
      id: 'incendios',
      titulo: 'Incendios a bordo y extintores',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'En un barco el fuego se propaga rápido y no hay dónde huir: por eso se ataca en el primer minuto o se abandona. Lo primero es cortar el combustible y la corriente, y después usar el extintor adecuado.',
        },
        {
          tipo: 'tabla',
          titulo: 'Tipos de fuego y extintor que se usa',
          cabecera: ['Tipo', 'Qué se quema', 'Cómo se apaga'],
          filas: [
            ['A', 'Sólidos: madera, cabos, papel, tejidos', 'Extintor de agua o polvo ABC, enfriando'],
            ['B', 'Líquidos: gasolina, gasóleo, aceite', 'Polvo ABC o espuma; nunca agua, que lo extiende'],
            ['C', 'Gases: butano, propano', 'Polvo ABC; primero se cierra la llave del gas'],
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'El riesgo eléctrico no es una clase de fuego',
          texto:
            'Las clases A, B y C se refieren al combustible que arde. Un cuadro, una batería o un cable bajo tensión no forman una clase aparte: son un riesgo eléctrico. Primero se corta la corriente; si no se puede, se usa CO₂ o polvo y nunca agua.',
        },
        {
          tipo: 'lista',
          items: [
            'Corta el suministro de combustible y el interruptor general de baterías.',
            'Cierra puertas y escotillas para quitar aire al fuego, sin quedarte encerrado.',
            'Usa el extintor apuntando a la base de las llamas, en pasadas cortas y desde cerca.',
            'Si el fuego pasa de un conato, se lanza el MAYDAY y se prepara el abandono.',
            'Nunca se echa agua sobre gasolina, gasóleo o un cuadro eléctrico.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'El extintor tiene fecha',
          texto:
            'Un extintor descargado o con la revisión caducada es un adorno. Comprueba el manómetro (la aguja en verde), la fecha de revisión y que esté accesible, no enterrado bajo los chalecos.',
        },
      ],
    },
    {
      id: 'a-bordo',
      titulo: 'Seguridad a bordo mientras navegas',
      bloques: [
        {
          tipo: 'lista',
          items: [
            'Nadie se asoma por la borda con el barco en marcha, y menos cerca de la hélice.',
            'Al moverse por cubierta, agárrate: el barco se mueve aunque el mar esté tranquilo.',
            'Protege la piel del sol, bebe agua y evita el alcohol: deshidratado y con sueño se cometen errores.',
            'En invierno, el riesgo real es caer al agua fría: ropa adecuada y chaleco puesto.',
            'Lleva la documentación del barco y del patrón, y el seguro en vigor.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'El salvamento de vidas no se cobra',
          texto:
            'El servicio público de salvamento de la vida humana en la mar está excluido de las tarifas: si hay riesgo para las personas, llama sin pensar en la factura. Otra cosa son determinadas asistencias o remolques que se solicitan y no responden a ese salvamento de vidas, que pueden facturarse conforme a la Orden TRM/844/2026, en vigor desde el 1 de septiembre de 2026. Ante la duda, la regla es clara: nunca retrases una llamada de socorro por miedo al coste.',
        },
      ],
    },
  ],
  resumen: [
    'Antes de salir: pronóstico, barco revisado, material completo y aviso a alguien en tierra.',
    'El material obligatorio crece con la zona de navegación: de la 7 (aguas protegidas) a la 1 (sin límite).',
    'Un chaleco por persona, con la flotabilidad de su zona (275 N en la 1; 150 N en 2, 3 y 4; 100 N en 5, 6 y 7), puesto y ajustado en cuanto el tiempo empeora.',
    'Bengalas y extintores caducan: revisa fechas antes de cada temporada.',
    'Fuego a bordo: cortar combustible y corriente, extintor en la base de las llamas y, si no se controla, MAYDAY y abandono.',
    'La radiobaliza transmite la alerta en 406 MHz y facilita la localización en 121,5 MHz; el canal 16 es la llamada de socorro por radio.',
  ],
}
