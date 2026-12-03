import type { UnidadContenido } from './tipos'

export const unidadMeteorologia: UnidadContenido = {
  id: 'meteorologia',
  titulo: 'Meteorología',
  introduccion:
    'El tiempo decide si sales o te quedas, y también cómo vuelves. Esta unidad explica lo justo para leer un parte, entender qué significan las isobaras y saber cuándo el viento va a cambiar. No hace falta ser físico: hace falta mirar el cielo y el barómetro.',
  secciones: [
    {
      id: 'presion',
      titulo: 'Presión, isobaras y borrascas',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El aire pesa y esa presión se mide en hectopascales (hPa). En el mapa del tiempo, las líneas que unen puntos con la misma presión son las isobaras. Cuanto más juntas están, más viento hace: el aire corre de las zonas de más presión a las de menos.',
        },
        {
          tipo: 'lista',
          items: [
            'Anticiclón: presión alta (más de 1013 hPa). Tiempo estable, poco viento y, a veces, niebla o calima.',
            'Borrasca o depresión: presión baja. Tiempo inestable, nubes, lluvia y viento fuerte.',
            'En el hemisferio norte, el viento gira en sentido horario alrededor del anticiclón y antihorario alrededor de la borrasca.',
            'Un descenso rápido del barómetro anuncia viento y mal tiempo; una subida lenta, mejoría.',
            'El frente frío llega con nubes de tormenta, chubascos y un cambio brusco de viento.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'La regla del barómetro',
          texto:
            'Si el barómetro baja 3 hPa en tres horas, prepárate: el viento va a arreciar. Si sube, el tiempo se asienta. Es el instrumento más barato y el que más avisa.',
        },
      ],
    },
    {
      id: 'vientos',
      titulo: 'Cómo se llama el viento y cuánto sopla',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El viento se nombra por el punto de donde viene: el levante viene del este, el poniente del oeste. Su fuerza se mide con la escala Beaufort, que va de 0 (calma) a 12 (huracán) y relaciona la velocidad con el estado de la mar.',
        },
        {
          tipo: 'tabla',
          titulo: 'Escala Beaufort (resumen)',
          cabecera: ['Fuerza', 'Nudos', 'Qué se ve en el mar'],
          filas: [
            ['0 a 1', '0 a 3', 'Calma o rizado: el mar está como un espejo o con olas muy pequeñas'],
            ['2 a 3', '4 a 10', 'Brisa ligera: olas pequeñas, sin espuma'],
            ['4 a 5', '11 a 21', 'Brisa moderada a fresca: olas con algunas crestas blancas'],
            ['6', '22 a 27', 'Viento fresco: franjas de espuma, olas grandes'],
            ['7 a 8', '28 a 40', 'Fuerte: la espuma se extiende, el mar se encrespa'],
            ['9 a 10', '41 a 55', 'Muy fuerte: olas altas, visibilidad reducida por el rocío'],
            ['11 a 12', '56 o más', 'Tempestad a huracán: mar completamente blanca'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'Brisa marina: de día sopla del mar hacia la tierra porque la tierra se calienta antes.',
            'Brisa terrestre: de noche sopla de la tierra al mar, más floja que la marina.',
            'Alisios: vientos constantes que soplan de los trópicos hacia el ecuador.',
            'Vientos locales del Mediterráneo: tramontana (del norte), mistral, levante y poniente.',
            'Un viento que gira a la derecha (rodeo) suele indicar que la borrasca se aleja; si gira a la izquierda, puede empeorar.',
          ],
        },
      ],
    },
    {
      id: 'nubes',
      titulo: 'Las nubes dicen lo que va a pasar',
      bloques: [
        {
          tipo: 'tabla',
          titulo: 'Nubes y tiempo',
          cabecera: ['Nube', 'Aspecto', 'Qué anuncia'],
          filas: [
            ['Cirros', 'Filamentos altos y blancos', 'Buen tiempo hoy, cambio en uno o dos días'],
            ['Cúmulos', 'Copos blancos con base plana', 'Buen tiempo si son pequeños y dispersos'],
            ['Cumulonimbos', 'Torre alta, base oscura, yunque arriba', 'Tormenta, chubascos fuertes y rachas'],
            ['Estratos', 'Capa gris baja y uniforme', 'Llovizna, niebla y poca visibilidad'],
            ['Nimboestratos', 'Capa gris oscura y espesa', 'Lluvia continua y viento'],
            ['Altocúmulos', 'Bancos grises en el cielo medio', 'Cambio de tiempo en las próximas horas'],
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Cielo de tormenta',
          texto:
            'Si ves un cumulonimbo crecer, con la base muy oscura y el yunque encima, no te acerques: ahí hay rachas de 40 nudos, granizo y rayos. En el mar, la tormenta se rodea, no se atraviesa.',
        },
      ],
    },
    {
      id: 'niebla',
      titulo: 'Niebla y visibilidad reducida',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La niebla es el fenómeno que más accidentes causa cerca de la costa: no ves, no te ven y el radar no siempre distingue a un velero pequeño. En visibilidad reducida se navega con precaución, con las señales acústicas puestas y con la radio encendida.',
        },
        {
          tipo: 'lista',
          items: [
            'Niebla de radiación: se forma de noche con cielo despejado y poco viento; se levanta con el sol.',
            'Niebla de advección: llega con viento cálido y húmedo sobre agua fría; puede durar días.',
            'Se reduce la velocidad, se encienden las luces y se hacen las señales de niebla.',
            'Se escucha siempre el canal 16 y se sigue la posición en el GPS.',
            'Si la niebla te pilla cerca de la costa, es mejor fondear en un sitio seguro que seguir navegando a ciegas.',
          ],
        },
      ],
    },
    {
      id: 'prevision',
      titulo: 'Leer la previsión antes de salir',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'En España, el parte oficial es el de AEMET. Para la náutica se consultan los boletines de costas, que dan viento, mar y visibilidad por zonas. También informan los avisos por fenómenos adversos: viento, olas, niebla y tormentas.',
        },
        {
          tipo: 'lista',
          items: [
            'Mira el parte la víspera y otra vez justo antes de salir: cambia más de lo que parece.',
            'Comprueba la fuerza y la dirección del viento previstas, y la altura y el período de las olas.',
            'Los avisos de nivel amarillo, naranja o rojo indican gravedad creciente: rojo es no salir.',
            'Escucha los canales de radio de Salvamento y consulta las aplicaciones oficiales.',
            'Si el pronóstico es dudoso, elige un plan B dentro de puerto o de aguas abrigadas.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'El mar no perdona la prisa',
          texto:
            'Salir con aviso de temporal porque «ya estaba todo preparado» es el error más caro. La mar espera, la tripulación no: se vuelve otro día.',
        },
      ],
    },
  ],
  resumen: [
    'Isobaras juntas = viento fuerte. Anticiclón estable; borrasca, mal tiempo.',
    'En el hemisferio norte el viento gira a favor de las agujas del reloj en los anticiclones y al revés en las borrascas.',
    'Barómetro: si baja 3 hPa en tres horas, arreciará el viento.',
    'Beaufort relaciona nudos y estado de la mar: de 0 a 12; a partir de 6 el mar se pone serio.',
    'Cumulonimbos = tormenta y rachas; se rodean, no se atraviesan.',
    'Con niebla: velocidad reducida, señales acústicas, luces y canal 16. Mejor fondear que navegar a ciegas.',
  ],
}
