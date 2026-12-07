import type { Pregunta } from './tipos'

export const preguntasLegislacion: Pregunta[] = [
  {
    id: 'l4-1',
    enunciado: '¿Qué atribuciones tiene el título de Patrón de Embarcaciones de Recreo (PER)?',
    opciones: [
      'Hasta 8 metros de eslora y 5 millas de puerto',
      'Hasta 15 metros de eslora y 12 millas de la costa',
      'Hasta 24 metros y sin límite geográfico',
      'Sin límite de eslora ni de distancia',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Esas son las atribuciones del PNB.',
      'Correcto. Son las atribuciones básicas del PER: hasta 15 metros de eslora y 12 millas de la costa. Con las complementarias se amplía a 24 metros a motor.',
      'Incorrecto. Esas son las del Capitán de Yate: 24 metros sin límite geográfico. El Patrón de Yate también llega a 24 metros, pero solo hasta 150 millas.',
      'Incorrecto. Eso no existe en la náutica de recreo: el Capitán de Yate está limitado a 24 metros.',
    ],
    explicacion:
      'Las atribuciones se miden en eslora y en distancia a la costa. El PER es el título más habitual porque cubre casi toda la navegación de recreo.',
    fuente: 'RD 875/2014, UT4',
  },
  {
    id: 'l4-2',
    enunciado: 'El título de Patrón de Navegación Básica (PNB) permite gobernar embarcaciones de:',
    opciones: [
      'Hasta 6 metros y 2 millas de puerto',
      'Hasta 8 metros y navegar hasta 5 millas de puerto o abrigo',
      'Hasta 12 metros y 12 millas de costa',
      'Hasta 15 metros y 12 millas de costa',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. Esas son las de la Licencia de Navegación.',
      'Correcto. El PNB llega a 8 metros de eslora y 5 millas desde un puerto o abrigo.',
      'Incorrecto. No existe ese límite para el PNB.',
      'Incorrecto. Esas son las atribuciones del PER.',
    ],
    explicacion:
      'El PNB es el primer título con examen oficial. Se mide desde puerto o abrigo, no desde la costa.',
    fuente: 'RD 875/2014, UT4',
  },
  {
    id: 'l4-3',
    enunciado: '¿Cuál es la eslora máxima que permite gobernar el título de Capitán de Yate?',
    opciones: [
      '15 metros', '20 metros', '24 metros', 'Sin límite de eslora'],
    correcta: 2,
    explicaciones: [
      'Incorrecto. 15 metros es el límite del PER.',
      'Incorrecto. No es el límite legal.',
      'Correcto. El Capitán de Yate está limitado a 24 metros de eslora, aunque no tiene límite geográfico de navegación.',
      'Incorrecto. Ningún título de recreo elimina el límite de eslora.',
    ],
    explicacion:
      'Es un error muy repetido: el Capitán de Yate no navega «sin límite». Navega sin límite geográfico, pero con un máximo de 24 metros de eslora.',
    fuente: 'RD 875/2014, UT4',
  },
  {
    id: 'l4-4',
    enunciado: '¿Qué documentación debe llevar a bordo una embarcación de recreo?',
    opciones: [
      'Solo el DNI del patrón',
      'El título del patrón, el certificado de navegabilidad y el seguro de responsabilidad civil',
      'La factura de compra del barco',
      'El permiso de conducir del patrón',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El DNI no acredita ni el gobierno ni la navegabilidad del barco.',
      'Correcto. Son los documentos básicos que pueden pedirte en una inspección, junto con la lista de tripulantes cuando corresponda.',
      'Incorrecto. La factura no sustituye a la documentación oficial.',
      'Incorrecto. El carné de coche no sirve para gobernar una embarcación.',
    ],
    explicacion:
      'La documentación debe estar a bordo y en regla. Si cambias de titular o de motor, hay que actualizarla.',
    fuente: 'RD 875/2014, UT4',
  },
  {
    id: 'l4-5',
    enunciado: 'El seguro de responsabilidad civil de una embarcación de recreo:',
    opciones: [
      'Es opcional si el barco es pequeño',
      'Es obligatorio y cubre los daños a terceros',
      'Solo cubre el casco del propio barco',
      'Solo es obligatorio para barcos de alquiler',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. No depende del tamaño: es obligatorio para navegar.',
      'Correcto. El seguro obligatorio cubre la responsabilidad civil frente a terceros.',
      'Incorrecto. Para el casco propio existe el seguro voluntario, que es otra cobertura.',
      'Incorrecto. También es obligatorio para los barcos particulares.',
    ],
    explicacion:
      'Sin seguro en vigor no se puede navegar. La póliza debe estar a bordo o poder acreditarse.',
    fuente: 'RD 875/2014, UT4',
  },
  {
    id: 'l4-6',
    enunciado:
      'Según el Anexo V del Convenio MARPOL, ¿qué residuo está prohibido verter al mar en cualquier circunstancia?',
    opciones: [
      'Aceite de cocina usado',
      'Restos de pescado triturados',
      'Agua de lastre limpia',
      'Restos de comida triturados lejos de la costa',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. El aceite de cocina y las grasas no se vierten al mar: van a un contenedor o al punto de recogida del puerto.',
      'Incorrecto. Los restos de pescado triturados están permitidos fuera de las zonas especiales.',
      'Incorrecto. El agua de lastre tiene su propio régimen, no es basura del Anexo V.',
      'Incorrecto. Los restos de comida triturados se permiten lejos de la costa y fuera de zonas especiales.',
    ],
    explicacion:
      'MARPOL Anexo V regula la basura. Lo más seguro a bordo es guardarlo todo y descargarlo en tierra.',
    fuente: 'Examen oficial PER, Andalucía 2026 · UT4',
  },
  {
    id: 'l4-7',
    enunciado: 'Una embarcación española de recreo debe llevar:',
    opciones: [
      'La bandera del club náutico al que pertenece',
      'El pabellón español',
      'La bandera del puerto de matrícula',
      'Ninguna bandera, si navega cerca de la costa',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. La bandera del club es un distintivo social, no el pabellón del barco.',
      'Correcto. El pabellón español identifica la nacionalidad de la embarcación.',
      'Incorrecto. No existe una bandera del puerto de matrícula.',
      'Incorrecto. La bandera se larga también cerca de la costa.',
    ],
    explicacion:
      'El pabellón se larga en popa o en el palo de bandera, y se iza al salir y se arría al atracar.',
    fuente: 'RD 875/2014, UT4',
  },
  {
    id: 'l4-8',
    enunciado: '¿Quién es responsable de la seguridad de la embarcación y de las personas a bordo?',
    opciones: [
      'El armador, siempre',
      'El patrón',
      'El pasajero de más edad',
      'El puerto deportivo',
    ],
    correcta: 1,
    explicaciones: [
      'Incorrecto. El armador responde de la titularidad, pero la seguridad a bordo la asume el patrón.',
      'Correcto. El patrón manda y responde de la seguridad, del cumplimiento de las normas y de la tripulación.',
      'Incorrecto. La edad no da mando a bordo.',
      'Incorrecto. El puerto no gobierna la embarcación.',
    ],
    explicacion:
      'El patrón puede ser el propietario o no. Lo que importa es que a bordo hay un responsable único: el que gobierna.',
    fuente: 'RD 875/2014, UT4',
  },
  {
    id: 'l4-9',
    enunciado: '¿Qué permite la Licencia de Navegación?',
    opciones: [
      'Gobernar embarcaciones de hasta 6 metros, a 2 millas de puerto y solo de día',
      'Gobernar embarcaciones de hasta 8 metros y 5 millas',
      'Cualquier embarcación de hasta 12 metros',
      'Navegar de noche sin límite de distancia',
    ],
    correcta: 0,
    explicaciones: [
      'Correcto. Es la habilitación más básica: 6 metros, 2 millas desde puerto y navegación diurna.',
      'Incorrecto. Eso es el PNB.',
      'Incorrecto. Para 12 metros ya hace falta más título.',
      'Incorrecto. La licencia no permite navegar de noche.',
    ],
    explicacion:
      'La Licencia de Navegación se obtiene con un curso, sin examen oficial. Para ir más lejos hay que sacar el PNB.',
    fuente: 'RD 875/2014, UT4',
  },
]
