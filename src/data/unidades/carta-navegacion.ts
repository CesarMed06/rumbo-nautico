import type { UnidadContenido } from './tipos'

export const unidadCartaNavegacion: UnidadContenido = {
  id: 'carta-navegacion',
  titulo: 'Carta de navegación',
  introduccion:
    'La carta es el mapa del mar: dibuja la costa, las profundidades y los faros, y permite trazar una derrota antes de mover el barco. En el examen del PER se pregunta cómo leerla, cómo situarse en ella y cómo corregir un rumbo.',
  secciones: [
    {
      id: 'que-es',
      titulo: 'Qué hay en una carta náutica',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Las cartas náuticas españolas las publica el Instituto Hidrográfico de la Marina. Se dibujan con la proyección Mercator, que deforma las distancias pero permite trazar rumbos como líneas rectas. La escala indica cuánto se ha reducido la realidad: en una carta 1:50.000, un centímetro son 500 metros.',
        },
        {
          tipo: 'lista',
          items: [
            'Sondas: números que indican la profundidad en metros, referidas a la bajamar escorada.',
            'Veriles: líneas que unen puntos de igual profundidad y delimitan los bajos.',
            'Faros y balizas: con su característica luminosa, su altura y su alcance.',
            'Rosa de los vientos: con el norte verdadero, el magnético y la declinación.',
            'Símbolos: fondos (arena, fango, roca), cables, zonas prohibidas y peligros.',
            'Escala y título: identifican la carta y permiten medir distancias.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Las cartas se actualizan',
          texto:
            'Un bajo nuevo, un faro apagado o una boya cambiada no salen en una carta vieja. Consulta los avisos a los navegantes y usa cartas actualizadas, también en la plotter.',
        },
      ],
    },
    {
      id: 'faros',
      titulo: 'Faros y características de la luz',
      bloques: [
        {
          tipo: 'texto',
            texto: 'Cada faro tiene una luz distinta para poder identificarlo de noche. La característica se lee en la carta y se comprueba mirando el reloj: el número de destellos y el intervalo no se repiten entre faros cercanos.',
        },
        {
          tipo: 'tabla',
          titulo: 'Características más comunes',
          cabecera: ['Abreviatura', 'Nombre', 'Cómo se ve'],
          filas: [
            ['F', 'Fija', 'Luz continua, sin apagarse'],
            ['Fl', 'Destellante', 'Destellos con menos luz que oscuridad'],
            ['Oc', 'Ocultación', 'Luz continua con ocultaciones cortas'],
            ['Iso', 'Isofase', 'Luz y oscuridad de igual duración'],
            ['Q', 'Centelleante', 'Destellos muy rápidos, más de 50 por minuto'],
            ['VQ', 'Centelleante rápido', 'Aún más rápido'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'Alcance geográfico: distancia a la que se ve la luz según la altura del faro y del observador.',
            'Alcance luminoso: distancia a la que la luz es visible con buena visibilidad.',
            'Un faro con sectores de color avisa de peligros: el sector rojo indica aguas peligrosas.',
            'La altura del faro y la elevación del observador suman alcance: por eso desde el palo se ve más lejos.',
          ],
        },
      ],
    },
    {
      id: 'situarse',
      titulo: 'Situarse en la carta',
      bloques: [
        {
          tipo: 'texto',
            texto: 'Situarse es saber en qué punto de la carta estás. Se puede hacer con la vista, con el GPS o con la carta, y lo normal es combinar métodos. En el examen se pregunta por los métodos clásicos, que no dependen de la batería.',
        },
        {
          tipo: 'lista',
          items: [
            'Por dos demarcaciones: se toma la demora a dos puntos conocidos, se trazan las líneas y el cruce es tu posición.',
            'Por una demora y una distancia: la demora da una línea y el radar o la distancia medida da el punto.',
            'Por enfilación u oposición: dos objetos alineados dan una línea recta segura.',
            'Por ángulo horizontal: con un sextante se mide el ángulo entre dos puntos y se busca en la carta.',
            'Con el GPS: da la posición directamente, pero hay que comprobarla con la carta y con la vista.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Dos líneas, un punto',
          texto:
            'Una sola demarcación no sitúa: solo dice que estás en una línea. Hacen falta dos líneas que se crucen, o una línea y una distancia. Y cuanto más se crucen en ángulo recto, más exacta es la posición.',
        },
      ],
    },
    {
      id: 'derrota-carta',
      titulo: 'Trazar una derrota',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Para ir de un punto a otro se traza la línea, se mide su dirección con el transportador y su longitud con la escala de latitudes. Después se corrige el rumbo por la declinación, el desvío, el abatimiento y la corriente, y se calcula el tiempo con la velocidad.',
        },
        {
          tipo: 'lista',
          items: [
            'Se marca el punto de salida y el de llegada, y se une con una recta.',
            'El ángulo de esa recta con el norte verdadero es el rumbo verdadero.',
            'La distancia se mide en la escala de latitudes, a la misma altura de la carta (no en la de longitudes).',
            'El tiempo se calcula con d = v × t, y se suma el efecto de la corriente.',
            'Si hay viento, se corrige el abatimiento antes de poner el rumbo al timón.',
            'Se anotan en la carta la hora de salida, el rumbo y las posiciones sucesivas.',
          ],
        },
        {
          tipo: 'tabla',
          titulo: 'Ejemplo de cálculo',
          cabecera: ['Dato', 'Valor'],
          filas: [
            ['Distancia', '12 millas'],
            ['Velocidad', '6 nudos'],
            ['Tiempo', '2 horas'],
            ['Rumbo verdadero', '095'],
            ['Corrección total', '+5 (este)'],
            ['Rumbo de compás', '090'],
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'El rumbo se corrige, no se adivina',
          texto:
            'Poner el rumbo de la carta directamente en el compás es un error clásico: la declinación y el desvío pueden sumar varios grados. A 10 millas, cinco grados de error son casi una milla de desvío.',
        },
      ],
    },
    {
      id: 'corrientes-carta',
      titulo: 'Corrientes y abatimiento en la carta',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La corriente empuja el barco mientras navega, y el viento lo abate. En la carta, la corriente se representa con flechas y su intensidad en nudos. Para compensarla se traza el rumbo verdadero y se suma el vector de la corriente.',
        },
        {
          tipo: 'lista',
          items: [
            'Corriente a favor: se suma a la velocidad del barco.',
            'Corriente en contra: se resta y hay que prever más tiempo.',
            'Corriente de través: obliga a poner un rumbo distinto al de la derrota.',
            'El abatimiento del viento se corrige poniendo el rumbo hacia el lado de donde viene el viento.',
            'Con corriente fuerte, cerca de cabos y bocanas, conviene trazar la derrota antes de salir.',
          ],
        },
      ],
    },
  ],
  resumen: [
    'La carta usa proyección Mercator y escala: 1:50.000 significa que 1 cm son 500 m.',
    'Las sondas están referidas a la bajamar escorada; la sonda real suma la altura de la marea.',
    'Faros: F fija, Fl destellante, Oc ocultación, Iso isofase, Q centelleante.',
    'Para situarse hacen falta dos líneas que se crucen: dos demoras, o demora y distancia.',
    'El rumbo de la carta es verdadero: hay que corregirlo con declinación y desvío antes de ponerlo en el compás.',
    'La distancia se mide en la escala de latitudes; la corriente y el abatimiento se compensan trazando vectores.',
  ],
}
