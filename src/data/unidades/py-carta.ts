import type { UnidadContenido } from './tipos'

export const unidadPyCarta: UnidadContenido = {
  id: 'py-nav-carta',
  titulo: 'Navegación por carta',
  introduccion:
    'La carta náutica es la herramienta de trabajo del módulo de navegación. En PY se resuelven situaciones, derrotas, correcciones y ejercicios de marea con carta y publicaciones oficiales.',
  secciones: [
    {
      id: 'carta',
      titulo: 'La carta y sus escalas',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La carta náutica representa la costa, los fondos, los peligros y las ayudas a la navegación. La escala indica la relación entre la carta y la realidad. Una carta de escala grande (1:25.000) muestra más detalle que una de escala pequeña (1:1.000.000).',
        },
        {
          tipo: 'tabla',
          titulo: 'Tipos de carta',
          cabecera: ['Tipo', 'Uso', 'Escala orientativa'],
          filas: [
            ['De aproximación', 'Entrada a puerto y aguas costeras', '1:25.000 a 1:50.000'],
            ['Costera', 'Navegación de cabotaje', '1:50.000 a 1:250.000'],
            ['General', 'Travesías y planificación', '1:250.000 a 1:1.000.000'],
            ['De arrastre', 'Zonas de pesca', 'Variable'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'El norte de la carta es el norte verdadero.',
            'Las sondas se expresan en metros y se refieren al cero hidrográfico.',
            'Los símbolos de peligro, veril, faros y balizas están en la leyenda de la carta.',
            'La carta se corrige con los avisos a navegantes.',
          ],
        },
      ],
    },
    {
      id: 'situacion',
      titulo: 'Situarse y trazar una derrota',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Para situarse se usan demoras a objetos conocidos, distancias de radar o GPS, y la estima. Dos demoras que se cortan en un ángulo adecuado dan una posición fiable. Si las demoras son casi paralelas, el error crece.',
        },
        {
          tipo: 'lista',
          items: [
            'Marca la posición con un punto y la hora.',
            'Traza la derrota con el rumbo verdadero y mide la distancia con el compás de puntas.',
            'Corrige el rumbo por la corriente y el abatimiento antes de dibujar.',
            'Comprueba que la derrota no cruza bajos, veriles ni zonas prohibidas.',
            'Anota los puntos de recalada y las derrotas de escape.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Una posición no es una certeza',
          texto:
            'Toda posición tiene un error. Cuanto más cerca de la costa, más importante es confirmarla con varias fuentes y no fiarse de un solo instrumento.',
        },
      ],
    },
    {
      id: 'correcciones',
      titulo: 'Corrección total, abatimiento y corriente',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La corrección total corrige la diferencia entre el norte verdadero y la aguja. El abatimiento es el desvío por el viento. La corriente desplaza el barco sobre el fondo. Los tres efectos se aplican en orden y con signo.',
        },
        {
          tipo: 'tabla',
          titulo: 'De la aguja a la carta',
          cabecera: ['Paso', 'Operación', 'Ejemplo'],
          filas: [
            ['Rumbo de aguja', 'Dato del compás', '045°'],
            ['Corrección total', 'Sumar dm y dv con signo', '3° W + 1° W = 4° W'],
            ['Rumbo verdadero', 'Ra + Ct', '045° − 4° = 041°'],
            ['Abatimiento', 'Corregir hacia barlovento', 'Si abate 5° a sotavento, rumbo 046°'],
            ['Corriente', 'Corregir el vector', 'Se suma el vector de corriente'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'Para pasar de rumbo verdadero a rumbo de aguja se hace el camino inverso: se resta la corrección total y se compensa el abatimiento. Conviene dibujar el esquema y comprobar el resultado en la carta.',
        },
      ],
    },
    {
      id: 'ejercicios',
      titulo: 'Ejercicios de carta y mareas',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Los ejercicios de carta suelen pedir una posición, una distancia, un rumbo para llegar a un punto o una hora de llegada. Los de marea piden la sonda en un momento, la hora de pleamar o el calado máximo para entrar a un puerto.',
        },
        {
          tipo: 'lista',
          items: [
            'Lee el enunciado dos veces y anota los datos con sus unidades.',
            'Dibuja el esquema antes de calcular.',
            'Comprueba la escala de la carta y la unidad de las sondas.',
            'En mareas, interpola entre pleamar y bajamar y aplica la corrección por presión.',
            'Revisa si el resultado es coherente con la carta y con la hora.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'El error más común',
          texto:
            'Aplicar la corrección total al revés. Si la corrección es Oeste, el rumbo verdadero es menor que el de aguja. Si es Este, es mayor.',
        },
      ],
    },
  ],
  resumen: [
    'La escala de la carta indica el nivel de detalle.',
    'Dos demoras que se cortan con buen ángulo dan una posición fiable.',
    'La corrección total se aplica con signo: Este positivo, Oeste negativo.',
    'El abatimiento se corrige hacia barlovento.',
    'En mareas se interpola entre pleamar y bajamar.',
  ],
  recursos: [
    {
      tipo: 'oficial',
      titulo: 'Instituto Hidrográfico de la Marina · Cartas',
      descripcion: 'Catálogo de cartas náuticas y publicaciones oficiales.',
      url: 'https://www.armada.mde.es/ihm/',
    },
  ],
}
