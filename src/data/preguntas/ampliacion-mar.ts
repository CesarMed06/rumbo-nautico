import type { Pregunta } from './tipos'

export const ampliacionBalizamiento: Pregunta[] = [
  {
    id: 'b5-x04',
    enunciado: 'La marca de aguas seguras tiene:',
    opciones: [
      'Franjas verticales rojas y blancas, y una esfera roja de tope',
      'Franjas verticales azules y amarillas',
      'Color negro con una franja amarilla horizontal',
      'Color amarillo con un aspa en el tope',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Franjas verticales rojas y blancas con esfera roja: indica que hay agua navegable alrededor.',
      'Incorrecto. Azul y amarillo es la marca de nuevo peligro.',
      'Incorrecto. Negro con franja amarilla es la cardinal Este.',
      'Incorrecto. Amarillo con aspa es la marca especial.',
    ],
    explicacion:
      'Es la típica boya de entrada a puerto o de recalada. Se puede pasar por cualquier lado, pero conviene no acercarse sin motivo.',
    fuente: 'Material propio basado en el RD 875/2014 · UT5',
  },
  {
    id: 'b5-x06',
    enunciado: 'Una marca de canal preferente a estribor es:',
    opciones: [
      'Verde con franja roja, cónica y con cono verde de tope',
      'Roja con franja verde, cilíndrica y con cilindro rojo',
      'Amarilla con aspa',
      'Blanca con una esfera roja',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El color que domina es el del lado por el que se debe pasar: verde y cono verde indican canal preferente a estribor.',
      'Incorrecto. Roja con franja verde es canal preferente a babor.',
      'Incorrecto. Amarilla con aspa es una marca especial.',
      'Incorrecto. Blanca con esfera roja no existe en el sistema: la de aguas seguras es a franjas rojas y blancas.',
    ],
    explicacion:
      'Con una marca de canal preferente, el canal principal pasa por el lado del color dominante. Se puede pasar por el otro lado, pero es el secundario.',
    fuente: 'Material propio basado en el RD 875/2014 · UT5',
  },
  {
    id: 'b5-x07',
    enunciado: 'Navegando cerca de la playa te encuentras una zona balizada con boyas amarillas de baño. ¿Qué haces?',
    opciones: [
      'Rodear la zona por fuera, sin entrar en ella',
      'Cruzarla despacio, por el medio',
      'Pasar por dentro si no hay bañistas',
      'Fondear dentro para bañarte',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La zona de baño está prohibida para la navegación: se rodea por fuera, aunque no se vea a nadie.',
      'Incorrecto. Cruzarla, aunque sea despacio, está prohibido y es peligroso.',
      'Incorrecto. La prohibición no depende de que haya bañistas en ese momento.',
      'Incorrecto. Fondear dentro de una zona balizada de baño no está permitido.',
    ],
    explicacion:
      'Las boyas amarillas de baño no son del sistema IALA, pero obligan igual. Cerca de la orilla se reduce la velocidad y se vigila el agua.',
    fuente: 'Material propio basado en el RD 875/2014 · UT5',
  },
]

export const ampliacionRipa: Pregunta[] = [
  {
    id: 'r6-x01',
    enunciado:
      'Dos barcos de motor se encuentran de proa, con riesgo de abordaje. ¿Qué hacen?',
    opciones: [
      'Los dos caen a estribor y pasan de babor a babor',
      'Los dos caen a babor y pasan de estribor a estribor',
      'El más pequeño se aparta',
      'El que va más rápido pasa primero',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. En vuelta encontrada los dos caen a estribor, para pasar dejándose el uno al otro por babor.',
      'Incorrecto. Caer a babor los acercaría y podría provocar el abordaje.',
      'Incorrecto. El tamaño no decide la preferencia.',
      'Incorrecto. La velocidad no da preferencia.',
    ],
    explicacion:
      'Es la regla más clara del RIPA: en vuelta encontrada, estribor. Así los dos hacen lo mismo y no hay dudas.',
    fuente: 'Material propio basado en el RD 875/2014 · UT6',
  },
  {
    id: 'r6-x02',
    enunciado:
      'Navegas a motor y ves a otro barco por tu costado de estribor, con riesgo de abordaje. ¿Quién cede?',
    opciones: ['Tú', 'El otro barco', 'El que tenga menos eslora', 'Ninguno: mantienen rumbo'],
    correcta: 0,
    explicaciones: [
      'Correcto. En un cruce cede el que ve al otro por su costado de estribor: si lo ves por estribor, cedes tú.',
      'Incorrecto. El otro te ve por su babor y tiene preferencia.',
      'Incorrecto. La eslora no decide.',
      'Incorrecto. Mantener rumbo con riesgo de abordaje es un error.',
    ],
    explicacion:
      'La luz ayuda, pero lo que decide es la demora: si el otro está por delante de tu través de estribor, cedes tú. Y se maniobra pronto y con claridad: caer a estribor o reducir.',
    fuente: 'Material propio basado en el RD 875/2014 · UT6',
  },
  {
    id: 'r6-x04',
    enunciado: 'Dos veleros navegan con el viento por el mismo costado. ¿Quién cede?',
    opciones: [
      'El que está a barlovento',
      'El que está a sotavento',
      'El que va más despacio',
      'El que lleva más tripulación',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Con el viento por la misma banda, cede el velero que está a barlovento, el que tiene el viento por su lado.',
      'Incorrecto. El de sotavento sigue a rumbo y velocidad.',
      'Incorrecto. La velocidad no decide.',
      'Incorrecto. La tripulación no influye.',
    ],
    explicacion:
      'Dos reglas que no hay que mezclar: con el viento por bandas contrarias cede el que lo lleva por babor; con el viento por la misma banda cede el de barlovento.',
    fuente: 'Material propio basado en el RIPA, regla 12 · UT6',
  },
  {
    id: 'r6-x05',
    enunciado: 'Un velero y un barco de motor se aproximan con riesgo de abordaje. ¿Quién cede?',
    opciones: [
      'El de motor, salvo que esté alcanzando al velero',
      'El velero, siempre',
      'El que lleve menos eslora',
      'Ninguno: se entienden por radio',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El de motor cede el paso al velero, excepto si lo está alcanzando por detrás.',
      'Incorrecto. El velero no cede por el simple hecho de ser velero.',
      'Incorrecto. La eslora no decide.',
      'Incorrecto. La radio no sustituye las reglas de rumbo.',
    ],
    explicacion:
      'La excepción del alcance es importante: si el velero alcanza al motor, es el velero el que cede.',
    fuente: 'Material propio basado en el RD 875/2014 · UT6',
  },
  {
    id: 'r6-x06',
    enunciado: 'Las luces de costado de un barco en navegación son:',
    opciones: [
      'Roja a babor y verde a estribor',
      'Verde a babor y roja a estribor',
      'Blancas las dos',
      'Amarillas las dos',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Rojo a babor y verde a estribor, en todo el mundo.',
      'Incorrecto. Están invertidas.',
      'Incorrecto. La luz blanca es la de popa o la de tope.',
      'Incorrecto. El amarillo es de las marcas especiales, no de las luces de costado.',
    ],
    explicacion:
      'Cada luz de costado se ve desde la proa hasta 22,5 grados por detrás del través. Si ves las dos a la vez, el barco viene de proa.',
    fuente: 'Material propio basado en el RD 875/2014 · UT6',
  },
  {
    id: 'r6-x08',
    enunciado: 'Un barco sin gobierno muestra de noche:',
    opciones: [
      'Dos luces rojas todo horizonte, una encima de otra',
      'Tres luces rojas todo horizonte',
      'Una luz blanca y una roja',
      'Dos luces verdes',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Dos rojas verticales indican barco sin gobierno, y los demás deben apartarse.',
      'Incorrecto. Tres rojas son de un barco restringido por su calado.',
      'Incorrecto. Esa combinación no identifica a un barco sin gobierno.',
      'Incorrecto. Las verdes no se usan para eso.',
    ],
    explicacion:
      'Un barco sin gobierno no puede maniobrar: tiene preferencia sobre todos los demás, igual que el de maniobra restringida.',
    fuente: 'Material propio basado en el RD 875/2014 · UT6',
  },
  {
    id: 'r6-x09',
    enunciado: 'Cinco pitidos cortos y rápidos significan:',
    opciones: [
      'Duda o peligro: no entiendo tus intenciones',
      'Que voy a caer a estribor',
      'Que voy a dar marcha atrás',
      'Que voy a alcanzarte por tu babor',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Cinco pitidos cortos expresan duda o advertencia de peligro.',
      'Incorrecto. Caer a estribor es un pitido corto.',
      'Incorrecto. Marcha atrás son tres pitidos cortos.',
      'Incorrecto. Eso son dos largos y dos cortos.',
    ],
    explicacion:
      'Si oyes cinco pitidos, mira alrededor y aclara tu maniobra: el otro barco no sabe qué vas a hacer.',
    fuente: 'Material propio basado en el RD 875/2014 · UT6',
  },
  {
    id: 'r6-x10',
    enunciado: 'Tres pitidos cortos significan:',
    opciones: [
      'Estoy dando atrás',
      'Caigo a babor',
      'Estoy fondeado',
      'Te estoy alcanzando',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Tres cortos avisan de que el barco está dando marcha atrás.',
      'Incorrecto. Caer a babor son dos cortos.',
      'Incorrecto. El fondeado usa campana o señales de niebla, no tres cortos.',
      'Incorrecto. El alcance se avisa con dos largos y dos cortos, o dos largos y uno corto.',
    ],
    explicacion:
      'Uno: estribor. Dos: babor. Tres: atrás. Es la secuencia que más se pregunta en el examen.',
    fuente: 'Material propio basado en el RD 875/2014 · UT6',
  },
  {
    id: 'r6-x11',
    enunciado: 'Con niebla, un barco de motor con arrancada debe hacer:',
    opciones: [
      'Un pitido largo cada dos minutos',
      'Dos pitidos largos seguidos',
      'Tres pitidos cortos cada minuto',
      'Ninguna señal, para no confundir',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Con arrancada, un pitido largo cada dos minutos como máximo.',
      'Incorrecto. Dos largos separados son de un barco de motor parado.',
      'Incorrecto. Los tres cortos son de marcha atrás en buena visibilidad.',
      'Incorrecto. En niebla hay que señalizar siempre.',
    ],
    explicacion:
      'En niebla se navega despacio, con luces, señales acústicas y escucha en el canal 16.',
    fuente: 'Material propio basado en el RD 875/2014 · UT6',
  },
  {
    id: 'r6-x12',
    enunciado: 'Un barco restringido por su calado muestra de noche tres luces rojas. Esto significa que:',
    opciones: [
      'Tiene dificultad para maniobrar por el poco fondo y los demás deben apartarse',
      'Está averiado y sin gobierno',
      'Está fondeado en el canal',
      'Está remolcando a otro barco',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Las tres rojas verticales indican que el barco está restringido por su calado y no puede apartarse del canal.',
      'Incorrecto. Sin gobierno son dos rojas.',
      'Incorrecto. El fondeado lleva una blanca todo horizonte.',
      'Incorrecto. El remolque lleva dos luces de tope y las de costado y popa.',
    ],
    explicacion:
      'Si ves tres rojas, no te cruces: ese barco no puede salirse del canal por el que navega.',
    fuente: 'Material propio basado en el RD 875/2014 · UT6',
  },
]

export const ampliacionManiobra: Pregunta[] = [
  {
    id: 'm7-x02',
    enunciado: 'Para atracar, ¿qué viento es el más cómodo?',
    opciones: [
      'El viento de proa, que frena el barco',
      'El viento de través',
      'El viento de popa',
      'El viento racheado y fuerte, de cualquier dirección',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El viento de proa frena el barco y ayuda a mantener el rumbo al acercarse al muelle.',
      'Incorrecto. El de través empuja el barco contra o lejos del muelle y complica la maniobra.',
      'Incorrecto. El de popa acelera el barco y cuesta frenar.',
      'Incorrecto. Las rachas fuertes descontrolan el barco justo al tocar el muelle, vengan de donde vengan.',
    ],
    explicacion:
      'Con viento de proa se entra más despacio y con control. Con viento de través el barco deriva de costado: hay que aproximarse con ángulo, corregir con la máquina y contar con que el viento lo pegará al muelle o lo separará de él; esa deriva no tiene nada que ver con la velocidad.',
    fuente: 'Material propio basado en el RD 875/2014 · UT7',
  },
  {
    id: 'm7-x03',
    enunciado:
      'Vas a atracar con viento que te separa del muelle. ¿Qué cabo das primero?',
    opciones: [
      'El largo de proa, y aguantas con el motor avante',
      'El esprín de popa',
      'El través de popa',
      'Ninguno: primero se para el motor',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Con viento que separa, se da primero el largo de proa y se aguanta con motor avante para que la popa se acerque.',
      'Incorrecto. El esprín de popa no impide que la proa se vaya con el viento.',
      'Incorrecto. El través de popa no ayuda a acercar la proa al muelle.',
      'Incorrecto. Sin motor no se puede aguantar el barco contra el viento.',
    ],
    explicacion:
      'El motor se usa para mantener el barco pegado al muelle mientras se dan el resto de cabos. Sin motor, el viento se lo lleva.',
    fuente: 'Material propio basado en el RD 875/2014 · UT7',
  },
  {
    id: 'm7-x04',
    enunciado: '¿Cómo se comprueba que el ancla ha agarrado bien?',
    opciones: [
      'Dando atrás despacio y mirando si el barco se mueve respecto a una referencia',
      'Esperando media hora sin hacer nada',
      'Mirando el ancla desde la proa',
      'Comprobando que la cadena está vertical',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Se da atrás despacio con el motor y se observa una referencia en tierra: si el barco se mueve, el ancla garrea.',
      'Incorrecto. Esperar no comprueba nada: el ancla puede garrear sin que lo notes.',
      'Incorrecto. Desde la proa no se ve el ancla en el fondo.',
      'Incorrecto. La cadena vertical indica que estás encima del ancla, no que haya agarrado.',
    ],
    explicacion:
      'Con el motor atrás a pocas revoluciones, la cadena se tensa y se ve si el ancla aguanta o se arrastra.',
    fuente: 'Material propio basado en el RD 875/2014 · UT7',
  },
  {
    id: 'm7-x05',
    enunciado: 'En marcha atrás, el timón:',
    opciones: [
      'Actúa invertido: con el timón a babor, la popa cae a babor',
      'Actúa igual que en marcha avante',
      'No actúa: el barco no gobierna',
      'Solo actúa si el motor está a tope',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Con arrancada atrás el agua llega a la pala por el lado contrario y la popa cae hacia la misma banda a la que se mete el timón.',
      'Incorrecto. Avante la popa cae a la banda contraria del timón; atrás, a la misma banda.',
      'Incorrecto. Sí gobierna, pero invertido y con menos eficacia.',
      'Incorrecto. No hace falta ir a tope; de hecho, en puerto se va despacio.',
    ],
    explicacion:
      'Avante, el timón hace caer la popa al lado contrario de donde se mete; con arrancada atrás la hace caer a ese mismo lado. Por eso, al dar atrás para atracar, hay que pensar la popa al revés de lo que dicta la costumbre.',
    fuente: 'Material propio basado en el RD 875/2014 · UT7',
  },
  {
    id: 'm7-x06',
    enunciado: 'Con mar gruesa, ¿qué posición debe evitarse?',
    opciones: [
      'Tener las olas de costado',
      'Navegar con la proa ligeramente abierta al mar',
      'Correr el temporal con la popa',
      'Reducir la velocidad',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Con las olas de costado el barco puede volcar o llenarse de agua: es la posición más peligrosa.',
      'Incorrecto. Esa es una buena posición: sube la ola sin clavarse.',
      'Incorrecto. Correr el temporal con la popa es una maniobra válida.',
      'Incorrecto. Reducir la velocidad ayuda a no saltar con las olas.',
    ],
    explicacion:
      'Con mal tiempo se busca la proa ligeramente abierta al mar o se corre el temporal por la popa, nunca de través.',
    fuente: 'Material propio basado en el RD 875/2014 · UT7',
  },
  {
    id: 'm7-x07',
    enunciado: 'Al remolcar a otro barco, el cabo debe ir:',
    opciones: [
      'Largo, para que dé elasticidad, y se arranca y frena suavemente',
      'Corto y tenso, para tener control inmediato',
      'Atado a un candelero',
      'Sin nadie vigilando, para no distraerse',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El cabo largo amortigua los tirones, y se arranca y se frena con suavidad.',
      'Incorrecto. Un cabo corto y tenso transmite los tirones y puede romper o arrancar el noray.',
      'Incorrecto. Los candeleros no son puntos fuertes para remolcar.',
      'Incorrecto. Siempre hay que vigilar el cabo y al barco remolcado.',
    ],
    explicacion:
      'El remolque se hace despacio y con un punto de amarre fuerte. Los tirones son lo que rompe cabos y amarres.',
    fuente: 'Material propio basado en el RD 875/2014 · UT7',
  },
]
