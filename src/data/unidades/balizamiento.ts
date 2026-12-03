import type { UnidadContenido } from './tipos'

export const unidadBalizamiento: UnidadContenido = {
  id: 'balizamiento',
  titulo: 'Balizamiento',
  introduccion:
    'Las boyas son las señales de tráfico del mar. Si sabes leer su forma, su color, su marca de tope y su luz, sabes por dónde se entra a un puerto, dónde hay un peligro y por dónde no se debe pasar. En España se aplica el sistema IALA, región A.',
  secciones: [
    {
      id: 'sistema',
      titulo: 'El sistema IALA y la región A',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El balizamiento marítimo se rige por el sistema IALA, que divide el mundo en dos regiones. En la región A, que incluye Europa, las marcas laterales de babor son rojas y las de estribor verdes. En la región B, que incluye América, es al revés.',
        },
        {
          tipo: 'destacado',
          titulo: 'Regla de oro de la región A',
          texto:
            'Entrando a puerto desde el mar: rojo a babor, verde a estribor. Saliendo hacia el mar se invierte todo. Si dudas, piensa en el sentido de la marcha antes de elegir el lado.',
        },
        {
          tipo: 'lista',
          items: [
            'Las marcas laterales pueden ser boyas, balizas fijas o espeques, y llevan un número o una letra.',
            'Los canales secundarios se balizan con marcas laterales más pequeñas, a menudo verdes y rojas juntas.',
            'De noche, la luz de babor es roja y la de estribor verde, igual que las luces del barco.',
          ],
        },
      ],
    },
    {
      id: 'laterales',
      titulo: 'Marcas laterales',
      bloques: [
        {
          tipo: 'tabla',
          titulo: 'Marcas laterales en la región A',
          cabecera: ['Marca', 'Color y forma', 'Marca de tope', 'Luz'],
          filas: [
            ['Babor', 'Roja, cilíndrica o boya', 'Cilindro rojo', 'Roja, destellos'],
            ['Estribor', 'Verde, cónica', 'Cono verde', 'Verde, destellos'],
            ['Canal preferente a babor', 'Roja y verde, cilíndrica', 'Cilindro rojo', 'Roja, destellos'],
            ['Canal preferente a estribor', 'Verde y roja, cónica', 'Cono verde', 'Verde, destellos'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'Las marcas de canal preferente indican que el canal principal pasa por un lado. El color que domina es el del lado por el que se debe pasar: si la marca es roja con una franja verde, el canal va por babor de la marca y se pasa dejándola a estribor.',
        },
        {
          tipo: 'destacado',
          titulo: 'Cuidado con la inversión',
          texto:
            'La misma boya verde que al entrar te dice «pasa por mi izquierda» te está diciendo «pasa por mi derecha» cuando sales. El balizamiento se lee siempre en el sentido de la navegación segura, no en el sentido en que tú vas.',
        },
      ],
    },
    {
      id: 'cardinales',
      titulo: 'Marcas cardinales',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Una marca cardinal indica dónde está el agua navegable respecto a un peligro: al norte, al sur, al este o al oeste. Se reconocen por sus dos conos negros y por su luz blanca. Son las más útiles cuando navegas cerca de un bajo o de una roca.',
        },
        {
          tipo: 'tabla',
          titulo: 'Cómo reconocer cada cardinal',
          cabecera: ['Cardinal', 'Conos', 'Color', 'Luz'],
          filas: [
            ['Norte', 'Los dos vértices hacia arriba', 'Negro arriba, amarillo abajo', 'Centelleos sin parar'],
            ['Sur', 'Los dos vértices hacia abajo', 'Amarillo arriba, negro abajo', '6 centelleos + 1 destello largo cada 10 o 15 s'],
            ['Este', 'Opuestos por las bases (rombo)', 'Negro con franja amarilla', '3 centelleos cada 5 o 10 s'],
            ['Oeste', 'Opuestos por los vértices (copa)', 'Amarillo con franja negra', '9 centelleos cada 10 o 15 s'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'Los conos apuntan siempre hacia el agua navegable: si apuntan abajo, el agua está al sur de la marca.',
            'Las cardinales se colocan al norte, sur, este u oeste de un peligro, nunca encima.',
            'Su luz es siempre blanca y su ritmo no se parece al de ninguna otra marca.',
            'Truco del reloj: 3 destellos Este, 6 Sur, 9 Oeste; Norte no tiene grupo, centellea sin parar.',
          ],
        },
      ],
    },
    {
      id: 'peligro-aguas',
      titulo: 'Peligro aislado, aguas seguras y marcas especiales',
      bloques: [
        {
          tipo: 'tabla',
          titulo: 'Otras marcas del sistema',
          cabecera: ['Marca', 'Qué significa', 'Aspecto', 'Luz'],
          filas: [
            ['Peligro aislado', 'Un peligro pequeño rodeado de agua navegable', 'Negra con una o más franjas rojas; dos esferas negras de tope', '2 destellos blancos cada 5 s'],
            ['Aguas seguras', 'Agua navegable alrededor; sirve de recalada o de eje de canal', 'Franjas verticales rojas y blancas; una esfera roja de tope', 'Isofase, ocultación o 1 destello largo cada 10 s'],
            ['Marca especial', 'Zonas marcadas en las cartas: boyas de baño, cañerías, zonas de pesca', 'Amarilla; tope en aspa (X) amarillo', 'Amarilla, cualquier ritmo'],
            ['Nueva peligro', 'Peligro recién descubierto y no cartografiado', 'Franjas verticales azules y amarillas', 'Azul y amarilla, alternando'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'La marca de peligro aislado se coloca justo encima del peligro, no al lado: si la ves, el agua navegable está alrededor. La de aguas seguras es la típica boya de entrada a un puerto o de recalada: te dice que por ahí se puede pasar sin problema.',
        },
        {
          tipo: 'destacado',
          titulo: 'No todas las boyas son del sistema IALA',
          texto:
            'Las boyas amarillas de las playas suelen ser de baño o de instalaciones acuícolas, y las de los clubes náuticos pueden ser de fondeo. Antes de pasar cerca de una boya que no conoces, míralas en la carta y reduce la velocidad.',
        },
      ],
    },
    {
      id: 'playas',
      titulo: 'Balizamiento de playas y señales de baño',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Además del balizamiento marítimo, en las playas hay boyas y banderas que no son del sistema IALA pero que obligan igual. Un canal balizado de baño no se puede cruzar con el barco, ni despacio.',
        },
        {
          tipo: 'lista',
          items: [
            'Banderas rojas y amarillas: prohibición o precaución de baño; nunca se navega por dentro de la zona balizada.',
            'Boyas amarillas de canal de baño: delimitan la zona de bañistas; hay que rodearlas por fuera.',
            'Boya de fondeo: indica una zona donde se puede fondear, no un canal.',
            'Cerca de la orilla, la velocidad se reduce al mínimo y se vigila siempre el agua, aunque no haya boyas.',
          ],
        },
      ],
    },
  ],
  resumen: [
    'Región A: rojo a babor y verde a estribor al entrar a puerto; al salir, se invierte.',
    'Las cardinales indican dónde está el agua navegable: conos arriba (N), abajo (S), rombo (E), copa (O).',
    'Truco del reloj: 3 destellos Este, 6 Sur, 9 Oeste; Norte centellea sin parar.',
    'Peligro aislado: negra con franjas rojas y dos esferas; el agua navegable está alrededor.',
    'Aguas seguras: franjas rojas y blancas, esfera roja; es la boya de entrada o recalada.',
    'Las boyas amarillas son especiales: baños, fondeos, instalaciones. Nunca se pasa por dentro de una zona de baño.',
  ],
}
