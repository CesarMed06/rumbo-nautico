import type { Pregunta } from './tipos'

export const preguntasManiobra: Pregunta[] = [
  {
    id: 'm7-1',
    enunciado:
      'Una embarcación con hélice dextrógira está parada, sin arrancada. Al dar máquina atrás con el timón a la vía, la popa cae:',
    opciones: [
      'A estribor',
      'A babor',
      'No cae a ninguna banda',
      'Primero a estribor y luego a babor',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. A estribor no: al dar atrás, la corriente de expulsión y la presión lateral de las palas llevan la popa a babor.',
      'Correcto. Con hélice dextrógira y marcha atrás, la popa cae a babor por la presión lateral de las palas y la corriente de expulsión.',
      'Incorrecto. El timón a la vía no anula el efecto de la hélice.',
      'Incorrecto. El efecto es constante mientras se da atrás.',
    ],
    explicacion:
      'Con hélice dextrógira: avante la popa cae a estribor; atrás, a babor. Conviene comprobarlo en tu propio barco, porque cada casco responde algo distinto.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT7',
  },
  {
    id: 'm7-2',
    enunciado:
      'Está amarrado por el costado de estribor y da máquina avante con el timón metido hacia el muelle. ¿Qué cabo debe mantener firme para separar la popa del muelle?',
    opciones: ['El largo de popa', 'El esprín de popa', 'El esprín de proa', 'El través de proa'],
    correcta: 2,
    explicaciones: [
      'Incorrecto. El largo de popa no impide que el barco avance.',
      'Incorrecto. El esprín de popa frena el retroceso, no el avance.',
      'Correcto. Con el esprín de proa firme, el barco no avanza; la máquina y el timón hacen que la popa pivote y se separe del muelle.',
      'Incorrecto. El través solo mantiene el costado junto al muelle.',
    ],
    explicacion:
      'Es la maniobra clásica para desatracar: se larga todo menos el esprín de proa y se usa la máquina como bisagra.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT7',
  },
  {
    id: 'm7-3',
    enunciado: 'Navegando avante, si se gira la rueda a estribor, la proa:',
    opciones: ['Cae a estribor', 'Cae a babor', 'Se mantiene recta', 'Se levanta'],
    correcta: 0,
    explicaciones: [
      'Correcto. La pala desvía el agua y la proa cae hacia estribor.',
      'Incorrecto. Para caer a babor hay que girar la rueda a babor.',
      'Incorrecto. El timón solo queda a la vía si la rueda está centrada.',
      'Incorrecto. El timón no levanta la proa.',
    ],
    explicacion:
      'Con arrancada avante, el timón funciona como un ala: desvía el flujo de agua y hace girar el barco alrededor de su eje.',
    fuente: 'RD 875/2014, UT7',
  },
  {
    id: 'm7-4',
    enunciado: 'Con hélice dextrógira y marcha avante desde parado, la popa tiende a caer:',
    opciones: ['A estribor', 'A babor', 'No se mueve', 'Depende del timón'],
    correcta: 0,
    explicaciones: [
      'Correcto. La presión lateral de las palas lleva la popa a estribor.',
      'Incorrecto. A babor cae al dar atrás.',
      'Incorrecto. El efecto existe, sobre todo con poca arrancada.',
      'Incorrecto. Con el timón a la vía el efecto sigue notándose.',
    ],
    explicacion:
      'Es el efecto de la hélice o «walk»: se nota sobre todo al arrancar desde parado, cuando el timón aún no tiene flujo de agua. Con hélice dextrógira la popa cae a estribor avante y a babor atrás, así que conviene comprobarlo en el propio barco antes de maniobrar en puerto.',
    fuente: 'RD 875/2014, UT7',
  },
  {
    id: 'm7-5',
    enunciado: 'Al aproximarse a un atraque con viento, la maniobra debe hacerse:',
    opciones: [
      'A toda velocidad para no derivar',
      'Despacio, contra el viento y con el barco casi parado al llegar',
      'Dejando que el viento entre por la popa',
      'Siempre de popa al muelle',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. A más velocidad, más golpe contra el muelle.',
      'Correcto. Se llega despacio, gobernando contra el viento, para poder corregir y tocar el muelle con suavidad.',
      'Incorrecto. Con viento en popa el barco se descontrola y no frena.',
      'Incorrecto. La orientación depende del viento, la corriente y el espacio.',
    ],
    explicacion:
      'La velocidad de atraque debe ser la mínima que aún permita gobernar. Los cabos se dan largos primero y se cobran después.',
    fuente: 'RD 875/2014, UT7',
  },
  {
    id: 'm7-6',
    enunciado: 'Al dar marcha atrás para frenar, el timón:',
    opciones: [
      'Gobierna igual que avante',
      'Pierde eficacia y la popa tiende a mandar',
      'Se bloquea',
      'Gira al revés',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El flujo del agua cambia de sentido y el gobierno es peor.',
      'Correcto. En marcha atrás el timón recibe el agua al revés, pierde eficacia y el barco se gobierna peor.',
      'Incorrecto. El timón no se bloquea mecánicamente.',
      'Incorrecto. El timón no invierte su sentido de giro.',
    ],
    explicacion:
      'Por eso las maniobras delicadas se hacen avante, y la marcha atrás se usa para frenar y para girar aprovechando la hélice.',
    fuente: 'RD 875/2014, UT7',
  },
  {
    id: 'm7-7',
    enunciado: 'Para atracar de costado, lo correcto es:',
    opciones: [
      'Llegar con arrancada y dar atrás al tocar el muelle',
      'Llegar despacio, casi parado, con las defensas puestas',
      'Entrar de proa a toda velocidad',
      'Atracar siempre de popa',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El golpe contra el muelle puede dañar el casco y a las personas.',
      'Correcto. Se llega despacio, con las defensas colocadas y los cabos preparados.',
      'Incorrecto. La velocidad y la proa no facilitan el atraque de costado.',
      'Incorrecto. La orientación depende del viento, la corriente y el espacio disponible.',
    ],
    explicacion:
      'Un buen atraque no se nota: el barco llega, se apoya y se amarra sin golpes.',
    fuente: 'RD 875/2014, UT7',
  },
  {
    id: 'm7-8',
    enunciado: 'Para fondear, la aproximación se hace:',
    opciones: [
      'A favor del viento y de la corriente',
      'Contra el viento o la corriente, y con el barco parado al dar fondo',
      'En círculos hasta que el ancla agarre',
      'Siempre con el motor apagado',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. A favor, el barco pasa por encima del ancla y la línea se enreda.',
      'Correcto. Se llega contra el viento o la corriente y se da fondo con el barco parado, para que el ancla trabaje al caer hacia atrás.',
      'Incorrecto. Girar en círculos enreda la línea de fondeo.',
      'Incorrecto. El motor hace falta para maniobrar y para comprobar que el ancla ha agarrado.',
    ],
    explicacion:
      'Después de dar fondo se da atrás suave y se comprueban referencias en tierra para saber si el ancla garra o garrea.',
    fuente: 'RD 875/2014, UT7',
  },
]
