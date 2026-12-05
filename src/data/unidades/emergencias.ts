import type { UnidadContenido } from './tipos'

export const unidadEmergencias: UnidadContenido = {
  id: 'emergencias',
  titulo: 'Emergencias',
  introduccion:
    'Una emergencia no avisa: hombre al agua, vía de agua, incendio o abandono. Lo que salva vidas no es la improvisación, sino haber pensado antes qué se hace en cada caso y en qué orden.',
  secciones: [
    {
      id: 'hombre-al-agua',
      titulo: 'Hombre al agua',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Es la emergencia más urgente y la que más se entrena. La primera norma es no perder de vista a la persona: alguien señala con el brazo y no deja de mirarla, aunque el barco se aleje.',
        },
        {
          tipo: 'lista',
          items: [
            'Grita «hombre al agua» y marca la posición en el GPS en el mismo momento.',
            'Lanza el aro salvavidas con cabo y, si es de noche, una luz o una bengala para iluminar la zona.',
            'Ponte en punto muerto para que la hélice no golpee a la persona.',
            'Da la vuelta con una maniobra amplia y vuelve por sotavento, para que el barco le dé abrigo.',
            'Aproxímate despacio, con el motor en punto muerto cerca, y sácalo con escala o cincha.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'La hélice mata',
          texto:
            'La mayoría de las muertes en hombre al agua no son por ahogamiento, sino por la hélice. Antes de acercarte, punto muerto o motor parado. Siempre.',
        },
        {
          tipo: 'texto',
          texto:
            'Si el barco ya se ha alejado, la maniobra de Williamson o el giro rápido devuelven el barco al punto donde cayó la persona. En agua fría, el tiempo cuenta doble: la hipotermia incapacita en minutos.',
        },
      ],
    },
    {
      id: 'socorro',
      titulo: 'Pedir socorro por radio',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Por VHF, el canal 16 es el de socorro y llamada. La palabra que se usa depende de la gravedad, y no es lo mismo pedir ayuda inmediata que avisar de un problema sin peligro inmediato para las personas.',
        },
        {
          tipo: 'tabla',
          titulo: 'Las tres llamadas de socorro',
          cabecera: ['Llamada', 'Cuándo se usa', 'Qué significa'],
          filas: [
            ['MAYDAY', 'Peligro grave e inminente para personas o barco', 'Necesito ayuda inmediata; se repite tres veces'],
            ['PAN PAN', 'Urgencia, pero sin peligro inmediato para las personas', 'Aviso de un problema que puede empeorar'],
            ['SÉCURITÉ', 'Mensaje de seguridad para los demás navegantes', 'Aviso de un peligro: objeto a la deriva, temporal, etc.'],
          ],
        },
        {
          tipo: 'lista',
          items: [
            'En el MAYDAY se dice: MAYDAY tres veces, el nombre del barco tres veces, la posición, la naturaleza del peligro, las personas a bordo y lo que necesitas.',
            'Con DSC se pulsa el botón de socorro y el equipo envía la alerta con la posición; después se habla por el canal 16.',
            'Si el barco se hunde, la radiobaliza EPIRB emite la posición por satélite. Se activa sola al flotar solo si lleva soporte de liberación automática; si no, hay que accionarla a mano.',
            'El teléfono 112 y el canal 16 de Salvamento Marítimo son las dos vías principales.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'No cuelgues',
          texto:
            'Una vez establecida la comunicación con Salvamento, no abandones el canal 16 ni apagues la radio. Ellos te van a dar instrucciones y necesitan saber que sigues ahí.',
        },
      ],
    },
    {
      id: 'via-de-agua',
      titulo: 'Vía de agua',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El agua que entra se puede controlar si se encuentra el sitio y se achica más rápido de lo que entra. Lo primero es localizar la entrada y taponarla; lo segundo, achicar y cerrar lo que se pueda cerrar.',
        },
        {
          tipo: 'lista',
          items: [
            'Cierra las puertas estancas y las válvulas de fondo si el agua va a más.',
            'Busca la entrada: por dentro se ve el chorro y por fuera se ve la salida de aire.',
            'Taponar con lo que haya: cuñas, trapos, una vela, una defensa, incluso una prenda.',
            'Achica con la bomba de sentina y, si no basta, con cubos y la tripulación organizada.',
            'Si no se controla, se lanza el MAYDAY y se prepara el abandono, sin esperar al último momento.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'Cada minuto cuenta',
          texto:
            'Un agujero de dos centímetros a medio metro bajo el agua puede meter cientos de litros por minuto. Si el agua sube y no puedes achicar, no esperes: pide ayuda mientras todavía hay radio.',
        },
      ],
    },
    {
      id: 'incendio-abandono',
      titulo: 'Incendio y abandono del barco',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El fuego a bordo se combate en el primer minuto, con el extintor y cortando combustible y corriente. Si no se controla, el humo es más peligroso que las llamas: mata antes y no se ve.',
        },
        {
          tipo: 'lista',
          items: [
            'Corta el combustible y el interruptor general de baterías.',
            'Usa el extintor en la base de las llamas, en pasadas cortas.',
            'Si hay humo, agáchate y sal a cubierta; cierra la puerta para quitar aire al fuego.',
            'Si el fuego no se controla, lanza el MAYDAY y prepara el abandono.',
            'El abandono se hace con chaleco, ropa de abrigo, agua y la radiobaliza y el equipo de supervivencia.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'La balsa no es un bote de paseo',
          texto:
            'Se abandona el barco cuando permanecer a bordo deja de ser seguro: un hundimiento, un fuego fuera de control, una vía de agua que no se puede achicar o una amenaza equivalente. La decisión se toma con las circunstancias y con las instrucciones de Salvamento Marítimo, no con una lista cerrada. Una balsa es pequeña, incómoda y fría: úsala como último recurso, pero tenla localizada y lista para lanzarla al agua.',
        },
      ],
    },
    {
      id: 'primeros-auxilios',
      titulo: 'Primeros auxilios a bordo',
      bloques: [
        {
          tipo: 'lista',
          items: [
            'Hipotermia: ropa seca, abrigo, bebida caliente sin alcohol y traslado a tierra. No frotar las extremidades.',
            'Quemaduras: agua templada durante varios minutos, cubrir con paño limpio y no romper las ampollas.',
            'Golpe en la cabeza: no mover a la persona si hay sospecha de lesión en el cuello; inmovilizar y pedir ayuda.',
            'Mareo: sentarse en cubierta, mirar al horizonte, aire fresco y agua. Si no mejora, revisar si es algo más.',
            'Parada cardiorrespiratoria: llamar al 112, empezar RCP y usar el desfibrilador si se tiene a bordo.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'El botiquín se revisa cada temporada',
          texto:
            'Un botiquín con medicamentos caducados o sin gasas estériles no sirve. Revísalo al empezar la temporada y repón lo que falte antes de la primera salida larga.',
        },
      ],
    },
  ],
  resumen: [
    'Hombre al agua: no perderlo de vista, marcar posición, aro, punto muerto y vuelta por sotavento.',
    'MAYDAY: peligro grave e inminente. PAN PAN: urgencia. SÉCURITÉ: seguridad para los demás.',
    'En la llamada de socorro: nombre, posición, peligro, personas a bordo y ayuda necesaria.',
    'Vía de agua: localizar, taponar, achicar y cerrar válvulas; si no se controla, MAYDAY y preparar abandono.',
    'Incendio: cortar combustible y corriente, extintor en la base de las llamas; el humo mata antes que el fuego.',
    'Abandono: chaleco, abrigo, agua, radiobaliza y balsa; solo como último recurso.',
  ],
}
