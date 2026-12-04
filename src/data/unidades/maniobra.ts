import type { UnidadContenido } from './tipos'

export const unidadManiobra: UnidadContenido = {
  id: 'maniobra',
  titulo: 'Maniobra',
  introduccion:
    'Maniobrar es usar el motor, el timón, los cabos y el ancla para mover el barco justo donde quieres, con viento y corriente en contra. En el examen se pregunta lo que se hace en cada situación, no lo que se siente al volante.',
  secciones: [
    {
      id: 'helice',
      titulo: 'El timón y el efecto de la hélice',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El timón solo gobierna cuando el agua pasa por él: con el barco parado y el motor al ralentí, el barco no responde igual. Además, la hélice no empuja en línea recta perfecta: su giro desplaza la popa hacia un lado, y ese efecto se nota sobre todo marcha atrás.',
        },
        {
          tipo: 'lista',
          items: [
            'Con la hélice girando a la derecha (la mayoría), la popa tiende a irse a estribor al arrancar y a babor al dar atrás.',
            'Ese desplazamiento de la popa se llama efecto de la hélice o «walk» y se usa a favor al atracar.',
            'Para frenar se da marcha atrás con tiempo y a pocas revoluciones: no se para un barco en dos metros.',
            'El barco sigue avanzando por su inercia aunque pongas punto muerto: calcula la deriva.',
            'En marcha atrás el timón actúa invertido: con el timón a babor, la popa cae a estribor.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Todo se hace despacio',
          texto:
            'En puerto se maniobra a la mínima velocidad que permita gobernar. Un golpe a dos nudos abolla el casco; a medio nudo, se puede corregir. Si dudas, para el barco y vuelve a empezar.',
        },
      ],
    },
    {
      id: 'atraque',
      titulo: 'Atraque y desatraque',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Atracar bien es llegar con el barco casi parado, con las defensas puestas y los cabos preparados. Antes de empezar hay que mirar el viento y la corriente: son ellos los que deciden por dónde entrar y qué cabo se da primero.',
        },
        {
          tipo: 'tabla',
          titulo: 'Cómo influye cada condición',
          cabecera: ['Condición', 'Efecto en el atraque'],
          filas: [
            ['Viento de través', 'Empuja el barco contra o lejos del muelle; se entra con el viento de cara al muelle o se abarloa rápido'],
            ['Viento de proa', 'Frena el barco y ayuda a mantener el rumbo; es el más cómodo para atracar'],
            ['Viento de popa', 'Acelera el barco y cuesta frenar; conviene entrar más despacio'],
            ['Corriente de proa', 'Frena y ayuda a gobernar'],
            ['Corriente de popa', 'Acelera; hay que dar atrás antes'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'Se entra despacio, con el través paralelo al muelle y las defensas en el costado que toca.',
            'El primer cabo que se da suele ser el largo de proa o el de popa, según el viento y la corriente.',
            'Con viento que separa del muelle, se da primero el cabo de proa y se aguanta con motor avante.',
            'Al desatracar, se sueltan primero los cabos de popa, se da atrás y se sale por donde el viento y la corriente empujan.',
            'Nunca se empuja el muelle con las manos ni se frena el barco con el pie: se usan los cabos y el motor.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'La maniobra se prepara antes',
          texto:
            'Defensas colgadas, cabos pasados por las guías, tripulación con chaleco y cada uno en su puesto antes de llegar. Preparar la maniobra con el barco ya dentro del puerto es cuando se rompen las cosas.',
        },
      ],
    },
    {
      id: 'fondeo',
      titulo: 'Elegir dónde fondear',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Un fondeo seguro empieza por elegir bien el sitio: fondo de arena o fango, poca profundidad, resguardo del viento y espacio para girar alrededor del ancla. La cadena o el cabo deben largarse con una longitud proporcional al fondo.',
        },
        {
          tipo: 'lista',
          items: [
            'Fondo de arena o fango: agarra bien. Roca, algas o cascajo: el ancla puede garrear.',
            'Larga de tres a cinco veces la profundidad de fondeo con cadena, y de cinco a siete con cabo; con mal tiempo, más.',
            'Comprueba que el ancla agarra: da atrás despacio y mira si el barco se queda o garrea.',
            'Deja espacio para girar 360 grados alrededor del ancla sin tocar a nadie.',
            'No fondees sobre cables, bajos, zonas de baño ni en el canal de entrada a puerto.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Garrear es lo peor que puede pasar',
          texto:
            'Si el ancla garrea de noche y no lo notas, el barco puede acabar en la playa o contra otro. Fondea lejos de la costa, marca la posición en el GPS con alarma y levántate a mirar si el tiempo empeora.',
        },
      ],
    },
    {
      id: 'mal-tiempo',
      titulo: 'Gobierno con mal tiempo',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Cuando el mar se pone feo, la prioridad es no cruzar el barco a las olas y no perder el gobierno. Cada barco tiene su manera de navegar con seguridad, pero hay reglas generales que sirven para casi todos.',
        },
        {
          tipo: 'lista',
          items: [
            'Se navega con la proa ligeramente abierta al mar, a la velocidad que permita subir la ola sin saltar ni clavarse.',
            'Si hay que correr el temporal, se hace con la popa y velocidad suficiente para no ser alcanzado por una ola por detrás.',
            'Nunca se pone el barco de costado a las olas: es la posición en la que vuelca o se llena de agua.',
            'Se cierran escotillas, se asegura todo lo que pueda moverse y todos con chaleco.',
            'Si el motor falla, se puede capear con el ancla de capa o con una driza y un cabo a popa, según el barco.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Mejor no salir',
          texto:
            'Con aviso de temporal, la maniobra más segura es quedarse en puerto. Si te pilla en el agua, avisa por radio a Salvamento y sigue un rumbo que no te obligue a cruzar el mar de costado.',
        },
      ],
    },
    {
      id: 'remolque',
      titulo: 'Remolque y varada',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Remolcar es una maniobra que parece sencilla y no lo es: el cabo trabaja con mucha tensión y el barco remolcado puede alcanzar al que remolca. Se remolca despacio, con cabo largo y con alguien vigilando.',
        },
        {
          tipo: 'lista',
          items: [
            'El cabo de remolque se da en un punto fuerte y se larga largo, para que dé elasticidad.',
            'Se arranca suavemente y se para también suavemente: los tirones rompen cabos y arrancan norays.',
            'En el barco remolcado se gobierna con el timón, no se deja a la deriva.',
            'Si el barco remolcado es grande, se remolca por la proa y con la popa libre.',
            'Para varar de forma controlada se busca fondo de arena, se entra despacio y se sale con la marea.',
          ],
        },
      ],
    },
  ],
  resumen: [
    'El timón necesita agua en movimiento; la hélice desplaza la popa (efecto de la hélice), sobre todo en marcha atrás.',
    'En puerto se maniobra despacio y con defensas y cabos preparados antes de llegar.',
    'Viento de través: el más complicado; viento de proa: el más cómodo. El primer cabo depende de la corriente.',
    'Se fondea en arena o fango, con 3 a 5 veces la profundidad de cabo o cadena, y se comprueba que agarra.',
    'Con mal tiempo: proa ligeramente abierta al mar o corriendo el temporal, nunca de costado a las olas.',
    'El remolque se hace despacio, con cabo largo y arrancando y frenando con suavidad.',
  ],
}
