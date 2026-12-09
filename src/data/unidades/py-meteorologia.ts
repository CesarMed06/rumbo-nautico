import type { UnidadContenido } from './tipos'

export const unidadPyMeteorologia: UnidadContenido = {
  id: 'py-gen-meteorologia',
  titulo: 'Meteorología',
  introduccion:
    'La meteorología del Patrón de Yate explica por qué cambia el tiempo y cómo leer un mapa del tiempo. El objetivo es decidir si se sale, por dónde y cuándo se vuelve.',
  secciones: [
    {
      id: 'presion',
      titulo: 'Presión, isobaras y viento',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La presión atmosférica se mide en hectopascales (hPa). En un mapa, las isobaras unen puntos de igual presión. Cuanto más juntas están, más fuerte es el viento. En el hemisferio norte el viento gira en sentido horario alrededor de un anticiclón y antihorario alrededor de una borrasca.',
        },
        {
          tipo: 'tabla',
          titulo: 'Regla de Buys Ballot',
          cabecera: ['Situación', 'Cómo localizar el centro'],
          filas: [
            ['Hemisferio norte', 'De espaldas al viento, la baja presión queda a la izquierda y detrás'],
            ['Hemisferio sur', 'De espaldas al viento, la baja presión queda a la derecha y detrás'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'El viento real se desvía del gradiente de presión por la fuerza de Coriolis y el rozamiento. Sobre el mar el rozamiento es menor que en tierra, por eso el viento puede ser más constante y más fuerte.',
        },
        {
          tipo: 'destacado',
          titulo: 'Isobaras juntas, precaución',
          texto:
            'Un gradiente fuerte no siempre se ve en la previsión de viento local. Mira las isobaras y el intervalo entre ellas antes de decidir la derrota.',
        },
      ],
    },
    {
      id: 'frentes',
      titulo: 'Masas de aire, frentes y nubes',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Un frente es la frontera entre dos masas de aire. El frente cálido llega con nubes altas que bajan y se espesan, lluvia continua y viento que rola. El frente frío llega con nubes de desarrollo vertical, chubascos y viento que rola bruscamente.',
        },
        {
          tipo: 'tabla',
          titulo: 'Nubes y tiempo probable',
          cabecera: ['Nube', 'Aspecto', 'Qué indica'],
          filas: [
            ['Cirro', 'Filamentos altos y blancos', 'Tiempo estable, pero puede anunciar un frente cálido'],
            ['Altostrato', 'Capa gris azulada', 'Lluvia débil o próxima'],
            ['Estratocúmulo', 'Bancos grises', 'Tiempo estable, con posible llovizna'],
            ['Cumulonimbo', 'Torre blanca con yunque', 'Chubascos, rayos y rachas fuertes'],
            ['Nimboestro', 'Capa oscura y uniforme', 'Lluvia continua'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'El paso de un frente frío suele dejar viento fuerte, chubascos y una bajada de temperatura.',
            'Detrás del frente frío llega aire frío e inestable, con nubes de desarrollo y buena visibilidad.',
            'El frente cálido trae lluvia continua y visibilidad reducida.',
            'La niebla de advección aparece cuando aire cálido y húmedo pasa sobre agua fría.',
          ],
        },
      ],
    },
    {
      id: 'borrascas',
      titulo: 'Borrascas, anticiclones y temporales',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Una borrasca es un centro de baja presión. En el hemisferio norte los vientos giran en sentido antihorario a su alrededor. Las borrascas profundas y rápidas traen temporal, mar gruesa y cambios rápidos de viento. Un anticiclón es un centro de alta presión, con tiempo más estable, pero puede dejar viento fuerte en sus bordes y nieblas por irradiación.',
        },
        {
          tipo: 'lista',
          items: [
            'Un descenso rápido del barómetro anuncia la llegada de una borrasca o de un frente.',
            'Un ascenso sostenido suele indicar mejora, aunque el viento puede seguir fuerte.',
            'La mar de viento se genera por el viento local; la mar de fondo llega de una borrasca lejana.',
            'El temporal de levante en el Mediterráneo puede dejar mar cruzada y olas altas.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'La previsión no es una promesa',
          texto:
            'Los modelos dan escenarios. El parte de AEMET y los avisos marítimos son la referencia; la observación a bordo y el barómetro confirman si el escenario se cumple.',
        },
      ],
    },
    {
      id: 'prevision',
      titulo: 'Leer el parte y planificar',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El parte marítimo indica zona, validez, viento, mar, visibilidad y fenómenos. Antes de salir hay que identificar la zona, el plazo de validez y la tendencia. En travesías largas se consultan varios modelos y se fija un puerto de refugio.',
        },
        {
          tipo: 'lista',
          items: [
            'Comprobar la zona marítima y el boletín de avisos a navegantes.',
            'Anotar la hora del parte y su periodo de validez.',
            'Comparar el viento previsto con la derrota y la capacidad del barco.',
            'Fijar puntos de decisión: si el viento supera un límite, se cambia de rumbo o se entra a puerto.',
            'Escuchar el canal 16 y los canales de seguridad marítima.',
          ],
        },
        {
          tipo: 'tabla',
          titulo: 'Escala Beaufort (resumen)',
          cabecera: ['Fuerza', 'Nudos', 'Efecto en el mar'],
          filas: [
            ['3', '7–10', 'Olas pequeñas, crestas dispersas'],
            ['5', '17–21', 'Olas moderadas, muchos blancos'],
            ['7', '28–33', 'Mar gruesa, espuma en franjas'],
            ['9', '41–47', 'Mar muy gruesa, visibilidad reducida'],
            ['11', '56–63', 'Mar enorme, peligro para embarcaciones pequeñas'],
          ],
        },
      ],
    },
  ],
  resumen: [
    'Isobaras juntas indican viento fuerte.',
    'En el hemisferio norte el viento gira antihorario alrededor de una borrasca.',
    'El frente cálido trae lluvia continua; el frío, chubascos y rolas.',
    'El barómetro y la observación confirman la previsión.',
    'Antes de salir se fija la zona, la validez del parte y un punto de decisión.',
  ],
  recursos: [
    {
      tipo: 'oficial',
      titulo: 'AEMET · Predicción marítima',
      descripcion: 'Partes y avisos oficiales para las zonas marítimas españolas.',
      url: 'https://www.aemet.es/es/eltiempo/prediccion/maritima',
    },
  ],
}
