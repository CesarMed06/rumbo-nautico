import type { Pregunta } from './tipos'

export const preguntasCyMeteorologia: Pregunta[] = [
  {
    id: 'cy-met-01',
    enunciado: '¿Qué son los alisios?',
    opciones: [
      'Vientos constantes que soplan de los trópicos hacia el ecuador',
      'Vientos polares que soplan hacia el este',
      'Brisas locales de montaña',
      'Corrientes marinas cálidas',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Los alisios soplan desde las altas presiones subtropicales hacia la ZCIT.',
      'Incorrecto. Los vientos polares son otra banda de circulación.',
      'Incorrecto. Las brisas de montaña son locales.',
      'Incorrecto. Los alisios son vientos, no corrientes.',
    ],
    explicacion:
      'En el hemisferio norte los alisios soplan del noreste; en el sur, del sureste. Son más fuertes en invierno y sostienen la navegación oceánica.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
  {
    id: 'cy-met-02',
    enunciado: '¿Qué es la Zona de Convergencia Intertropical?',
    opciones: [
      'Una banda de nubes y chubascos cerca del ecuador',
      'Una zona de altas presiones en el polo',
      'El límite entre dos frentes fríos',
      'Una corriente de marea',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La ZCIT es una banda de convergencia con nubes, chubascos y calmas.',
      'Incorrecto. Las altas presiones polares son otra cosa.',
      'Incorrecto. El límite entre frentes es un frente ocluido.',
      'Incorrecto. La ZCIT no es una corriente.',
    ],
    explicacion:
      'La ZCIT se desplaza con la estación y puede dejar tormentas y calmas. Los navegantes la cruzan buscando el paso más favorable.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
  {
    id: 'cy-met-03',
    enunciado: 'En el hemisferio norte, ¿en qué sentido giran los vientos de un ciclón tropical?',
    opciones: ['Antihorario', 'Horario', 'Hacia el polo', 'No giran'],
    correcta: 0,
    explicaciones: [
      'Correcto. En el hemisferio norte el ciclón gira en sentido antihorario.',
      'Incorrecto. El sentido horario corresponde al hemisferio sur.',
      'Incorrecto. El viento rodea el centro, no va directamente al polo.',
      'Incorrecto. El ciclón tiene una circulación cerrada.',
    ],
    explicacion:
      'La fuerza de Coriolis desvía el viento hacia la derecha en el hemisferio norte. Por eso la circulación ciclónica es antihoraria.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
  {
    id: 'cy-met-04',
    enunciado: '¿Qué es el ojo de un ciclón tropical?',
    opciones: [
      'Una zona central de calma relativa rodeada por la pared de vientos más fuertes',
      'La zona de vientos máximos',
      'El borde exterior de la borrasca',
      'La nube que produce el granizo',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. En el ojo hay calma relativa, pero la pared que lo rodea tiene los vientos más fuertes.',
      'Incorrecto. Los vientos máximos están en la pared del ojo.',
      'Incorrecto. El borde exterior tiene vientos menos intensos.',
      'Incorrecto. El granizo no define el ojo.',
    ],
    explicacion:
      'El paso del ojo puede dar una falsa calma. Hay que esperar a que pase la pared y no salir de la seguridad antes de tiempo.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
  {
    id: 'cy-met-05',
    enunciado: 'En el hemisferio norte, ¿qué semicírculo de un ciclón es el más peligroso?',
    opciones: [
      'El semicírculo derecho respecto a la trayectoria',
      'El semicírculo izquierdo respecto a la trayectoria',
      'El semicírculo delantero, siempre',
      'El semicírculo trasero, siempre',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El semicírculo derecho es el peligroso porque el viento y el avance del ciclón se suman.',
      'Incorrecto. El izquierdo es el semicírculo navegable.',
      'Incorrecto. La peligrosidad depende del lado respecto a la trayectoria.',
      'Incorrecto. El trasero no es el más peligroso por definición.',
    ],
    explicacion:
      'En el semicírculo peligroso el viento empuja hacia la trayectoria del ciclón. La maniobra busca alejarse del centro y de ese semicírculo.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
  {
    id: 'cy-met-06',
    enunciado: '¿Qué caracteriza a un frente cálido?',
    opciones: [
      'Lluvia continua y nubes que bajan y se espesan',
      'Chubascos cortos y viento racheado',
      'Cielo despejado y presión estable',
      'Niebla de irradiación',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El frente cálido asciende sobre el aire frío y deja lluvia continua.',
      'Incorrecto. Los chubascos son más propios del frente frío.',
      'Incorrecto. El frente cálido no suele dejar cielo despejado.',
      'Incorrecto. La niebla de irradiación es otro fenómeno.',
    ],
    explicacion:
      'La secuencia típica es cirros, altostratos, nimboestratos y lluvia. La visibilidad empeora y el viento rola.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
  {
    id: 'cy-met-07',
    enunciado: '¿Qué es la altura significativa de las olas?',
    opciones: [
      'La media del tercio de olas más altas',
      'La altura de la ola más grande registrada',
      'La altura media de todas las olas',
      'La altura de la ola en la rompiente',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La altura significativa es la media del tercio de olas más altas.',
      'Incorrecto. La ola máxima puede superar bastante la significativa.',
      'Incorrecto. La media de todas las olas es menor.',
      'Incorrecto. La rompiente es un fenómeno costero.',
    ],
    explicacion:
      'Los partes dan la altura significativa. Una ola individual puede ser casi el doble, por eso se deja margen al planificar.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
  {
    id: 'cy-met-08',
    enunciado: '¿Qué indica un mapa de 500 hPa?',
    opciones: [
      'La circulación en niveles medios y las vaguadas',
      'La temperatura del agua en superficie',
      'La altura de la marea',
      'La posición de los faros',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El mapa de 500 hPa muestra la circulación en altura y ayuda a prever vaguadas y dorsales.',
      'Incorrecto. La temperatura del agua no se lee en ese mapa.',
      'Incorrecto. La marea no se representa en 500 hPa.',
      'Incorrecto. Los faros no aparecen en un mapa meteorológico.',
    ],
    explicacion:
      'Una vaguada en altura favorece la inestabilidad y el desarrollo de borrascas. La dorsal se asocia a tiempo más estable.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
  {
    id: 'cy-met-09',
    enunciado: '¿Qué es una oclusión?',
    opciones: [
      'La unión de un frente cálido y uno frío alrededor de una borrasca',
      'Una zona de calma en el ecuador',
      'Un viento local de costa',
      'Una corriente de marea',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. En una oclusión el frente frío alcanza al cálido y los dos se unen.',
      'Incorrecto. La calma ecuatorial es la ZCIT.',
      'Incorrecto. El viento local es otro fenómeno.',
      'Incorrecto. La corriente de marea no es una oclusión.',
    ],
    explicacion:
      'La oclusión suele aparecer en borrascas maduras. Puede dejar lluvia y viento, y marca el inicio del debilitamiento del sistema.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
  {
    id: 'cy-met-10',
    enunciado: '¿Qué significa que el barómetro baje 3 hPa en tres horas?',
    opciones: [
      'Una señal de atención por la posible llegada de mal tiempo',
      'Que la marea va a subir',
      'Que el viento va a parar',
      'Que la temperatura del agua sube',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Un descenso rápido es una señal de que se acerca una borrasca o un frente.',
      'Incorrecto. La marea no se mide con el barómetro.',
      'Incorrecto. El descenso suele anunciar más viento.',
      'Incorrecto. La temperatura no se deduce de la presión.',
    ],
    explicacion:
      'La tendencia se anota cada hora. Un descenso de 3 hPa en tres horas justifica revisar la previsión y preparar la maniobra.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
  {
    id: 'cy-met-11',
    enunciado: '¿Qué es la mar de fondo larga?',
    opciones: [
      'Olas de periodo largo que llegan de un temporal lejano',
      'Olas generadas por el viento local',
      'La corriente que sigue a la marea',
      'El agua que entra por la borda',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La mar de fondo larga procede de un temporal lejano y tiene periodo largo.',
      'Incorrecto. Esa es la mar de viento.',
      'Incorrecto. La corriente de marea es horizontal.',
      'Incorrecto. El agua embarcada no es mar de fondo.',
    ],
    explicacion:
      'Puede llegar con buen tiempo local y romper en aguas poco profundas. Hay que preverla al acercarse a la costa.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
  {
    id: 'cy-met-12',
    enunciado: '¿Qué se busca con una derrota meteorológica?',
    opciones: [
      'Evitar las zonas de mal tiempo aunque la distancia sea mayor',
      'Llegar siempre por el camino más corto',
      'Navegar siempre cerca de la costa',
      'Evitar el uso del barómetro',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La derrota meteorológica prioriza la seguridad y el confort sobre la distancia.',
      'Incorrecto. El camino más corto puede cruzar una borrasca.',
      'Incorrecto. La costa no siempre es más segura.',
      'Incorrecto. El barómetro es una herramienta útil.',
    ],
    explicacion:
      'Se comparan modelos, se identifican los sistemas y se elige una ruta que evite vientos fuertes y mar gruesa. La seguridad manda sobre las millas.',
    fuente: 'RD 875/2014, módulo genérico de CY · UT1',
  },
]
