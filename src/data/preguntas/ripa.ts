import type { Pregunta } from './tipos'

export const preguntasRipa: Pregunta[] = [
  {
    id: 'r6-1',
    enunciado:
      'Navegando a motor de noche ve por su costado de estribor las dos luces de tope y la luz roja de un buque que se aproxima con riesgo de abordaje. ¿En qué situación está?',
    opciones: [
      'Alcance: sigue a rumbo y mantiene rumbo y velocidad',
      'Cruce: es el buque que sigue a rumbo y mantiene rumbo y velocidad',
      'Alcance: cede el paso y se aparta de la derrota del otro',
      'Cruce: cede el paso y se aparta de la derrota del otro',
    ],
    correcta: 3,
    explicaciones: [
      'Incorrecto. En un alcance el otro buque estaría por la popa, no por el través de estribor.',
      'Incorrecto. Al verlo por estribor, es usted quien debe maniobrar.',
      'Incorrecto. No es un alcance, es un cruce.',
      'Correcto. En un cruce, el buque que ve al otro por su costado de estribor cede el paso y se mantiene apartado de su derrota.',
    ],
    explicacion:
      'Regla 15: si el otro buque está por tu estribor, te apartas. Si está por tu babor, sigue a rumbo y velocidad.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT6',
  },
  {
    id: 'r6-2',
    enunciado:
      'Dos veleros se aproximan con riesgo de abordaje, cada uno con el viento por una banda distinta. ¿Quién se aparta?',
    opciones: [
      'Los dos caen a estribor',
      'Los dos caen a babor',
      'El que lleva el viento por babor se aparta',
      'El que lleva el viento por estribor se aparta',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. Caer a estribor los dos es la maniobra de los buques a motor en vuelta encontrada.',
      'Incorrecto. Caer a babor puede llevar al otro buque justo a tu proa.',
      'Correcto. Con el viento por bandas contrarias, la regla 12 hace ceder al velero que lo recibe por su costado de babor.',
      'Incorrecto. El que lleva el viento por estribor sigue a rumbo y velocidad: el que cede es el de babor.',
    ],
    explicacion:
      'Regla 12: con el viento por bandas contrarias cede el velero que lo lleva por babor. Si los dos lo llevan por la misma banda, cede el que está a barlovento.',
    fuente: 'RIPA, regla 12 · RD 875/2014, UT6',
  },
  {
    id: 'r6-3',
    enunciado: 'Navegando con visibilidad reducida, es obligatorio:',
    opciones: [
      'Nada especial si se lleva radar',
      'Emitir las señales acústicas de la regla 35 y navegar a velocidad de seguridad',
      'Fondear hasta que despeje',
      'Navegar pegado a la costa',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El radar ayuda, pero no exime de las señales ni de la velocidad de seguridad.',
      'Correcto. Se navega a velocidad de seguridad, con vigilancia y con las señales acústicas de visibilidad reducida.',
      'Incorrecto. Fondear en un canal es peligroso y puede estar prohibido.',
      'Incorrecto. La costa con niebla es el peor sitio: hay tráfico y peligros.',
    ],
    explicacion:
      'En niebla se oye antes de ver. Las señales acústicas avisan a los demás de dónde estás y qué estás haciendo.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT6',
  },
  {
    id: 'r6-4',
    enunciado:
      'Un buque de eslora inferior a 7 metros está dedicado a operaciones de buceo y conserva capacidad de maniobra. De noche:',
    opciones: [
      'No tiene ninguna obligación por su eslora',
      'Debe exhibir tres luces todo horizonte en línea vertical: roja, blanca y roja',
      'Puede usar una linterna blanca en lugar de las luces reglamentarias',
      'Debe exhibir dos luces de tope',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La eslora reducida no le exime: la excepción de los buques pequeños de la regla 27 no se aplica a los dedicados a operaciones de buceo.',
      'Correcto. Es un buque con capacidad de maniobra restringida: tres luces todo horizonte en vertical, roja la superior y la inferior y blanca la central.',
      'Incorrecto. La linterna blanca es el recurso de los buques pequeños que no pueden exhibir sus luces, pero no cubre a los dedicados al buceo.',
      'Incorrecto. Las luces de tope son de los buques a motor en navegación.',
    ],
    explicacion:
      'Las operaciones de buceo con capacidad de maniobra restringida se señalizan como buque de maniobra restringida (regla 27): tres luces roja-blanca-roja y, de día, la bandera internacional A, que avisa de que hay buzos en el agua y hay que pasar despacio y lejos.',
    fuente: 'RIPA, regla 27 · RD 875/2014, UT6',
  },
  {
    id: 'r6-5',
    enunciado:
      'En una situación de cruce entre dos buques de propulsión mecánica, con riesgo de abordaje:',
    opciones: [
      'El que alcanza se aparta',
      'Los dos caen a estribor',
      'El que tiene al otro por su costado de babor se aparta',
      'El que tiene al otro por su costado de estribor se aparta',
    ],
    correcta: 3,
    explicaciones: [
      'Incorrecto. Eso es un alcance, no un cruce.',
      'Incorrecto. Caer a estribor los dos es para la vuelta encontrada.',
      'Incorrecto. Si el otro está por tu babor, sigues a rumbo y velocidad.',
      'Correcto. El buque que ve al otro por su estribor cede el paso y, si es posible, pasa por la popa del otro.',
    ],
    explicacion:
      'Antes de aplicar la regla del cruce hay que descartar alcance y vuelta encontrada: son situaciones distintas con reglas distintas.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT6',
  },
  {
    id: 'r6-6',
    enunciado: 'Un velero navega a vela y además con el motor en marcha. A efectos del RIPA:',
    opciones: [
      'Es un buque de vela, porque lleva las velas izadas',
      'Es un buque de propulsión mecánica',
      'Es un buque sin gobierno',
      'Es un buque con capacidad de maniobra restringida',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Las velas izadas no cambian su condición si usa el motor.',
      'Correcto. Si utiliza la máquina propulsora, se considera buque de propulsión mecánica y pierde la prioridad del velero.',
      'Incorrecto. Sin gobierno es un buque que no puede maniobrar como exige el reglamento.',
      'Incorrecto. La capacidad de maniobra restringida es otra condición, no esta.',
    ],
    explicacion:
      'Es una pregunta clásica: velas izadas y motor en marcha no dan prioridad de velero. Además, de día hay que exhibir un cono con el vértice hacia abajo.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT6',
  },
  {
    id: 'r6-7',
    enunciado: 'El buque que «sigue a rumbo»:',
    opciones: [
      'Debe mantener rumbo y velocidad',
      'Debe caer siempre a estribor',
      'Puede cambiar de rumbo cuando quiera',
      'Es siempre el de menor eslora',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Mantiene rumbo y velocidad para que el otro pueda maniobrar con seguridad.',
      'Incorrecto. Caer a estribor es la maniobra de la vuelta encontrada.',
      'Incorrecto. Solo puede maniobrar cuando el otro no cumple o el abordaje es inminente.',
      'Incorrecto. La eslora no decide quién sigue a rumbo.',
    ],
    explicacion:
      'Si el buque que debe ceder no maniobra, el que sigue a rumbo puede actuar para evitar el abordaje. Pero no debe hacerlo antes de tiempo.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT6',
  },
  {
    id: 'r6-8',
    enunciado: 'La marca diurna que debe exhibir un buque fondeado es:',
    opciones: ['Una bola negra', 'Dos bolas negras', 'Un cono con el vértice hacia abajo', 'Una bandera roja'],
    correcta: 0,
    explicaciones: [
      'Correcto. Fondeado se exhibe una bola negra en el sitio más visible.',
      'Incorrecto. Dos bolas es la marca de un buque sin gobierno.',
      'Incorrecto. El cono hacia abajo es de un velero con motor en marcha.',
      'Incorrecto. Los buques de buceo izan la bandera internacional A, azul y blanca, no una bandera roja.',
    ],
    explicacion:
      'De noche, un buque fondeado muestra una luz blanca todo horizonte. El tamaño de la bola depende de la eslora.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT6',
  },
  {
    id: 'r6-9',
    enunciado: '¿Existe riesgo de abordaje si la demora de un buque que se aproxima cambia de forma apreciable?',
    opciones: [
      'Sí, siempre que la demora cambie',
      'No, nunca',
      'Puede existir al aproximarse a un buque muy grande, a un remolque o a muy corta distancia',
      'Solo de noche',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. Si la demora cambia claramente, en principio no hay riesgo.',
      'Incorrecto. Hay excepciones: buques grandes, remolques y distancias cortas.',
      'Correcto. En buques muy grandes, remolques o a corta distancia la demora puede variar y aun así haber riesgo.',
      'Incorrecto. La regla es la misma de día y de noche.',
    ],
    explicacion:
      'La regla general es: demora constante y distancia que disminuye, riesgo de abordaje. Pero no es una verdad absoluta.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT6',
  },
  {
    id: 'r6-10',
    enunciado:
      'Si hay que cruzar una vía de circulación de un dispositivo de separación del tráfico, se debe:',
    opciones: [
      'Cruzar lo más rápido posible, en cualquier dirección',
      'Cruzar siguiendo un rumbo lo más perpendicular posible a la dirección general del tráfico',
      'Navegar por el centro de la vía',
      'Esperar fondeado a que no venga nadie',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La velocidad no es el criterio: importa el ángulo.',
      'Correcto. Se cruza en ángulo recto, o lo más próximo posible, a la dirección general del tráfico.',
      'Incorrecto. El centro de la vía no es un carril para cruzar.',
      'Incorrecto. Fondear en una vía de tráfico es peligroso y está prohibido.',
    ],
    explicacion:
      'El cruce perpendicular reduce el tiempo dentro de la vía y hace tu rumbo previsible para los buques que circulan por ella.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT6',
  },
  {
    id: 'r6-11',
    enunciado:
      'Dos buques de vela navegan por la misma banda, con el viento por el mismo costado. ¿Quién se aparta?',
    opciones: [
      'El que está a sotavento',
      'El que está a barlovento',
      'El que va más rápido',
      'El que lleva más eslora',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El de sotavento sigue a rumbo.',
      'Correcto. Cuando van por la misma banda, el buque que está a barlovento se mantiene apartado del que está a sotavento.',
      'Incorrecto. La velocidad no decide la preferencia.',
      'Incorrecto. La eslora no decide la preferencia entre veleros.',
    ],
    explicacion:
      'Barlovento es el lado de donde viene el viento. El de barlovento tiene más facilidad para maniobrar y por eso cede.',
    fuente: 'RD 875/2014, UT6',
  },
  {
    id: 'r6-12',
    enunciado: 'Un buque que alcanza a otro:',
    opciones: [
      'Tiene preferencia si es más rápido',
      'Se mantiene apartado de la derrota del buque alcanzado',
      'Debe caer a babor',
      'Sigue a rumbo y no maniobra',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La velocidad no da preferencia: al contrario.',
      'Correcto. El que alcanza se mantiene apartado hasta que el otro esté claro por la popa.',
      'Incorrecto. No hay una banda obligatoria para el alcance.',
      'Incorrecto. El que sigue a rumbo es el alcanzado.',
    ],
    explicacion:
      'Se considera alcance cuando te aproximas por cualquier punto situado detrás del través del otro buque.',
    fuente: 'RD 875/2014, UT6',
  },
]
