import type { Pregunta } from './tipos'

export const preguntasMeteorologia: Pregunta[] = [
  {
    id: 'met9-1',
    enunciado: '¿Qué afirmación sobre el terral es FALSA?',
    opciones: [
      'Es un viento que sopla de tierra hacia el mar',
      'Se produce durante las horas diurnas',
      'Suele soplar de noche',
      'Puede ser fuerte en zonas de costa',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto como respuesta: es verdadera. El terral va de tierra al mar.',
      'Correcto como respuesta: es la falsa. El terral sopla de noche, cuando la tierra se enfría más rápido que el mar.',
      'Incorrecto como respuesta: es verdadera.',
      'Incorrecto como respuesta: es verdadera.',
    ],
    explicacion:
      'La brisa de día va del mar a la tierra (virazón). De noche se invierte y va de tierra al mar (terral).',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT9',
  },
  {
    id: 'met9-2',
    enunciado: 'En el hemisferio norte, las borrascas se desplazan en general:',
    opciones: [
      'Hacia el este, con cambios de latitud',
      'Hacia el oeste, siempre en línea recta',
      'Hacia el sur, sin variar',
      'No se desplazan',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. En el hemisferio norte las borrascas se mueven hacia el este, aunque cambian de latitud.',
      'Incorrecto. El desplazamiento general es hacia el este, no hacia el oeste.',
      'Incorrecto. No van siempre hacia el sur.',
      'Incorrecto. Las borrascas se desplazan con los vientos dominantes.',
    ],
    explicacion:
      'Por eso, en nuestras latitudes, el tiempo suele cambiar desde el oeste: lo que entra por el Atlántico llega después.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT9',
  },
  {
    id: 'met9-3',
    enunciado: 'Cuando el viento cambia de dirección y se mantiene en la nueva dirección, se dice que:',
    opciones: ['Ha refrescado', 'Ha caído', 'Ha racheado', 'Ha rolado'],
    correcta: 3,
    explicaciones: [
      'Incorrecto. Refrescar significa aumentar la fuerza.',
      'Incorrecto. Caer es perder fuerza.',
      'Incorrecto. Rachear es soplar a rachas.',
      'Correcto. Rolar es cambiar de dirección de forma permanente.',
    ],
    explicacion:
      'Si el cambio es momentáneo y vuelve, es una racha o una oscilación. Si se instala, ha rolado.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT9',
  },
  {
    id: 'met9-4',
    enunciado: 'El fetch es:',
    opciones: [
      'La fuerza del viento medida en nudos',
      'La extensión de mar sobre la que sopla un viento constante',
      'La altura de la ola',
      'El tiempo que dura una borrasca',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La fuerza se mide con la escala Beaufort.',
      'Correcto. El fetch es la distancia rectilínea sobre la que sopla el viento con dirección y fuerza constantes.',
      'Incorrecto. La altura de la ola es una consecuencia, no el fetch.',
      'Incorrecto. La duración de una borrasca no es el fetch.',
    ],
    explicacion:
      'A mayor fetch, más olas. Por eso el mar de fondo llega grande desde muy lejos, aunque aquí no sople viento.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT9',
  },
  {
    id: 'met9-5',
    enunciado: 'La escala Beaufort sirve para medir:',
    opciones: [
      'La intensidad del viento',
      'El estado de la mar',
      'La presión atmosférica',
      'La temperatura del agua',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Beaufort clasifica la fuerza del viento, de 0 a 12.',
      'Incorrecto. El estado de la mar lo clasifica la escala Douglas.',
      'Incorrecto. La presión se mide en hectopascares con el barómetro.',
      'Incorrecto. La temperatura se mide con termómetro.',
    ],
    explicacion:
      'Beaufort mide viento; Douglas mide mar. Son las dos escalas que hay que distinguir en el examen.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT9',
  },
  {
    id: 'met9-6',
    enunciado: 'En el hemisferio norte, el viento alrededor de un anticiclón gira:',
    opciones: [
      'En sentido horario, hacia fuera',
      'En sentido antihorario, hacia dentro',
      'En línea recta hacia el centro',
      'No gira',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. En un anticiclón el viento gira en sentido horario y sale hacia fuera.',
      'Incorrecto. Ese es el giro de una borrasca.',
      'Incorrecto. El viento no va en línea recta al centro.',
      'Incorrecto. El viento siempre gira alrededor del centro de presión.',
    ],
    explicacion:
      'Anticiclón: horario y hacia fuera, tiempo estable. Borrasca: antihorario y hacia dentro, mal tiempo.',
    fuente: 'RD 875/2014, UT9',
  },
  {
    id: 'met9-7',
    enunciado: 'La nube que anuncia chubascos fuertes y tormenta es:',
    opciones: ['El cirro', 'El estratocúmulo', 'El cumulonimbo', 'La niebla'],
    correcta: 2,
    explicaciones: [
      'Incorrecto. Los cirros son nubes altas y finas, de tiempo estable o de frente lejano.',
      'Incorrecto. Los estratocúmulos dan cielo cubierto, pero no tormenta.',
      'Correcto. El cumulonimbo es la nube de tormenta: crece en vertical, con chubascos, rayos y rachas fuertes.',
      'Incorrecto. La niebla reduce la visibilidad, no produce chubascos.',
    ],
    explicacion:
      'Si ves un yunque en la cima del cumulonimbo, el chubasco está cerca. Conviene alejarse: las rachas pueden superar los 40 nudos.',
    fuente: 'RD 875/2014, UT9',
  },
  {
    id: 'met9-8',
    enunciado: 'Si el barómetro baja rápidamente, lo más probable es que:',
    opciones: [
      'Llegue buen tiempo estable',
      'Se aproxime una borrasca con viento y mal tiempo',
      'Suba la temperatura del agua',
      'No ocurra nada',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El buen tiempo se asocia a presión alta y estable.',
      'Correcto. Una caída rápida de presión anuncia la llegada de una borrasca y empeoramiento del tiempo.',
      'Incorrecto. La presión no mide la temperatura del agua.',
      'Incorrecto. Es una señal que hay que tener en cuenta.',
    ],
    explicacion:
      'La tendencia del barómetro es tan importante como el valor: una bajada rápida en pocas horas es un aviso claro.',
    fuente: 'RD 875/2014, UT9',
  },
  {
    id: 'met9-9',
    enunciado: 'La brisa marina diurna sopla:',
    opciones: [
      'De la tierra al mar',
      'Del mar a la tierra',
      'Siempre del norte',
      'No existe en el Mediterráneo',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Ese es el terral, que sopla de noche.',
      'Correcto. De día la tierra se calienta antes que el mar y el aire sube: entra aire desde el mar, la virazón.',
      'Incorrecto. La dirección depende de la costa, no del norte.',
      'Incorrecto. En el Mediterráneo son muy habituales.',
    ],
    explicacion:
      'La virazón suele empezar al final de la mañana, alcanza su máxima intensidad al comienzo de la tarde y se debilita al anochecer, según la costa y el día; en verano puede llegar a 15-20 nudos. Por la noche se invierte: es el terral.',
    fuente: 'RD 875/2014, UT9',
  },
  {
    id: 'met9-10',
    enunciado: 'Cuando las isobaras de un mapa del tiempo están muy juntas, significa que:',
    opciones: [
      'El viento será fuerte',
      'No habrá viento',
      'Va a llover poco',
      'La presión es muy alta',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Cuanto más juntas están las isobaras, mayor es el gradiente de presión y más fuerte el viento.',
      'Incorrecto. Isobaras muy separadas indican poco viento.',
      'Incorrecto. La lluvia depende de las masas de aire y los frentes, no solo de la separación.',
      'Incorrecto. La separación indica el gradiente, no el valor de la presión.',
    ],
    explicacion:
      'Mira siempre la separación de isobaras y la predicción de rachas antes de salir, sobre todo con embarcaciones pequeñas.',
    fuente: 'RD 875/2014, UT9',
  },
]
