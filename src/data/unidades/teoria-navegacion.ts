import type { UnidadContenido } from './tipos'

export const unidadTeoriaNavegacion: UnidadContenido = {
  id: 'teoria-navegacion',
  titulo: 'Teoría de navegación',
  introduccion:
    'Navegar es saber dónde estás, hacia dónde vas y cuánto tardarás. Esta unidad pone los cimientos: coordenadas, rumbos, distancias, mareas y corrientes. Todo lo que viene después (la carta) se apoya en estas ideas.',
  secciones: [
    {
      id: 'coordenadas',
      titulo: 'Coordenadas y unidades',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La Tierra se divide con dos círculos imaginarios: el ecuador y el meridiano de Greenwich. La latitud mide la distancia al ecuador y la longitud, la distancia a Greenwich. Las dos se expresan en grados, minutos y segundos.',
        },
        {
          tipo: 'lista',
          items: [
            'Latitud: de 0 grados en el ecuador a 90 en los polos. Norte o sur.',
            'Longitud: de 0 en Greenwich a 180 grados. Este u oeste.',
            'Un grado son 60 minutos y un minuto son 60 segundos.',
            'Un minuto de latitud es una milla náutica: 1.852 metros.',
            'Un nudo es una milla náutica por hora. 10 nudos son 18,52 km/h.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'La milla no es un kilómetro',
          texto:
            'La milla náutica sale del propio planeta: es un minuto de latitud. Por eso las cartas y las distancias en el mar se miden en millas y no en kilómetros.',
        },
      ],
    },
    {
      id: 'rumbos',
      titulo: 'Rumbos, demoras y correcciones',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El rumbo es el ángulo que forma la proa con el norte. Hay tres nortes: el verdadero (el del mapa), el magnético (el de la brújula, que cambia con el tiempo y el sitio) y el del compás del barco (que además tiene su propio desvío por el metal y los equipos).',
        },
        {
          tipo: 'tabla',
          titulo: 'Los tres rumbos y sus correcciones',
          cabecera: ['Rumbo', 'Se mide desde', 'Se corrige con'],
          filas: [
            ['Verdadero (Rv)', 'El norte verdadero de la carta', 'Es el rumbo de referencia'],
            ['Magnético (Rm)', 'El norte magnético', 'Declinación magnética (dm)'],
            ['De compás (Rc)', 'El norte del compás del barco', 'Desvío del compás (desvío)'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'Rv = Rm + declinación (con el signo que corresponda: este suma, oeste resta).',
            'Rm = Rc + desvío.',
            'Corrección total (Ct) = declinación + desvío. Entonces Rv = Rc + Ct.',
            'Demora: ángulo entre el norte y la visual a un objeto. Demora verdadera = rumbo + marcación.',
            'La declinación magnética figura en la rosa de los vientos de la carta y cambia con los años.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Un ejemplo de corrección',
          texto:
            'Si tu compás marca 090 y la corrección total es +5 (este), tu rumbo verdadero es 095. Si la corrección fuera -5 (oeste), sería 085. El error de no corregir te saca de la derrota en pocas millas.',
        },
      ],
    },
    {
      id: 'distancia',
      titulo: 'Velocidad, distancia y tiempo',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Con la velocidad y el tiempo se calcula la distancia, y con la distancia y la velocidad, el tiempo. Es la fórmula que más se usa en el examen y en la vida real. Solo hay que mantener las unidades: millas y nudos.',
        },
        {
          tipo: 'tabla',
          titulo: 'Las tres fórmulas',
          cabecera: ['Magnitud', 'Fórmula', 'Ejemplo'],
          filas: [
            ['Distancia', 'd = v × t', '6 nudos durante 2 horas = 12 millas'],
            ['Tiempo', 't = d / v', '12 millas a 6 nudos = 2 horas'],
            ['Velocidad', 'v = d / t', '12 millas en 2 horas = 6 nudos'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'Para pasar minutos a horas se divide entre 60: 30 minutos son 0,5 horas.',
            'Para pasar nudos a millas por minuto, se divide entre 60: 12 nudos son 0,2 millas por minuto.',
            'La velocidad de la corriente se suma o se resta a la del barco según el sentido.',
            'El abatimiento es lo que el viento desplaza el barco lateralmente; se corrige antes de trazar la derrota.',
          ],
        },
      ],
    },
    {
      id: 'mareas',
      titulo: 'Mareas y corrientes',
      bloques: [
        {
          tipo: 'texto',
            texto: 'La Luna y el Sol atraen el agua del mar y producen dos pleamares y dos bajamares al día. La diferencia entre pleamar y bajamar es la amplitud, y el coeficiente indica si la marea es grande o pequeña. En el Mediterráneo las mareas son pequeñas; en el Atlántico pueden ser de varios metros.',
        },
        {
          tipo: 'lista',
          items: [
            'Pleamar: momento de máxima altura. Bajamar: momento de mínima altura.',
            'Amplitud: diferencia de altura entre pleamar y bajamar.',
            'Marea viva: luna llena o nueva; amplitud máxima. Marea muerta: cuarto creciente o menguante; amplitud mínima.',
            'Sonda real = sonda de la carta + altura de la marea en ese momento.',
            'La corriente de marea cambia de sentido entre pleamar y bajamar; suele ser más fuerte en las bocanas y los estrechos.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'La sonda de la carta no es la de ahora',
          texto:
            'Las sondas de la carta están referidas a la bajamar escorada. Si quieres saber cuánta agua hay en un momento dado, suma la altura de la marea. Con marea baja, un bajío que parecía profundo puede dejarte varado.',
        },
      ],
    },
    {
      id: 'derrota',
      titulo: 'La derrota y sus desvíos',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La derrota es el camino que sigue el barco sobre el agua. No es una línea recta perfecta: el viento la abate y la corriente la arrastra. Para llegar donde quieres hay que corregir las dos cosas.',
        },
        {
          tipo: 'lista',
          items: [
            'Rumbo verdadero: el que quieres seguir sobre la carta.',
            'Rumbo de superficie: el que llevas después de corregir el abatimiento del viento.',
            'Derrota efectiva: el camino real sobre el fondo, sumando la corriente.',
            'Si la corriente te lleva hacia el este, tienes que poner rumbo algo más al oeste para compensar.',
            'La estima es la posición calculada con rumbo, velocidad y tiempo, sin mirar fuera.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Estima y realidad',
          texto:
            'La estima siempre tiene error: se acumula con el tiempo. Por eso en navegación se comprueba con la carta, con el GPS y con las demoras a la costa. Nunca se fía uno de un solo método.',
        },
      ],
    },
  ],
  resumen: [
    'Latitud: del ecuador a los polos. Longitud: de Greenwich a 180 grados. Un minuto de latitud = 1 milla = 1.852 m.',
    'Un nudo = una milla por hora. d = v × t.',
    'Rv = Rm + declinación; Rm = Rc + desvío; corrección total = declinación + desvío.',
    'Demora verdadera = rumbo + marcación.',
    'Sonda real = sonda de la carta + altura de la marea.',
    'La derrota se corrige con el abatimiento del viento y la corriente; la estima se comprueba siempre.',
  ],
}
