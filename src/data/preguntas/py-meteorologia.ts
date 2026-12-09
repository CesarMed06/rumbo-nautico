import type { Pregunta } from './tipos'

export const preguntasPyMeteorologia: Pregunta[] = [
  {
    id: 'py-met-01',
    enunciado: '¿Qué indican unas isobaras muy juntas en un mapa del tiempo?',
    opciones: [
      'Un gradiente de presión fuerte y viento intenso',
      'Una zona de calma absoluta',
      'Que no hay nubes en la zona',
      'Que la marea será más alta',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Cuanto más juntas están las isobaras, mayor es el gradiente y más fuerte sopla el viento.',
      'Incorrecto. La calma se asocia a gradientes débiles.',
      'Incorrecto. Las nubes dependen de la humedad y de la estabilidad, no solo de las isobaras.',
      'Incorrecto. La marea depende de la Luna y del Sol, no de las isobaras.',
    ],
    explicacion:
      'Las isobaras unen puntos de igual presión. La separación entre ellas es una pista rápida para estimar la fuerza del viento antes de mirar la predicción.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
  {
    id: 'py-met-02',
    enunciado: 'En el hemisferio norte, ¿cómo gira el viento alrededor de una borrasca?',
    opciones: [
      'En sentido antihorario',
      'En sentido horario',
      'Siempre hacia el norte',
      'No gira: sopla en línea recta',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. En el hemisferio norte el viento gira en sentido antihorario alrededor de una baja presión.',
      'Incorrecto. El sentido horario corresponde a un anticiclón en el hemisferio norte.',
      'Incorrecto. El viento rodea el centro, no sopla siempre hacia el norte.',
      'Incorrecto. La fuerza de Coriolis desvía el viento.',
    ],
    explicacion:
      'La regla de Buys Ballot ayuda a localizar el centro: de espaldas al viento en el hemisferio norte, la baja queda a la izquierda y detrás.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
  {
    id: 'py-met-03',
    enunciado: '¿Qué tiempo suele anunciar la llegada de un frente cálido?',
    opciones: [
      'Nubes altas que se espesan y lluvia continua',
      'Chubascos cortos y viento racheado',
      'Cielo despejado y viento en calma',
      'Niebla seca y descenso de temperatura',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El frente cálido llega con nubes altas, después medias y bajas, y lluvia continua.',
      'Incorrecto. Los chubascos y las rachas son más propios del frente frío.',
      'Incorrecto. El frente cálido no suele dejar cielo despejado.',
      'Incorrecto. La niebla seca no es el rasgo típico de un frente cálido.',
    ],
    explicacion:
      'El aire cálido asciende sobre el aire frío y forma una rampa de nubes. La lluvia es continua y la visibilidad empeora.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
  {
    id: 'py-met-04',
    enunciado: '¿Qué nube anuncia chubascos, rayos y rachas fuertes?',
    opciones: ['El cumulonimbo', 'El cirro', 'El estrato', 'El altostrato'],
    correcta: 0,
    explicaciones: [
      'Correcto. El cumulonimbo es una nube de gran desarrollo vertical asociada a tormentas.',
      'Incorrecto. El cirro es una nube alta y fina, típica de tiempo estable.',
      'Incorrecto. El estrato forma una capa baja y gris, sin gran desarrollo vertical.',
      'Incorrecto. El altostrato suele dar lluvia débil, no tormentas.',
    ],
    explicacion:
      'El cumulonimbo puede tener un yunque en la parte superior. Bajo él hay turbulencia, rayos y rachas fuertes, a veces con granizo.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
  {
    id: 'py-met-05',
    enunciado: '¿Qué mide un barómetro?',
    opciones: [
      'La presión atmosférica',
      'La humedad relativa',
      'La velocidad del viento',
      'La temperatura del agua',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El barómetro mide la presión atmosférica, normalmente en hectopascales.',
      'Incorrecto. La humedad se mide con un higrómetro.',
      'Incorrecto. La velocidad del viento se mide con un anemómetro.',
      'Incorrecto. La temperatura del agua se mide con un termómetro.',
    ],
    explicacion:
      'La tendencia del barómetro es tan importante como el valor absoluto. Un descenso rápido puede anunciar la llegada de una borrasca.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
  {
    id: 'py-met-06',
    enunciado: '¿Qué es la mar de fondo?',
    opciones: [
      'Olas que llegan de una zona lejana, aunque el viento local sea flojo',
      'Olas generadas por el viento que sopla en ese momento',
      'La corriente que sigue a la marea',
      'El agua que entra por la borda',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La mar de fondo procede de un temporal lejano y puede llegar con buen tiempo local.',
      'Incorrecto. Esa es la mar de viento.',
      'Incorrecto. La corriente de marea es un movimiento horizontal del agua.',
      'Incorrecto. El agua que entra por la borda no es mar de fondo.',
    ],
    explicacion:
      'La mar de fondo tiene un periodo largo y puede romper en aguas poco profundas. Hay que preverla al acercarse a la costa o a una barra.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
  {
    id: 'py-met-07',
    enunciado: '¿Qué indica la regla de Buys Ballot en el hemisferio norte?',
    opciones: [
      'De espaldas al viento, la baja presión queda a la izquierda y detrás',
      'De frente al viento, la baja presión queda a la derecha',
      'El viento sopla siempre del norte',
      'La presión no cambia con la altura',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Es la forma práctica de localizar el centro de una borrasca a partir del viento.',
      'Incorrecto. La regla se aplica de espaldas al viento, no de frente.',
      'Incorrecto. El viento puede soplar de cualquier dirección.',
      'Incorrecto. La presión disminuye con la altura.',
    ],
    explicacion:
      'En el hemisferio sur la regla se invierte: de espaldas al viento, la baja queda a la derecha y detrás. Conviene comprobar el hemisferio antes de usarla.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
  {
    id: 'py-met-08',
    enunciado: '¿Qué es un anticiclón?',
    opciones: [
      'Una zona de alta presión con tiempo estable',
      'Una zona de baja presión con temporales',
      'Una corriente marina cálida',
      'Un viento local de montaña',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El anticiclón es un centro de alta presión con subsidencia y tiempo generalmente estable.',
      'Incorrecto. La baja presión se asocia a borrascas.',
      'Incorrecto. Una corriente marina es un movimiento de agua, no un sistema de presión.',
      'Incorrecto. El viento de montaña es un fenómeno local.',
    ],
    explicacion:
      'En los bordes del anticiclón puede haber viento fuerte y en su interior nieblas por irradiación. Estable no significa siempre calma.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
  {
    id: 'py-met-09',
    enunciado: '¿Qué significa un descenso rápido del barómetro?',
    opciones: [
      'Que se acerca una borrasca o un frente con viento fuerte',
      'Que la marea va a bajar',
      'Que el agua está más fría',
      'Que el viento va a parar',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Un descenso rápido indica que se aproxima una zona de baja presión.',
      'Incorrecto. La marea no se mide con el barómetro.',
      'Incorrecto. La temperatura del agua no se deduce de la presión.',
      'Incorrecto. El descenso suele anunciar más viento, no calma.',
    ],
    explicacion:
      'Se anota la presión cada hora y se compara la tendencia. Un descenso de 3 hPa en tres horas es una señal de atención.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
  {
    id: 'py-met-10',
    enunciado: '¿Qué información da el parte meteorológico marítimo?',
    opciones: [
      'Zona, validez, viento, mar, visibilidad y fenómenos',
      'Solo la temperatura del aire',
      'La lista de puertos y sus tasas',
      'El número de barcos en la zona',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El parte marítimo resume las condiciones previstas para una zona y un periodo.',
      'Incorrecto. La temperatura es solo un dato más.',
      'Incorrecto. Las tasas portuarias no forman parte del parte meteorológico.',
      'Incorrecto. El parte no cuenta barcos.',
    ],
    explicacion:
      'Antes de salir hay que identificar la zona, la hora del parte y su validez. Los avisos a navegantes se consultan aparte.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
  {
    id: 'py-met-11',
    enunciado: '¿Qué es el fetch?',
    opciones: [
      'La distancia sobre la que sopla el viento y genera olas',
      'La altura máxima de la ola',
      'El tiempo entre dos crestas',
      'La dirección de la corriente',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El fetch es la longitud de agua sobre la que el viento sopla sin obstáculos.',
      'Incorrecto. La altura de la ola es una consecuencia, no el fetch.',
      'Incorrecto. El tiempo entre crestas es el periodo.',
      'Incorrecto. La dirección de la corriente es otro dato.',
    ],
    explicacion:
      'A mayor fetch, mayor altura de ola para la misma velocidad de viento. Por eso una borrasca con mucho recorrido marítimo genera mar más grande.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
  {
    id: 'py-met-12',
    enunciado: '¿Qué se hace si la previsión empeora durante una travesía?',
    opciones: [
      'Revisar la derrota, fijar un puerto de refugio y decidir antes de que el tiempo empeore',
      'Mantener el rumbo sin cambios hasta el destino',
      'Aumentar la velocidad al máximo',
      'Apagar los instrumentos para ahorrar batería',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La decisión se toma pronto, con un plan alternativo y un puerto de refugio identificado.',
      'Incorrecto. Ignorar el cambio puede llevar a una situación peligrosa.',
      'Incorrecto. Aumentar la velocidad no siempre es seguro con mar gruesa.',
      'Incorrecto. Los instrumentos ayudan a navegar y a recibir avisos.',
    ],
    explicacion:
      'La derrota meteorológica se planifica con puntos de decisión. Si el viento o la mar superan el límite fijado, se cambia de rumbo o se entra a puerto.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT2',
  },
]
