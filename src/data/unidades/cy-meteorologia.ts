import type { UnidadContenido } from './tipos'

export const unidadCyMeteorologia: UnidadContenido = {
  id: 'cy-gen-meteorologia',
  titulo: 'Meteorología',
  introduccion:
    'En Capitán de Yate la meteorología se estudia a escala oceánica y con más profundidad: circulación general, ciclones, frentes, olas y predicción. El objetivo es planificar una travesía larga y reconocer cuándo el tiempo cambia.',
  secciones: [
    {
      id: 'circulacion',
      titulo: 'Circulación general de la atmósfera',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La atmósfera redistribuye el calor entre el ecuador y los polos. En superficie se forman los alisios, los vientos del oeste y los vientos polares. Las células de Hadley, Ferrel y Polar explican el patrón general. La circulación se altera por los continentes, las corrientes oceánicas y la estación.',
        },
        {
          tipo: 'tabla',
          titulo: 'Bandas de viento',
          cabecera: ['Latitud', 'Viento dominante', 'Rasgo'],
          filas: [
            ['0°–30°', 'Alisios del noreste o sureste', 'Constantes, con convergencia en el ecuador'],
            ['30°–60°', 'Vientos del oeste', 'Variables, con borrascas que viajan'],
            ['60°–90°', 'Vientos polares del este', 'Fríos y secos'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'La Zona de Convergencia Intertropical (ZCIT) es una banda de nubes y chubascos cerca del ecuador. Se desplaza con la estación y puede dejar calmas y tormentas. Los alisios son más fuertes en invierno.',
        },
      ],
    },
    {
      id: 'ciclones',
      titulo: 'Borrascas, anticiclones y ciclones tropicales',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Una borrasca extratropical se forma en la zona de los vientos del oeste y suele viajar hacia el este. Un anticiclón es una zona de alta presión con subsidencia y tiempo estable. Los ciclones tropicales se forman sobre aguas cálidas, con vientos que giran alrededor de un centro y una gran liberación de calor latente.',
        },
        {
          tipo: 'lista',
          items: [
            'En el hemisferio norte los ciclones giran en sentido antihorario; en el sur, horario.',
            'Un ciclón tropical necesita temperatura del mar superior a 26–27 °C.',
            'La pared del ojo tiene los vientos más fuertes; el ojo es una zona de calma relativa.',
            'La trayectoria se desplaza hacia el oeste y luego se recurva hacia el polo.',
            'Los avisos de ciclón tropical se siguen por radio y por los centros oficiales.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'No cruzar la trayectoria',
          texto:
            'En el hemisferio norte, el semicírculo peligroso de un ciclón es el derecho a la trayectoria. Si no se puede evitar, se maniobra para alejarse del centro y del semicírculo peligroso.',
        },
      ],
    },
    {
      id: 'frentes-olas',
      titulo: 'Frentes, olas y mar de fondo',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Un frente cálido asciende sobre el aire frío y deja lluvia continua. Un frente frío empuja el aire cálido y produce chubascos y tormentas. Un frente ocluido combina ambos. La depresión frontal típica tiene un frente cálido y otro frío unidos por un centro de baja presión.',
        },
        {
          tipo: 'tabla',
          titulo: 'Olas y viento',
          cabecera: ['Concepto', 'Definición'],
          filas: [
            ['Mar de viento', 'Olas generadas por el viento local'],
            ['Mar de fondo', 'Olas que llegan de una zona lejana'],
            ['Altura significativa', 'Media del tercio de olas más altas'],
            ['Periodo', 'Tiempo entre dos crestas consecutivas'],
            ['Fetch', 'Distancia sobre la que sopla el viento'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'La altura de la ola depende de la velocidad del viento, del fetch y de la duración. Una mar de fondo larga puede llegar a una costa con buen tiempo y romper en zonas de poca profundidad. En alta mar, la ola puede superar la altura prevista por la suma de trenes de olas.',
        },
      ],
    },
    {
      id: 'prediccion',
      titulo: 'Predicción y derrota meteorológica',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La predicción numérica usa modelos globales y regionales. El navegante compara varios modelos, mira la tendencia del barómetro y observa el cielo. La derrota meteorológica busca evitar las zonas de mal tiempo, no solo acortar la distancia.',
        },
        {
          tipo: 'lista',
          items: [
            'Consulta mapas de superficie y de altura (500 hPa) para ver la circulación.',
            'Sigue los avisos de temporal y los boletines de huracanes.',
            'Anota la presión cada hora y su tendencia.',
            'Identifica los sistemas que se acercan por el oeste en latitudes medias.',
            'Fija límites de viento y de mar para cambiar de derrota o refugiarse.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'La tendencia del barómetro',
          texto:
            'Un descenso de más de 1 hPa por hora puede anunciar un cambio rápido. Un descenso de 3 hPa en tres horas es una señal de atención, aunque el viento aún no haya llegado.',
        },
      ],
    },
  ],
  resumen: [
    'Los alisios y los vientos del oeste organizan la circulación general.',
    'Los ciclones tropicales necesitan aguas cálidas y giran antihorario en el norte.',
    'El frente cálido trae lluvia continua; el frío, chubascos.',
    'La mar de fondo puede llegar con buen tiempo local.',
    'La derrota meteorológica evita el mal tiempo, no solo acorta millas.',
  ],
  recursos: [
    {
      tipo: 'oficial',
      titulo: 'AEMET · Predicción marítima',
      descripcion: 'Boletines y avisos oficiales, incluidos los de fenómenos adversos.',
      url: 'https://www.aemet.es/es/eltiempo/prediccion/maritima',
    },
  ],
}
