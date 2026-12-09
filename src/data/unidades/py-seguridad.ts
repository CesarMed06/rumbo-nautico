import type { UnidadContenido } from './tipos'

export const unidadPySeguridad: UnidadContenido = {
  id: 'py-gen-seguridad',
  titulo: 'Seguridad en la mar',
  introduccion:
    'En el módulo genérico de Patrón de Yate la seguridad se estudia desde la organización de a bordo: quién hace qué, con qué medios y en qué orden. No basta con llevar el material; hay que saber usarlo y mantenerlo.',
  secciones: [
    {
      id: 'organizacion',
      titulo: 'Organización y obligaciones del patrón',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El patrón responde de la seguridad de la embarcación y de todas las personas a bordo. Antes de salir revisa la previsión, la derrota, el combustible, el agua, el material de seguridad y la lista de tripulantes. Deja un plan de navegación a alguien en tierra cuando la travesía sea larga.',
        },
        {
          tipo: 'lista',
          items: [
            'Comprobar la meteorología y los avisos a navegantes antes de cada salida.',
            'Asignar puestos y funciones en caso de emergencia; hacer una reunión breve con la tripulación.',
            'Revisar el material de seguridad y su caducidad: bengalas, extintores, rabizas, chalecos.',
            'Conocer la posición, la derrota de escape y los puertos de refugio.',
            'No salir con niebla cerrada, aviso de temporal o tripulación sin experiencia si no es imprescindible.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'La seguridad no es un cajón',
          texto:
            'Un chaleco guardado y una bengala caducada no protegen. El material debe estar accesible, revisado y conocido por toda la tripulación.',
        },
      ],
    },
    {
      id: 'material',
      titulo: 'Material de seguridad y radiocomunicaciones',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'El material obligatorio depende de la zona de navegación y de la eslora. El Real Decreto 339/2021 regula el equipo de seguridad de las embarcaciones de recreo. Para el examen de PY interesa conocer la función de cada equipo y su uso, no solo la lista.',
        },
        {
          tipo: 'tabla',
          titulo: 'Equipos que hay que saber usar',
          cabecera: ['Equipo', 'Para qué sirve', 'Punto clave'],
          filas: [
            ['Chaleco salvavidas', 'Mantener la flotación y la cabeza fuera del agua', 'Debe ser de la talla correcta y estar accesible'],
            ['Aro salvavidas con rabiza', 'Recuperar a una persona del agua', 'La rabiza permite lanzarlo con precisión'],
            ['Bengalas y señales', 'Pedir auxilio y señalar la posición', 'Caducan; se usan según el tipo y el momento'],
            ['Extintor', 'Apagar un fuego incipiente', 'Se dirige a la base del fuego, no a las llamas'],
            ['Radiobaliza EPIRB', 'Emitir una alerta de socorro por satélite', 'Se activa manualmente o al hundirse'],
            ['SART o AIS-SART', 'Localizar la balsa en el radar o en el AIS', 'Se activa al abandonar el barco'],
            ['Balsa salvavidas', 'Permitir la supervivencia tras el abandono', 'Se revisa periódicamente y se lanza al agua'],
          ],
        },
        {
          tipo: 'texto',
          texto:
            'La radio VHF es el medio principal de comunicación costera. El canal 16 es el canal de socorro, urgencia y llamada. El DSC (llamada selectiva digital) permite enviar una alerta con la identidad del barco y la posición. El MMSI es el número único de la estación de barco.',
        },
        {
          tipo: 'lista',
          items: [
            'Mayday: peligro grave e inminente para la vida. Se repite tres veces.',
            'Pan-pan: urgencia, sin peligro inmediato para la vida.',
            'Sécurité: seguridad, avisos de navegación o meteorología.',
            'En una llamada de socorro se da la identidad, la posición, la naturaleza del peligro y las personas a bordo.',
          ],
        },
      ],
    },
    {
      id: 'hombre-al-agua',
      titulo: 'Hombre al agua y abandono',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'La primera reacción es gritar «hombre al agua», marcar la posición y lanzar el aro con rabiza. Después se maniobra para volver, manteniendo a la persona a la vista. La aproximación se hace contra el viento y la mar, con el barco parado al lado de la persona.',
        },
        {
          tipo: 'lista',
          items: [
            'Gritar «hombre al agua» y designar un vigía que no pierda de vista a la persona.',
            'Pulsar MOB en el GPS o marcar la posición en la carta.',
            'Lanzar el aro con rabiza y, si es de noche, iluminar la zona.',
            'Maniobrar para volver con el barco, no para que la persona nade hacia el barco.',
            'Recuperar a la persona por la popa o por una escala, con el motor en punto muerto.',
            'Aplicar primeros auxilios y tratar la hipotermia.',
          ],
        },
        {
          tipo: 'destacado',
          titulo: 'El orden importa',
          texto:
            'Primero se mantiene la vista y la posición; después se maniobra. Perder de vista a una persona en la mar reduce mucho las posibilidades de encontrarla.',
        },
      ],
    },
    {
      id: 'incendios-abandono',
      titulo: 'Incendios, vías de agua y abandono',
      bloques: [
        {
          tipo: 'texto',
          texto:
            'Un incendio a bordo se combate cerrando el paso de aire, cortando el combustible y usando el extintor adecuado. Nunca se abre una puerta que separa un fuego sin estar preparado: el aire puede avivarlo. Si el fuego no se controla, se prepara el abandono y se pide socorro.',
        },
        {
          tipo: 'lista',
          items: [
            'Antes de abrir un compartimento con fuego, comprobar la temperatura de la puerta y tener el extintor preparado.',
            'No usar agua en fuegos eléctricos o de combustible.',
            'Una vía de agua se localiza y se achica; si no se controla, se busca el origen y se tapona.',
            'El abandono se ordena solo cuando el barco ya no es seguro. Se lanza la balsa, se activa la EPIRB y se sube con el equipo de supervivencia.',
            'En la balsa se mantiene la unión con los demás, se raciona el agua y se usan las señales de socorro.',
          ],
        },
        {
          tipo: 'tabla',
          titulo: 'Prioridades en una emergencia',
          cabecera: ['Fase', 'Objetivo', 'Acción principal'],
          filas: [
            ['Prevención', 'Evitar la emergencia', 'Revisión, previsión y plan de navegación'],
            ['Respuesta', 'Controlar el problema', 'Avisar, actuar y pedir ayuda'],
            ['Supervivencia', 'Mantener la vida', 'Chaleco, balsa, agua y señales'],
            ['Rescate', 'Facilitar la localización', 'EPIRB, SART, radio y bengalas'],
          ],
        },
      ],
    },
  ],
  resumen: [
    'El patrón organiza la seguridad antes de salir y asigna funciones.',
    'El material debe estar accesible, revisado y dentro de su caducidad.',
    'Mayday es peligro grave; pan-pan es urgencia; sécurité es seguridad.',
    'En hombre al agua primero se mantiene la vista y la posición.',
    'El abandono se ordena solo cuando el barco deja de ser seguro.',
  ],
  recursos: [
    {
      tipo: 'oficial',
      titulo: 'Real Decreto 339/2021, equipo de seguridad',
      descripcion: 'Norma consolidada del equipo de seguridad de embarcaciones de recreo.',
      url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2021-13888',
    },
  ],
}
