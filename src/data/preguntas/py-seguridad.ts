import type { Pregunta } from './tipos'

export const preguntasPySeguridad: Pregunta[] = [
  {
    id: 'py-seg-01',
    enunciado: '¿Cuál es la primera obligación del patrón antes de iniciar una travesía?',
    opciones: [
      'Comprobar la previsión, la derrota y el material de seguridad',
      'Repostar hasta el máximo aunque no sea necesario',
      'Salir cuanto antes para aprovechar la marea',
      'Dejar la radio apagada para ahorrar batería',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La preparación previa es la primera medida de seguridad: tiempo, derrota, combustible y material revisado.',
      'Incorrecto. Repostar sin necesidad añade peso y no sustituye la planificación.',
      'Incorrecto. La prisa es una causa frecuente de errores en la salida.',
      'Incorrecto. La radio debe estar operativa y a la escucha en el canal 16.',
    ],
    explicacion:
      'El patrón responde de la seguridad de la embarcación y de la tripulación. Antes de salir debe revisar la meteorología, la derrota, el combustible, el agua y el material de seguridad.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT1',
  },
  {
    id: 'py-seg-02',
    enunciado: '¿Qué equipo permite mantener la flotación de una persona en el agua?',
    opciones: ['El chaleco salvavidas', 'El extintor', 'La bengala de mano', 'El compás de puntas'],
    correcta: 0,
    explicaciones: [
      'Correcto. El chaleco salvavidas mantiene la flotación y ayuda a mantener la cabeza fuera del agua.',
      'Incorrecto. El extintor sirve para apagar un fuego, no para flotar.',
      'Incorrecto. La bengala es una señal luminosa de socorro.',
      'Incorrecto. El compás de puntas es un instrumento de medida sobre la carta.',
    ],
    explicacion:
      'El chaleco debe ser de la talla correcta, estar en buen estado y ser accesible. No sirve de nada guardado en un compartimento cerrado.',
    fuente: 'RD 339/2021, equipo de seguridad · UT1',
  },
  {
    id: 'py-seg-03',
    enunciado: '¿Para qué sirve una radiobaliza EPIRB?',
    opciones: [
      'Para emitir una alerta de socorro por satélite',
      'Para medir la profundidad del agua',
      'Para cargar la batería del motor',
      'Para hablar con otra embarcación por VHF',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La EPIRB transmite una señal de socorro que llega a los centros de salvamento por satélite.',
      'Incorrecto. La profundidad se mide con la sonda.',
      'Incorrecto. La EPIRB tiene su propia batería y no carga el motor.',
      'Incorrecto. La VHF es un equipo distinto, para comunicaciones de corto alcance.',
    ],
    explicacion:
      'La EPIRB se activa manualmente o de forma automática al hundirse el barco. Debe estar registrada y con la batería y la fecha de revisión en vigor.',
    fuente: 'RD 339/2021, equipo de seguridad · UT1',
  },
  {
    id: 'py-seg-04',
    enunciado: '¿Qué significa la señal «mayday» por radio?',
    opciones: [
      'Peligro grave e inminente para la vida',
      'Un aviso de seguridad sobre el tráfico marítimo',
      'Una urgencia médica sin peligro inmediato',
      'Una llamada de rutina entre dos barcos',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. «Mayday» se usa solo cuando hay peligro grave e inminente para la vida.',
      'Incorrecto. Los avisos de seguridad usan «sécurité».',
      'Incorrecto. La urgencia sin peligro inmediato usa «pan-pan».',
      'Incorrecto. Una llamada de rutina no usa la señal de socorro.',
    ],
    explicacion:
      'La señal se repite tres veces y se da la identidad, la posición, la naturaleza del peligro y las personas a bordo. Nunca se usa para una avería sin riesgo para la vida.',
    fuente: 'RD 875/2014, anexo IV · UT1',
  },
  {
    id: 'py-seg-05',
    enunciado: '¿Cuándo se usa la señal «pan-pan»?',
    opciones: [
      'En una urgencia que no implica peligro inmediato para la vida',
      'En un peligro grave e inminente',
      'Para pedir la previsión meteorológica',
      'Para identificar el barco en el puerto',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. «Pan-pan» indica urgencia, por ejemplo una avería o una asistencia médica sin riesgo inmediato.',
      'Incorrecto. El peligro grave e inminente se anuncia con «mayday».',
      'Incorrecto. La previsión se pide por los canales de seguridad marítima.',
      'Incorrecto. La identificación no requiere una señal de urgencia.',
    ],
    explicacion:
      'La escala de prioridad es mayday, pan-pan y sécurité. Usar una señal de socorro para una situación menor puede bloquear el canal y retrasar una emergencia real.',
    fuente: 'RD 875/2014, anexo IV · UT1',
  },
  {
    id: 'py-seg-06',
    enunciado: 'En un hombre al agua, ¿qué se hace primero?',
    opciones: [
      'Gritar «hombre al agua», marcar la posición y mantener la vista',
      'Parar el motor y esperar instrucciones',
      'Lanzar la balsa salvavidas',
      'Bajar a nadar tras la persona',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Primero se avisa, se marca la posición y se designa a alguien que no pierda de vista a la persona.',
      'Incorrecto. Parar sin maniobra ni vigilancia puede hacer que se pierda de vista.',
      'Incorrecto. La balsa es para el abandono del barco, no para un rescate individual.',
      'Incorrecto. Un rescatador sin preparación puede convertirse en una segunda víctima.',
    ],
    explicacion:
      'Después se lanza el aro con rabiza y se maniobra para volver contra el viento y la mar. La persona debe permanecer a la vista en todo momento.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT1',
  },
  {
    id: 'py-seg-07',
    enunciado: '¿Cómo se combate un incendio en un compartimento cerrado?',
    opciones: [
      'Cerrando el paso de aire, cortando el combustible y usando el extintor adecuado',
      'Abriendo todas las puertas para ventilar',
      'Echando agua sobre cualquier fuego',
      'Esperando a que se apague solo',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El fuego necesita aire y combustible; se cortan ambos y se usa el agente extintor adecuado.',
      'Incorrecto. Abrir las puertas aporta oxígeno y puede avivar el incendio.',
      'Incorrecto. El agua no se usa en fuegos eléctricos o de combustible.',
      'Incorrecto. Un incendio a bordo no se deja evolucionar: se combate o se abandona.',
    ],
    explicacion:
      'Antes de abrir un compartimento se comprueba la temperatura de la puerta y se prepara el extintor. Si el fuego no se controla, se pide socorro y se prepara el abandono.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT1',
  },
  {
    id: 'py-seg-08',
    enunciado: '¿Qué se hace ante una vía de agua que no se puede controlar?',
    opciones: [
      'Localizar el origen, achicar y preparar el abandono si el barco no es seguro',
      'Acelerar para que entre menos agua',
      'Cerrar todas las escotillas y seguir navegando',
      'Apagar la radio para no alarmar',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Se busca el origen, se achica y se valora si el barco puede mantenerse a flote.',
      'Incorrecto. La velocidad no cierra la vía de agua y puede empeorarla.',
      'Incorrecto. Cerrar escotillas sin controlar la entrada puede atrapar agua y agravar la situación.',
      'Incorrecto. La radio es esencial para pedir ayuda.',
    ],
    explicacion:
      'Una vía de agua se controla con bombas, tapones o colchones de colisión. Si el agua supera la capacidad de achique, se pide socorro y se prepara la balsa.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT1',
  },
  {
    id: 'py-seg-09',
    enunciado: '¿Cuándo se ordena el abandono del barco?',
    opciones: [
      'Cuando el barco ya no es seguro y el riesgo de permanecer a bordo es mayor',
      'En cuanto se ve una nube negra',
      'Cuando falla el motor',
      'Al quedarse sin cobertura de teléfono',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El abandono se ordena cuando permanecer a bordo es más peligroso que subir a la balsa.',
      'Incorrecto. Una nube negra no justifica abandonar el barco.',
      'Incorrecto. Una avería de motor no es, por sí sola, motivo de abandono.',
      'Incorrecto. La cobertura del teléfono no mide la seguridad del barco.',
    ],
    explicacion:
      'Antes de abandonar se activa la EPIRB, se lanza la balsa, se coge el equipo de supervivencia y se procura mantener unido al grupo. El barco suele ser más fácil de localizar que una balsa.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT1',
  },
  {
    id: 'py-seg-10',
    enunciado: '¿Qué es la hipotermia y por qué importa en un rescate?',
    opciones: [
      'La pérdida peligrosa de calor corporal, que puede matar aunque la persona sepa nadar',
      'Una enfermedad que solo aparece en agua dulce',
      'La falta de aire en un compartimento cerrado',
      'El mareo por movimiento del barco',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. La hipotermia reduce la temperatura corporal y puede provocar pérdida de consciencia y parada cardiaca.',
      'Incorrecto. También ocurre en agua salada y en aire frío.',
      'Incorrecto. La falta de aire es una situación distinta.',
      'Incorrecto. El mareo es el mal de mar, no la hipotermia.',
    ],
    explicacion:
      'En el rescate se evita el movimiento brusco, se retira la ropa mojada y se calienta a la persona de forma gradual. No se le da alcohol ni se la expone a calor directo intenso.',
    fuente: 'RD 875/2014, módulo genérico de PY · UT1',
  },
  {
    id: 'py-seg-11',
    enunciado: '¿Qué indica el número MMSI de una estación de barco?',
    opciones: [
      'La identidad única de la estación para las comunicaciones digitales',
      'La matrícula del puerto base',
      'La potencia máxima del motor',
      'El número de pasajeros permitido',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El MMSI identifica la estación de barco en el DSC y en los sistemas de socorro.',
      'Incorrecto. La matrícula es otro dato administrativo.',
      'Incorrecto. La potencia del motor figura en la documentación técnica.',
      'Incorrecto. El número de pasajeros depende de la eslora y del certificado.',
    ],
    explicacion:
      'El MMSI se programa en la radio y en la EPIRB. Debe coincidir con los datos del registro y no se cambia de barco sin actualizarlo.',
    fuente: 'RD 875/2014, anexo IV · UT1',
  },
  {
    id: 'py-seg-12',
    enunciado: '¿Qué se debe hacer con el material pirotécnico caducado?',
    opciones: [
      'Sustituirlo y entregar el caducado en un punto autorizado',
      'Usarlo en la próxima salida para probarlo',
      'Guardarlo en un armario de comida',
      'Tirarlo al mar lejos de la costa',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Las bengalas caducadas no son fiables y deben entregarse en un punto de recogida autorizado.',
      'Incorrecto. Probar bengalas sin necesidad es peligroso y puede confundir a otros barcos.',
      'Incorrecto. El material pirotécnico no se guarda con alimentos ni cerca de fuentes de calor.',
      'Incorrecto. Tirarlo al mar contamina y está prohibido.',
    ],
    explicacion:
      'La caducidad se revisa antes de cada temporada. Una bengala caducada puede fallar justo cuando más se necesita.',
    fuente: 'RD 339/2021, equipo de seguridad · UT1',
  },
]
