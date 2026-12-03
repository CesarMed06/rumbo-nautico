import type { Pregunta } from './tipos'

export const ampliacionEmergencias: Pregunta[] = [
  {
    id: 'e8-x01',
    enunciado: 'Alguien cae al agua. ¿Qué es lo primero que hay que hacer?',
    opciones: [
      'No perderlo de vista y marcar la posición',
      'Dar marcha atrás a toda velocidad',
      'Lanzar el ancla',
      'Llamar por teléfono a puerto',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Lo primero es mantenerlo a la vista y marcar la posición; sin eso, el resto de la maniobra sirve de poco.',
      'Incorrecto. Dar atrás a toda velocidad acerca la hélice a la persona.',
      'Incorrecto. Fondear no ayuda y hace perder tiempo.',
      'Incorrecto. La llamada se hace después de asegurar la posición y la maniobra.',
    ],
    explicacion:
      'Una persona en el agua es casi invisible con mar. Alguien señala con el brazo y no deja de mirarla mientras el barco maniobra.',
    fuente: 'Material propio basado en el RD 875/2014 · UT8',
  },
  {
    id: 'e8-x02',
    enunciado: 'Al acercarte al náufrago con el barco, ¿qué haces con el motor?',
    opciones: [
      'Ponerlo en punto muerto para que la hélice no lo golpee',
      'Acelerar para llegar antes',
      'Dejarlo en marcha avante para mantener el gobierno',
      'Pararlo del todo y dejarse llevar',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Cerca de la persona, punto muerto: la hélice es el mayor peligro de la maniobra.',
      'Incorrecto. Acelerar aumenta el riesgo de atropello con la hélice.',
      'Incorrecto. Con el barco cerca, el motor en marcha es un peligro.',
      'Incorrecto. Sin gobierno, el barco puede abatir sobre la persona.',
    ],
    explicacion:
      'Se aproxima por sotavento, despacio y con el motor en punto muerto, y se saca a la persona con una escala o una cincha.',
    fuente: 'Material propio basado en el RD 875/2014 · UT8',
  },
  {
    id: 'e8-x03',
    enunciado: '¿Cuándo se usa la llamada MAYDAY?',
    opciones: [
      'Cuando hay peligro grave e inminente para las personas o el barco',
      'Cuando se avería el motor pero no hay peligro',
      'Cuando se avisa de un objeto a la deriva',
      'Cuando se pide una radio de repuesto',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. MAYDAY es socorro: peligro grave e inminente que exige ayuda inmediata.',
      'Incorrecto. Una avería sin peligro para las personas es urgencia: PAN PAN.',
      'Incorrecto. Un aviso a los navegantes es SÉCURITÉ.',
      'Incorrecto. No es una llamada de socorro.',
    ],
    explicacion:
      'En el MAYDAY se repite la palabra tres veces, se dice el nombre del barco tres veces, la posición, el peligro y las personas a bordo.',
    fuente: 'Material propio basado en el RD 875/2014 · UT8',
  },
  {
    id: 'e8-x04',
    enunciado: 'La llamada PAN PAN se usa cuando:',
    opciones: [
      'Hay una urgencia, pero sin peligro inmediato para las personas',
      'El barco se está hundiendo',
      'Hay un incendio incontrolable',
      'Se quiere avisar de un temporal',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. PAN PAN es urgencia: un problema serio que todavía no pone en peligro inmediato la vida.',
      'Incorrecto. El hundimiento es MAYDAY.',
      'Incorrecto. Un incendio incontrolable es MAYDAY.',
      'Incorrecto. Los avisos de temporal son SÉCURITÉ.',
    ],
    explicacion:
      'Mayday = me estoy hundiendo. Pan Pan = tengo un problema y necesito ayuda, pero aún no me ahogo. SÉCURITÉ = aviso para los demás.',
    fuente: 'Material propio basado en el RD 875/2014 · UT8',
  },
  {
    id: 'e8-x05',
    enunciado: 'Entra agua por una vía de agua. ¿Cuál es el orden correcto?',
    opciones: [
      'Localizar la entrada, taponarla y achicar',
      'Achicar primero y buscar después',
      'Abrir las válvulas de fondo para que salga el agua',
      'Esperar a ver si se para sola',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Se localiza, se tapona con lo que haya y se achica; si no se controla, se pide ayuda y se prepara el abandono.',
      'Incorrecto. Si no taponas, achicas más despacio de lo que entra.',
      'Incorrecto. Abrir las válvulas deja entrar más agua.',
      'Incorrecto. Una vía de agua no se para sola: empeora.',
    ],
    explicacion:
      'Taponar con cuñas, trapos o una defensa puede salvar el barco. Se achica con la bomba de sentina y, si no basta, con cubos.',
    fuente: 'Material propio basado en el RD 875/2014 · UT8',
  },
  {
    id: 'e8-x06',
    enunciado: 'Se declara un incendio a bordo. ¿Qué se corta primero?',
    opciones: [
      'El combustible y la corriente eléctrica',
      'El agua dulce',
      'La radio',
      'Las luces de navegación',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Cortar combustible y corriente quita alimento al fuego y evita una explosión o un cortocircuito.',
      'Incorrecto. El agua dulce no alimenta el fuego.',
      'Incorrecto. La radio hay que dejarla encendida para pedir ayuda.',
      'Incorrecto. Las luces no son el problema.',
    ],
    explicacion:
      'Después se usa el extintor en la base de las llamas y se cierran puertas y escotillas para quitar aire al fuego.',
    fuente: 'Material propio basado en el RD 875/2014 · UT8',
  },
  {
    id: 'e8-x07',
    enunciado: 'Sacas del agua a una persona con hipotermia. ¿Qué haces?',
    opciones: [
      'Quitarle la ropa mojada, abrigarla y darle una bebida caliente sin alcohol',
      'Frotarle brazos y piernas con fuerza',
      'Darle un baño de agua muy caliente',
      'Dejarla al sol sin abrigo',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Ropa seca, abrigo y bebida caliente sin alcohol; y traslado a tierra si es necesario.',
      'Incorrecto. Frotar las extremidades puede empeorar la circulación.',
      'Incorrecto. El calor directo intenso puede provocar un shock.',
      'Incorrecto. Sin abrigo, la hipotermia sigue avanzando.',
    ],
    explicacion:
      'La hipotermia incapacita en minutos en agua fría. Se calienta el cuerpo despacio y se pide ayuda médica si hay confusión o pérdida de consciencia.',
    fuente: 'Material propio basado en el RD 875/2014 · UT8',
  },
]

export const ampliacionMeteorologia: Pregunta[] = [
  {
    id: 'me9-x01',
    enunciado: 'En un mapa del tiempo, ¿qué indica que las isobaras estén muy juntas?',
    opciones: [
      'Viento fuerte, porque la presión cambia mucho en poca distancia',
      'Calma total',
      'Que va a llover poco',
      'Que no hay nubes',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Cuanto más juntas las isobaras, mayor es el gradiente de presión y más fuerte sopla el viento.',
      'Incorrecto. Las isobaras separadas indican poco viento.',
      'Incorrecto. La lluvia depende de las nubes y los frentes, no solo de las isobaras.',
      'Incorrecto. Las isobaras no dicen si hay nubes.',
    ],
    explicacion:
      'Isobaras juntas = viento. Es la lectura más rápida y más útil de un parte meteorológico.',
    fuente: 'Material propio basado en el RD 875/2014 · UT9',
  },
  {
    id: 'me9-x02',
    enunciado: '¿Qué tiempo suele traer un anticiclón?',
    opciones: [
      'Estable, con poco viento y a veces niebla',
      'Lluvia y viento fuerte',
      'Tormentas eléctricas',
      'Nubes de tormenta y granizo',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El anticiclón es presión alta: tiempo estable, poco viento y posibilidad de niebla o calima.',
      'Incorrecto. La lluvia y el viento son de las borrascas.',
      'Incorrecto. Las tormentas son de aire inestable y frentes.',
      'Incorrecto. El granizo no es propio del anticiclón.',
    ],
    explicacion:
      'En verano, el anticiclón de las Azores domina el tiempo en España: sol, brisas y buena visibilidad, salvo nieblas matinales.',
    fuente: 'Material propio basado en el RD 875/2014 · UT9',
  },
  {
    id: 'me9-x03',
    enunciado: 'La fuerza 6 de la escala Beaufort corresponde a:',
    opciones: [
      'De 22 a 27 nudos, con franjas de espuma',
      'De 4 a 10 nudos',
      'De 41 a 55 nudos',
      'Más de 56 nudos',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Fuerza 6 son 22 a 27 nudos: viento fresco, con franjas de espuma y olas grandes.',
      'Incorrecto. Esa es la fuerza 2 a 3.',
      'Incorrecto. Esa es la fuerza 9 a 10.',
      'Incorrecto. Eso es fuerza 11 o 12.',
    ],
    explicacion:
      'De 0 a 12: a partir de fuerza 6 el mar se pone serio para una embarcación pequeña. Fuerza 8 ya es temporal.',
    fuente: 'Material propio basado en el RD 875/2014 · UT9',
  },
  {
    id: 'me9-x04',
    enunciado: '¿Qué nube anuncia tormenta?',
    opciones: [
      'El cumulonimbo, con forma de torre y yunque',
      'El cirro, alto y fino',
      'El estrato, bajo y uniforme',
      'El cúmulo pequeño y disperso',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El cumulonimbo es la nube de tormenta: torre alta, base oscura y yunque arriba.',
      'Incorrecto. Los cirros anuncian buen tiempo hoy y cambio en uno o dos días.',
      'Incorrecto. Los estratos traen llovizna y niebla.',
      'Incorrecto. Los cúmulos pequeños son de buen tiempo.',
    ],
    explicacion:
      'Un cumulonimbo trae rachas fuertes, granizo y rayos. En el mar se rodea, no se atraviesa.',
    fuente: 'Material propio basado en el RD 875/2014 · UT9',
  },
  {
    id: 'me9-x05',
    enunciado: 'El barómetro baja 3 hPa en tres horas. ¿Qué indica?',
    opciones: [
      'Que el viento va a arreciar y llega mal tiempo',
      'Que va a hacer calma',
      'Que mejora el tiempo',
      'Que no cambia nada',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Un descenso rápido anuncia viento y mal tiempo; una subida lenta, mejoría.',
      'Incorrecto. La calma es de presión alta y estable.',
      'Incorrecto. La mejoría se nota cuando el barómetro sube.',
      'Incorrecto. Un descenso rápido es la señal de alarma clásica.',
    ],
    explicacion:
      'El barómetro es el instrumento más barato y el que más avisa. Anota la presión al salir y compárala cada pocas horas.',
    fuente: 'Material propio basado en el RD 875/2014 · UT9',
  },
  {
    id: 'me9-x06',
    enunciado: 'La brisa marina, de día:',
    opciones: [
      'Sopla del mar hacia la tierra',
      'Sopla de la tierra hacia el mar',
      'Sopla siempre del norte',
      'No existe en el Mediterráneo',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. De día la tierra se calienta antes y el aire sube: la brisa entra del mar hacia la costa.',
      'Incorrecto. De la tierra al mar es la brisa terrestre, que sopla de noche.',
      'Incorrecto. La brisa cambia con el calentamiento, no con el norte.',
      'Incorrecto. En el Mediterráneo es muy típica en verano.',
    ],
    explicacion:
      'La brisa marina refresca la costa por la tarde y puede llegar a fuerza 4 o 5 en verano. Se retira al atardecer.',
    fuente: 'Material propio basado en el RD 875/2014 · UT9',
  },
]

export const ampliacionTeoriaNavegacion: Pregunta[] = [
  {
    id: 'tn10-x01',
    enunciado: 'Una milla náutica equivale a:',
    opciones: [
      'Un minuto de latitud, es decir, 1.852 metros',
      'Un kilómetro exacto',
      'Un minuto de longitud, siempre',
      'Diez cables',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La milla náutica es un minuto de latitud: 1.852 metros.',
      'Incorrecto. El kilómetro es más corto: 1.000 metros.',
      'Incorrecto. Un minuto de longitud no mide lo mismo en todas las latitudes.',
      'Incorrecto. Un cable son 185,2 metros, es decir, una décima de milla.',
    ],
    explicacion:
      'Por eso en la carta las distancias se miden en la escala de latitudes: cada minuto es una milla.',
    fuente: 'Material propio basado en el RD 875/2014 · UT10',
  },
  {
    id: 'tn10-x02',
    enunciado: 'Navegas a 8 nudos durante 3 horas. ¿Cuántas millas recorres?',
    opciones: ['24 millas', '11 millas', '8 millas', '2,6 millas'],
    correcta: 0,
    explicaciones: [
      'Correcto. Distancia = velocidad × tiempo: 8 × 3 = 24 millas.',
      'Incorrecto. Ese resultado sale de sumar en vez de multiplicar.',
      'Incorrecto. Sería la distancia de una hora.',
      'Incorrecto. Ese resultado sale de dividir.',
    ],
    explicacion:
      'Con la fórmula d = v × t se resuelven casi todos los problemas de estima del examen. Unidades: nudos y horas.',
    fuente: 'Material propio basado en el RD 875/2014 · UT10',
  },
  {
    id: 'tn10-x03',
    enunciado:
      'Tu rumbo magnético es 100 y la declinación magnética es 4 grados al este. ¿Cuál es el rumbo verdadero?',
    opciones: ['104', '096', '100', '4'],
    correcta: 0,
    explicaciones: [
      'Correcto. Rv = Rm + declinación: 100 + 4 = 104.',
      'Incorrecto. Restar la declinación sería para una declinación al oeste.',
      'Incorrecto. Eso sería ignorar la declinación.',
      'Incorrecto. La declinación no es el rumbo.',
    ],
    explicacion:
      'Este suma, oeste resta. Si la declinación es al oeste, se resta al rumbo magnético para obtener el verdadero.',
    fuente: 'Material propio basado en el RD 875/2014 · UT10',
  },
  {
    id: 'tn10-x04',
    enunciado:
      'Quieres seguir un rumbo verdadero de 090 y la corrección total es 5 grados al este. ¿Qué rumbo pones en el compás?',
    opciones: ['085', '095', '090', '005'],
    correcta: 0,
    explicaciones: [
      'Correcto. Rc = Rv − Ct: 090 − 5 = 085. La corrección total se resta al rumbo verdadero.',
      'Incorrecto. Sumar la corrección te sacaría 10 grados de la derrota.',
      'Incorrecto. Sería ignorar la corrección total.',
      'Incorrecto. Eso es solo la corrección, no el rumbo.',
    ],
    explicacion:
      'La corrección total es la suma de la declinación y el desvío del compás. Se aplica con su signo: este suma, oeste resta.',
    fuente: 'Material propio basado en el RD 875/2014 · UT10',
  },
  {
    id: 'tn10-x05',
    enunciado:
      'La carta marca una sonda de 3 metros y la marea está 1,5 metros sobre la bajamar escorada. ¿Cuánta agua hay?',
    opciones: ['4,5 metros', '1,5 metros', '3 metros', '0,5 metros'],
    correcta: 0,
    explicaciones: [
      'Correcto. Sonda real = sonda de la carta + altura de la marea: 3 + 1,5 = 4,5 metros.',
      'Incorrecto. Esa es solo la altura de la marea.',
      'Incorrecto. Esa es la sonda de la carta, sin sumar la marea.',
      'Incorrecto. Se resta en lugar de sumar.',
    ],
    explicacion:
      'Las sondas de la carta están referidas a la bajamar escorada: con marea alta hay más agua; con marea baja, menos.',
    fuente: 'Material propio basado en el RD 875/2014 · UT10',
  },
]

export const ampliacionCartaNavegacion: Pregunta[] = [
  {
    id: 'c11-x01',
    enunciado: 'En una carta de escala 1:50.000, un centímetro representa:',
    opciones: ['500 metros', '50 metros', '5.000 metros', '5 metros'],
    correcta: 0,
    explicaciones: [
      'Correcto. 50.000 centímetros son 500 metros, así que 1 cm de carta son 500 m reales.',
      'Incorrecto. Sería una escala 1:5.000.',
      'Incorrecto. Sería una escala 1:500.000.',
      'Incorrecto. Sería una escala 1:500.',
    ],
    explicacion:
      'La escala se lee dividiendo: 1:50.000 significa que una unidad en la carta son 50.000 en la realidad.',
    fuente: 'Material propio basado en el RD 875/2014 · UT11',
  },
  {
    id: 'c11-x02',
    enunciado: 'En la carta, la abreviatura «Fl» junto a un faro significa:',
    opciones: ['Luz destellante', 'Luz fija', 'Luz oculta', 'Centelleante'],
    correcta: 0,
    explicaciones: [
      'Correcto. Fl es destellante: destellos con menos luz que oscuridad.',
      'Incorrecto. Fija es «F».',
      'Incorrecto. Ocultación es «Oc».',
      'Incorrecto. Centelleante es «Q».',
    ],
    explicacion:
      'Las características se leen en la carta y se comprueban con el reloj. Cada faro tiene un ritmo distinto para identificarlo.',
    fuente: 'Material propio basado en el RD 875/2014 · UT11',
  },
  {
    id: 'c11-x03',
    enunciado: 'Para situarte en la carta con dos demarcaciones, necesitas:',
    opciones: [
      'Dos demoras a puntos conocidos cuyas líneas se crucen',
      'Una sola demora a un faro',
      'La altura de la marea',
      'El rumbo del barco solamente',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Dos demoras trazadas desde dos puntos conocidos se cruzan en tu posición.',
      'Incorrecto. Una sola demora solo da una línea, no un punto.',
      'Incorrecto. La marea no sitúa el barco.',
      'Incorrecto. El rumbo es hacia dónde vas, no dónde estás.',
    ],
    explicacion:
      'Cuanto más se crucen las dos líneas en ángulo recto, más exacta es la posición. Con tres demoras, mejor todavía.',
    fuente: 'Material propio basado en el RD 875/2014 · UT11',
  },
  {
    id: 'c11-x04',
    enunciado: 'La distancia entre dos puntos de la carta se mide:',
    opciones: [
      'En la escala de latitudes, a la altura de la zona',
      'En la escala de longitudes, siempre',
      'Con una regla normal, sin escala',
      'Contando los grados de longitud',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Se mide en la escala de latitudes, a la misma altura de la carta, porque la proyección Mercator deforma.',
      'Incorrecto. La escala de longitudes no da millas directamente.',
      'Incorrecto. Una regla normal no está en millas.',
      'Incorrecto. Los grados de longitud no equivalen a millas fijas.',
    ],
    explicacion:
      'En Mercator, un minuto de latitud es siempre una milla. Por eso la escala de latitudes es la buena para medir distancias.',
    fuente: 'Material propio basado en el RD 875/2014 · UT11',
  },
  {
    id: 'c11-x05',
    enunciado: 'El rumbo que se traza sobre la carta es el rumbo verdadero. Antes de ponerlo en el compás hay que:',
    opciones: [
      'Aplicar la corrección total (declinación y desvío)',
      'Aplicar solo la velocidad',
      'Medirlo otra vez en la carta',
      'Sumarle siempre la corriente',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Hay que pasar del rumbo verdadero al del compás aplicando la corrección total con su signo.',
      'Incorrecto. La velocidad no corrige el rumbo.',
      'Incorrecto. Volver a medir no corrige nada.',
      'Incorrecto. La corriente se compensa con un rumbo distinto, pero no es una corrección del compás.',
    ],
    explicacion:
      'Poner en el compás el rumbo de la carta sin corregir es un error clásico: la declinación y el desvío pueden sumar varios grados.',
    fuente: 'Material propio basado en el RD 875/2014 · UT11',
  },
]
