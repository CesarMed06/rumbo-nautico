import type { Pregunta } from './tipos'

export const preguntasSeguridad: Pregunta[] = [
  {
    id: 's3-1',
    enunciado: 'Navegando con mala mar, ¿qué se debe hacer para evitar cabezadas fuertes?',
    opciones: [
      'Atravesarse a la mar',
      'Aumentar la velocidad para pasar las olas rápido',
      'Moderar la velocidad y recibir la mar por la amura',
      'Parar el motor y quedarse a la deriva',
    ],
    correcta: 2,
    explicaciones: [
      'Incorrecto. Atravesarse a la mar hace que el barco abarque y pueda volcar o embarrancar agua.',
      'Incorrecto. Correr con mala mar hace despegar el barco y golpear con fuerza al caer.',
      'Correcto. Se modera la velocidad y se busca un ángulo de amura, ni de proa ni de través, para subir y bajar las olas con suavidad.',
      'Incorrecto. Sin arrancada el barco pierde gobierno y queda atravesado a la mar.',
    ],
    explicacion:
      'La amura es el ángulo más cómodo con mar gruesa: el barco sube la ola en diagonal y no la golpea de proa ni la recibe de costado.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT3',
  },
  {
    id: 's3-2',
    enunciado: 'Al entrar en un banco de niebla, lo primero que hay que hacer es:',
    opciones: [
      'Mantener el rumbo y la velocidad para salir cuanto antes',
      'Reducir la velocidad y extremar la vigilancia, con el oído y la vista',
      'Encender las luces de navegación y nada más',
      'Fondear en mitad del canal',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Con niebla no se ve nada: mantener la velocidad es la forma más rápida de abordar.',
      'Correcto. Se navega a velocidad de seguridad, con vigilancia auditiva, señales acústicas y radar o AIS si se tiene.',
      'Incorrecto. Las luces son obligatorias, pero no sustituyen a reducir la velocidad y vigilar.',
      'Incorrecto. Fondear en un canal es peligroso y suele estar prohibido.',
    ],
    explicacion:
      'En visibilidad reducida el RIPA obliga a navegar a velocidad de seguridad y a emitir las señales acústicas correspondientes.',
    fuente: 'RD 875/2014, UT3',
  },
  {
    id: 's3-3',
    enunciado: 'Cuando el tiempo empeora, es recomendable dejar la costa:',
    opciones: ['A barlovento', 'A sotavento', 'Justo por el través', 'Da igual, no influye'],
    correcta: 0,
    explicaciones: [
      'Correcto. Si la costa queda a barlovento, el viento sopla desde tierra hacia el mar: empuja el barco lejos de la costa y conservas espacio de mar para maniobrar.',
      'Incorrecto. Con la costa a sotavento el viento y el oleaje empujan el barco hacia tierra. Es una costa de sotavento peligrosa (lee shore), la peor situación con mal tiempo.',
      'Incorrecto. Con la costa por el través el barco puede derivar hacia ella si el viento o la corriente la empujan.',
      'Incorrecto. La posición de la costa respecto al viento cambia por completo la seguridad y la salida disponible.',
    ],
    explicacion:
      'Barlovento es el lado de donde viene el viento. Con la costa a barlovento, el viento sopla de tierra mar adentro y te separa de ella. Con la costa a sotavento, en cambio, el viento y la mar te empujan hacia tierra: es la clásica costa de sotavento peligrosa.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT3',
  },
  {
    id: 's3-4',
    enunciado:
      'Los equipos de navegación por satélite (GNSS) suelen tener un botón que se pulsa si cae alguien al agua. ¿Para qué sirve?',
    opciones: [
      'Para que el piloto automático haga la maniobra de Anderson',
      'Para memorizar las coordenadas y la hora del momento de la caída y poder volver al punto',
      'Para activar la alarma de profundidad',
      'Para avisar por radio a Salvamento Marítimo',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El piloto automático no hace esa maniobra solo; hay que gobernarlo.',
      'Correcto. El botón MOB guarda la posición y la hora, y el equipo guía de vuelta a ese punto.',
      'Incorrecto. La alarma de profundidad es otra función, la sonda.',
      'Incorrecto. Para avisar por radio hay que usar el VHF, normalmente un MAYDAY.',
    ],
    explicacion:
      'Se llama botón MOB (Man OverBoard). Marca el punto y luego se navega de vuelta con el rumbo que indica el equipo.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT3',
  },
  {
    id: 's3-5',
    enunciado: '¿Qué es una radiobaliza EPIRB?',
    opciones: [
      'Una radio portátil de VHF para hablar con el puerto',
      'Un equipo que, al activarse, emite una señal de socorro por satélite con la identificación del barco',
      'Un reflector de radar pasivo',
      'Una baliza luminosa para señalar un canal',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La radio portátil de VHF es otra cosa y no llega al satélite.',
      'Correcto. La EPIRB emite en 406 MHz a los satélites de búsqueda y rescate y añade una señal en 121,5 MHz para la localización final.',
      'Incorrecto. El reflector de radar no emite ninguna señal de socorro.',
      'Incorrecto. Las balizas de canal son marcas de balizamiento.',
    ],
    explicacion:
      'La EPIRB debe estar registrada a nombre del barco y con los datos actualizados. Una activación accidental se avisa cuanto antes a Salvamento Marítimo.',
    fuente: 'RD 875/2014, UT3',
  },
  {
    id: 's3-6',
    enunciado: 'Para usar la balsa salvavidas en una emergencia, hay que:',
    opciones: [
      'Lanzarla al agua y tirar del cabo de activación para que se hinche',
      'Hincharla en cubierta y luego saltar encima',
      'Abrirla dentro de la cabina',
      'Esperar a que el barco se hunda para que flote sola',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Se lanza al agua, se tira del cabo de activación (rabiza) y la balsa se hincha sola.',
      'Incorrecto. La balsa se hincha al contacto con el agua o al tirar del cabo, nunca encima de la cubierta.',
      'Incorrecto. En un espacio cerrado no se puede hinchar y no se podría salir.',
      'Incorrecto. Hay que prepararla antes de abandonar el barco, no esperar a hundirse.',
    ],
    explicacion:
      'La balsa va estibada en cubierta, con su rabiza amarrada al barco. Se lanza al agua por la borda de sotavento y se sube ya hinchada.',
    fuente: 'RD 875/2014, UT3',
  },
  {
    id: 's3-7',
    enunciado: 'El aro salvavidas que se lleva a bordo debe ir provisto de:',
    opciones: [
      'Una rabiza y una luz de encendido automático',
      'Un ancla pequeña',
      'Un extintor',
      'Una radio VHF',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La rabiza permite lanzarlo y recuperarlo, y la luz lo hace visible de noche.',
      'Incorrecto. El aro no lleva ancla.',
      'Incorrecto. El extintor es otro elemento del material de seguridad.',
      'Incorrecto. La radio no forma parte del aro.',
    ],
    explicacion:
      'El aro se lanza cerca de la persona, no encima. La rabiza se sujeta para poder cobrarlo y acercarlo al costado.',
    fuente: 'RD 875/2014, UT3',
  },
  {
    id: 's3-8',
    enunciado: 'Sobre el chaleco salvavidas, ¿qué afirmación es correcta?',
    opciones: [
      'Basta con llevarlo guardado en un armario',
      'Hay que revisarlo antes de salir y ponérselo antes de que sea necesario',
      'Solo es obligatorio para los niños',
      'Se puede sustituir por un flotador de piscina',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. De nada sirve guardado si hay que buscarlo en una emergencia.',
      'Correcto. Se revisan hebillas, cintas y flotabilidad, y se pone antes de que el barco esté en peligro.',
      'Incorrecto. Es obligatorio para toda la tripulación, con tallas adecuadas.',
      'Incorrecto. Un flotador de piscina no mantiene la cabeza fuera del agua ni está homologado.',
    ],
    explicacion:
      'Con el chaleco puesto se puede nadar y mantenerse boca arriba. Sin él, en agua fría, la fuerza se pierde en minutos.',
    fuente: 'RD 875/2014, UT3',
  },
  {
    id: 's3-9',
    enunciado: 'Antes de usar una bengala de socorro hay que comprobar:',
    opciones: [
      'Que no esté caducada y que se usa apuntando lejos de personas y aeronaves',
      'Que sea del color que más destaque',
      'Que esté fría al tacto',
      'Que se pueda lanzar desde cualquier sitio, incluso dentro de la cabina',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Las bengalas caducan y hay que usarlas hacia el exterior, nunca hacia personas ni aeronaves.',
      'Incorrecto. El color está normalizado; lo que importa es la caducidad y el uso correcto.',
      'Incorrecto. No es un criterio de uso.',
      'Incorrecto. Nunca se enciende una bengala dentro de la cabina: hay humo y riesgo de incendio.',
    ],
    explicacion:
      'El material pirotécnico tiene fecha de caducidad y debe sustituirse. Una bengala caducada puede fallar justo cuando hace falta.',
    fuente: 'RD 875/2014, UT3',
  },
  {
    id: 's3-10',
    enunciado: 'El material de seguridad obligatorio de una embarcación depende de:',
    opciones: [
      'El color del casco',
      'La zona de navegación y la eslora de la embarcación',
      'La marca del motor',
      'El número de puertos que visita al año',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El color no influye en el material exigido.',
      'Correcto. Cuanto más lejos de la costa y mayor es la embarcación, más material se exige.',
      'Incorrecto. El motor no determina la lista de material.',
      'Incorrecto. Lo que cuenta es la zona en la que se navega, no cuántas veces.',
    ],
    explicacion:
      'La lista oficial se organiza por zonas de navegación. Antes de salir hay que comprobar que todo el material está a bordo, revisado y en su sitio.',
    fuente: 'RD 875/2014, UT3',
  },
]
