import type { UnidadContenido } from './tipos'

export const unidadAmarreFondeo: UnidadContenido = {
  id: 'amarre-fondeo',
  titulo: 'Amarre y fondeo',
  introduccion:
    'Atracar y fondear son las dos maniobras que más veces harás en tu vida a bordo. Aquí tienes los cabos, los nudos, las anclas y el vocabulario que pregunta el examen, explicado para que puedas repetirlo en el muelle.',
  secciones: [
    {
      id: 'cabos',
      titulo: 'Los cabos y sus partes',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Un cabo es una cuerda a bordo. Los hay de fibras sintéticas, que aguantan bien la humedad, y de fibras naturales, que hoy se usan poco. Se eligen por su resistencia y por lo que estiran: un cabo que estira mucho amortigua, pero también deja moverse al barco.',
        },
        {
          tipo: 'lista',
          items: [
            'Chicote: el extremo libre del cabo, el que se trabaja o se remata.',
            'Firme: la parte del cabo que queda afirmada o trabajando sujeta; también se llama firme al cabo que aguanta la tensión.',
            'Seno: la curva que forma el cabo cuando cuelga o se fila.',
            'Gaza: un ojo hecho en el extremo, que no se corre.',
            'Cote: la vuelta que da el cabo alrededor de un palo o de otro cabo.',
            'Vuelta: una vuelta completa alrededor de algo.',
            'Menestral: cabo que se lanza de un barco a otro o al muelle para pasar después el cabo bueno.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Un cabo siempre tiene dos extremos',
          texto:
            'Cuando digas «el cabo de proa», aclara si te refieres al largo, al través o al esprín. En el examen, los nombres de los cabos de amarre son pregunta fija.',
        },
      ],
    },
    {
      id: 'amarre',
      titulo: 'Los cabos de amarre',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El barco se amarra con varios cabos que hacen trabajos distintos. Los largos sujetan el barco en el sentido de la eslora; los esprines, en diagonal, impiden que se mueva hacia proa o hacia popa; los trasversales o través lo mantienen pegado al muelle.',
        },
        {
          tipo: 'tabla',
          titulo: 'Cabos de amarre y para qué sirve cada uno',
          cabecera: ['Cabo', 'De dónde sale', 'Qué impide'],
          filas: [
            ['Largo de proa', 'De la proa hacia proa en el muelle', 'Que la popa se abra'],
            ['Largo de popa', 'De la popa hacia popa en el muelle', 'Que la proa se abra'],
            [
              'Esprín de proa',
              'De la proa hacia popa en el muelle',
              'Que el barco avance hacia proa',
            ],
            [
              'Esprín de popa',
              'De la popa hacia proa en el muelle',
              'Que el barco retroceda hacia popa',
            ],
            ['Través de proa', 'Del través de proa al muelle', 'Que el barco se separe del muelle'],
            [
              'Través de popa',
              'Del través de popa al muelle',
              'Que el barco gire y se separe',
            ],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'Noray: poste de hierro o piedra en el muelle donde se da el cabo.',
            'Bita: pieza doble, en forma de H, para dar vueltas a los cabos.',
            'Cornamusa: pieza de dos cuernos donde se hace firme un cabo fino.',
            'Defensas: almohadillas que se cuelgan del costado para no dañar el casco contra el muelle.',
            'Borda: el borde superior del costado. Al amarrar, los cabos pasan por las cornamusas o por las guías.',
          ],
        },
      ],
    },
    {
      id: 'nudos',
      titulo: 'Los nudos que hay que saber',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Un buen nudo aguanta, no se corre solo y se puede deshacer aunque haya trabajado. En el examen se pregunta para qué sirve cada uno, no cómo se hace.',
        },
        {
          tipo: 'tabla',
          titulo: 'Nudos de amarre',
          cabecera: ['Nudo', 'Para qué sirve'],
          filas: [
            [
              'As de guía',
              'Hacer una gaza firme en el extremo de un cabo, que no se corre. Sirve para pasar un cabo por una anilla o por un noray.',
            ],
            [
              'Ballestrinque',
              'Amarrar un cabo a un poste, a una barandilla o a una cornamusa. Se hace con dos cotes cruzados.',
            ],
            [
              'Nudo de escota',
              'Unir dos cabos de distinto grosor. Se deshace con facilidad aunque haya estado tenso.',
            ],
            [
              'Nudo llano',
              'Unir dos cabos del mismo grosor para que no pasen por una polea. No se debe usar para amarrar el barco: se corre.',
            ],
            [
              'Vuelta de rezón',
              'Amarrar un cabo a un ancla o a un cabo más grueso, con dos vueltas y el chicote trabado.',
            ],
          ],
        },
      ],
    },
    {
      id: 'anclas',
      titulo: 'El ancla y la línea de fondeo',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El fondeo sujeta el barco al fondo. La línea de fondeo puede ser de cadena, de cabo o mixta. La cadena agarra mejor porque su peso mantiene la línea tumbada, y por eso se fila más corta que el cabo.',
        },
        {
          tipo: 'lista',
          items: [
            'Arganeo: la anilla del ancla donde se une la línea.',
            'Caña: el brazo del ancla.',
            'Uñas o patas: las partes que agarran el fondo.',
            'Cruz: la parte donde se unen la caña y las uñas.',
            'Orinque: cabo con una boya que se amarra a la cruz del ancla para saber dónde está fondeada.',
            'Molinete: la máquina que sube y baja la cadena. Tiene embrague, freno y barbotén.',
          ],
        },
        {
          tipo: 'texto',
          texto:
            'La longitud de la línea de fondeo no se calcula con el calado del barco, sino con la profundidad de fondeo. Esa profundidad es la sonda bajo el ancla más la altura del punto por donde sale la línea sobre la superficie del agua. A partir de ahí se fila una longitud de línea suficiente para que el ancla trabaje con un ángulo bajo y no se desgarre. El escandallo es otra cosa: la plomada que sirve para medir la profundidad.',
        },
        {
          tipo: 'tabla',
          titulo: 'Cómo estimar la línea de fondeo',
          cabecera: ['Condición', 'Cadena', 'Cabo'],
          filas: [
            ['Tiempo tranquilo, poco viento y corriente', '3 a 5 veces la profundidad de fondeo', '5 a 7 veces la profundidad de fondeo'],
            ['Viento moderado o algo de mar', '5 a 7 veces', '7 a 10 veces'],
            ['Mal tiempo, corriente fuerte o fondo dudoso', 'Más de 7 veces y comprobar que garra', 'Más de 10 veces y vigilar la línea'],
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'No es una cifra fija',
          texto:
            'Las proporciones son orientativas: dependen del tipo de ancla, del fondo, del abrigo, del viento, de la corriente y de si la línea es de cadena, de cabo o mixta. La cadena pesa y mantiene la línea tumbada, por eso suele necesitar menos longitud que el cabo. Si el fondo es de roca, conviene llevar el ancla de rezón.',
        },
      ],
    },
    {
      id: 'maniobra-fondeo',
      titulo: 'Cómo se fondea y cómo se leva',
      bloques: [
        {
          tipo: 'lista',
          items: [
            'Se elige un fondo de arena o fango, protegido del viento y con espacio para girar.',
            'Se comprueba la sonda y se prepara el ancla: con el freno puesto y el molinete desembragado, el ancla queda a la pendura.',
            'Se llega despacio, contra el viento o la corriente, y se da fondo cuando el barco está parado.',
            'Se fila la línea mientras el barco cae hacia atrás, y se da atrás suave para que el ancla garre.',
            'Se comprueba que el ancla ha agarrado: tomando referencias en tierra, el barco no debe moverse.',
            'Para levar, se cobra la línea hasta ponerla a pique, se arranca el ancla del fondo con la máquina y se sube.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Clara y libre',
          texto:
            'Al levar, el ancla debe salir clara y libre: sin cabos, algas ni piedras enganchadas. Si sale sucia, no está clara.',
        },
      ],
    },
  ],
  recursos: [
    {
      tipo: 'oficial',
      titulo: 'Real Decreto 875/2014 (BOE)',
      descripcion: 'La unidad teórica 2 del programa oficial: elementos de amarre y fondeo.',
      url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2014-10344',
    },
    {
      tipo: 'oficial',
      titulo: 'Cuestionarios de exámenes de Andalucía',
      descripcion:
        'Exámenes oficiales de convocatorias anteriores, con sus plantillas de soluciones.',
      url: 'https://www.juntadeandalucia.es/organismos/culturapatrimoniohistoricoydeporte/areas/deporte/formacion-investigacion-innovacion/titulaciones-nauticas/paginas/cuestionarios-examenes.html',
    },
  ],
  resumen: [
    'Largos sujetan por la eslora; esprines impiden avanzar o retroceder; través mantiene pegado al muelle.',
    'As de guía hace una gaza que no se corre; ballestrinque amarra a un poste; escota une cabos de distinto grosor.',
    'El orinque es un cabo con boya amarrado a la cruz del ancla.',
    'Chicote es el extremo libre del cabo; firme, la parte que trabaja sujeta; seno, la curva intermedia.',
    'La línea de fondeo se mide por la profundidad de fondeo (sonda + altura de salida), no por el calado del barco.',
    'Como orientación, con cadena se fila menos que con cabo: 3-5 veces la profundidad frente a 5-7 en tiempo tranquilo, y más con mal tiempo.',
    'A la pendura es con el ancla colgando; a pique, con la línea vertical y tensa.',
    'Al levar, el ancla sale clara y libre.',
  ],
}
