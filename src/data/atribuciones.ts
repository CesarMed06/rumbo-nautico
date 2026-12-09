// Atribuciones, ampliaciones y formación adicional.
// Fuente principal: Real Decreto 875/2014 (BOE-A-2014-10344), arts. 8, 9, 18, 19,
// 34–36 y anexos III–VI; PPER: Real Decreto 269/2022, art. 93.

export type FichaAtribuciones = {
  id: string
  nombre: string
  basicas: string[]
  complementarias: string[]
  practicas: string
  radio: string
  fuente: string
}

export const fichasAtribuciones: FichaAtribuciones[] = [
  {
    id: 'licencia',
    nombre: 'Licencia de Navegación',
    basicas: [
      'Gobierno de embarcaciones de recreo de hasta 6 metros de eslora.',
      'Navegación diurna hasta 2 millas de un puerto, marina o abrigo.',
      'Gobierno de motos náuticas dentro de sus límites.',
    ],
    complementarias: ['No tiene habilitación de vela ni ampliación de navegación.'],
    practicas: 'Formación teórica de 2 horas y prácticas de 4 horas. No hay examen oficial.',
    radio: 'Nociones básicas de VHF dentro del curso. No sustituye al curso de radiooperador.',
    fuente: 'RD 875/2014, arts. 8 y 12; anexo III',
  },
  {
    id: 'pnb',
    nombre: 'Patrón de Navegación Básica (PNB)',
    basicas: [
      'Gobierno de embarcaciones de motor de hasta 8 metros de eslora.',
      'Navegación hasta 5 millas de un puerto, marina o abrigo.',
      'Motos de agua dentro de sus límites específicos.',
    ],
    complementarias: [
      'Vela: hasta 8 metros y 5 millas, con la habilitación de vela.',
    ],
    practicas: 'Prácticas básicas de seguridad y navegación: 8 horas.',
    radio: 'Curso de radiocomunicaciones del PNB: 4 horas, 2 de ellas prácticas. No sirve para el PER.',
    fuente: 'RD 875/2014, arts. 8 y 9; anexos III y IV',
  },
  {
    id: 'per',
    nombre: 'Patrón de Embarcaciones de Recreo (PER)',
    basicas: [
      'Gobierno de embarcaciones de motor de hasta 15 metros.',
      'Navegación entre la costa y 12 millas.',
      'Navegación interinsular en Baleares y Canarias.',
      'Motos de agua dentro de sus límites específicos.',
    ],
    complementarias: [
      'Vela: hasta 15 metros y 12 millas, con la habilitación de vela.',
      'Navegación de 24 metros: motor hasta 24 metros y 12 millas, con las prácticas del anexo VI.',
      'Con vela y prácticas de navegación: vela hasta 24 metros y 12 millas.',
      'Península–Baleares, incluidas las islas intermedias, con las prácticas de navegación.',
    ],
    practicas:
      'Prácticas básicas: 16 horas. Prácticas de navegación para 24 metros: 24 horas, con 4 horas nocturnas como mínimo.',
    radio: 'Radiooperador de corto alcance: 12 horas, 8 prácticas. Obligatorio para el PER.',
    fuente: 'RD 875/2014, arts. 8 y 9; anexos III, V y VI',
  },
  {
    id: 'py',
    nombre: 'Patrón de Yate (PY)',
    basicas: [
      'Gobierno de embarcaciones de motor de hasta 24 metros.',
      'Navegación hasta 150 millas de la costa.',
      'Motos de agua dentro de sus límites específicos.',
    ],
    complementarias: [
      'Vela: hasta 24 metros y 150 millas, con la habilitación de vela.',
      'Habilitaciones anejas: transporte de suministros, remolque, pruebas de mar, socorrismo y, para PY y CY, excursiones y pesca con hasta 6 pasajeros.',
    ],
    practicas:
      'Prácticas básicas: 48 horas, 36 de travesía, con una guardia diurna completa y una nocturna.',
    radio: 'Radiooperador de corto alcance: 12 horas, 8 prácticas. El de largo alcance es opcional.',
    fuente: 'RD 875/2014, arts. 8, 9, 34–36; anexos III y IV',
  },
  {
    id: 'cy',
    nombre: 'Capitán de Yate (CY)',
    basicas: [
      'Gobierno de embarcaciones de motor de hasta 24 metros.',
      'Navegación sin límite geográfico.',
      'Motos de agua dentro de sus límites específicos.',
    ],
    complementarias: [
      'Vela: hasta 24 metros y sin límite geográfico, con la habilitación de vela.',
      'Habilitaciones anejas en las mismas condiciones que el PY.',
    ],
    practicas:
      'Prácticas básicas: 48 horas, 36 de travesía, con una guardia diurna completa y una nocturna.',
    radio: 'Radiooperador de corto alcance: 12 horas, 8 prácticas. El de largo alcance es opcional.',
    fuente: 'RD 875/2014, arts. 8, 9, 34–36; anexos III y IV',
  },
]

export const habilitacionVela = {
  titulo: 'Habilitación de vela',
  resumen:
    'No es un título aparte: es una habilitación que se añade al PNB, PER, PY o CY y amplía sus atribuciones a la vela.',
  horas: [
    { supuesto: 'PNB con prácticas básicas de vela', horas: '24 horas en total (8 básicas + 16 de vela)' },
    { supuesto: 'PER con prácticas básicas de vela', horas: '32 horas en total (16 básicas + 16 de vela)' },
    { supuesto: 'PY o CY con prácticas básicas de vela', horas: '72 horas en total (48 básicas + 24 de vela)' },
    { supuesto: 'Vela sola, si ya tienes las prácticas básicas', horas: '16 horas mínimas, en régimen de singladura' },
  ],
  notas: [
    'Las prácticas de vela se hacen una sola vez y valen para cualquier título de recreo (art. 19.2).',
    'Las prácticas básicas no son intercambiables entre títulos: cada título tiene las suyas.',
    'La habilitación no cambia la eslora ni el límite geográfico del título: solo permite gobernar la embarcación a vela dentro de esos límites.',
  ],
  fuente: 'RD 875/2014, art. 19 y anexo V',
}

export const ampliacionNavegacion = {
  titulo: 'Ampliación de navegación del PER',
  resumen:
    'El PER básico llega a 15 metros y 12 millas. Con las prácticas de navegación del anexo VI se amplía a 24 metros y se permite la travesía Península–Baleares.',
  condiciones: [
    'Embarcaciones de motor de hasta 24 metros.',
    'Navegación hasta 12 millas de la costa.',
    'Navegación interinsular en Baleares y Canarias.',
    'Travesía Península–Baleares, incluidas las islas intermedias.',
    'Si además tienes la habilitación de vela, la ampliación también se aplica a vela.',
  ],
  practicas: '24 horas mínimas, con al menos 4 horas de navegación nocturna, en una sola sesión y en travesía.',
  aviso:
    'No es un «PER de 24 metros» sin más: la ampliación tiene condiciones geográficas y de prácticas. No autoriza a navegar sin límite.',
  fuente: 'RD 875/2014, art. 9 y anexo VI',
}

export const cursosRadio = [
  {
    nombre: 'Radiocomunicaciones del PNB',
    horas: '4 horas (2 prácticas)',
    obligatorio: 'Sí para el PNB, salvo que se tenga el curso de corto alcance.',
    alcance: 'No sirve para el PER, PY ni CY.',
  },
  {
    nombre: 'Radiooperador de corto alcance',
    horas: '12 horas (8 prácticas)',
    obligatorio: 'Sí para el PER, PY y CY.',
    alcance: 'Válido para todos los títulos de recreo.',
  },
  {
    nombre: 'Radiooperador de largo alcance',
    horas: '16 horas (8 prácticas)',
    obligatorio: 'No. Es una alternativa voluntaria para el PER, PY y CY.',
    alcance: 'Válido para todos los títulos de recreo. Desde corto alcance se puede pasar con 4 horas prácticas.',
  },
]

export const habilitacionesAnejas = {
  titulo: 'Habilitaciones anejas',
  resumen:
    'Permiten usar el título de recreo para actividades concretas, siempre con la formación básica de seguridad y sin convertirlo en una autorización profesional general.',
  actividades: [
    'Transporte de suministros a otras embarcaciones de recreo, hasta 5 millas del puerto de salida.',
    'Atraque, fondeo, remolque o traslado de embarcaciones dentro de puertos y playas, y traslado a otro puerto a no más de 5 millas de la costa.',
    'Pruebas de mar de embarcaciones y motos de agua.',
    'Socorrismo en playas con embarcaciones de recreo o motos de agua.',
    'Solo PY y CY: excursiones turísticas y pesca de recreo con hasta 6 pasajeros.',
  ],
  requisitos: [
    'Tener las atribuciones complementarias del título.',
    'Curso de formación básica en seguridad del STCW, sección A-VI/1, en un centro aprobado por la Dirección General de la Marina Mercante.',
    'La habilitación dura mientras estén vigentes el título y el certificado de seguridad básica.',
  ],
  aviso:
    'No es una licencia profesional general. Para trabajar como patrón profesional existe el PPER, con requisitos distintos.',
  fuente: 'RD 875/2014, arts. 34–36',
}

export const pper = {
  titulo: 'Patrón Profesional de Embarcaciones de Recreo (PPER)',
  resumen:
    'Es una titulación profesional, distinta del Patrón de Yate recreativo. Permite gobernar embarcaciones de recreo de bandera española con pasajeros.',
  requisitos: [
    'Tener 20 años.',
    'Título de Capitán de Yate.',
    '50 días y 2.500 millas de navegación, con al menos cinco travesías de más de 60 millas y 48 horas.',
    'Tarjeta profesional de Operador General o Restringido del SMSSM.',
    'Certificado de formación básica en seguridad.',
    'Certificado de formación inicial específica y certificado médico de aptitud.',
    'Superar la prueba de conocimientos que fija la Dirección General de la Marina Mercante.',
  ],
  atribuciones: [
    'Categoría 1: hasta 24 metros, 12 pasajeros más tripulación, hasta 60 millas de la costa.',
    'Categoría 2: además, 24 meses de servicio como PPER; navegación de cabotaje hasta 150 millas.',
    'También habilita para instruir las prácticas básicas de seguridad y navegación del PNB y del PER.',
  ],
  aviso:
    'El PPER no se obtiene con un curso de fin de semana ni con el título recreativo. Exige experiencia de embarque y certificados profesionales.',
  fuente: 'RD 269/2022, art. 93',
}

export const otrosCursos = [
  { nombre: 'Primeros auxilios', tipo: 'Recomendable', valor: 'Útil a bordo y en las prácticas. No amplía atribuciones.' },
  { nombre: 'Seguridad y supervivencia en la mar', tipo: 'Obligatorio para habilitaciones anejas', valor: 'Formación básica STCW A-VI/1.' },
  { nombre: 'Meteorología aplicada', tipo: 'Voluntario', valor: 'Mejora la planificación, sobre todo en PY y CY.' },
  { nombre: 'Navegación electrónica', tipo: 'Voluntario', valor: 'Complementa la carta y el GPS, sin sustituir la estima.' },
  { nombre: 'Cartografía y planificación de travesías', tipo: 'Voluntario', valor: 'Práctico para la navegación de altura.' },
  { nombre: 'Mecánica y mantenimiento de motores', tipo: 'Voluntario', valor: 'Reduce averías y mejora la autonomía.' },
  { nombre: 'Navegación a vela', tipo: 'Voluntario', valor: 'No sustituye la habilitación oficial de vela.' },
  { nombre: 'Navegación de altura', tipo: 'Voluntario', valor: 'Prepara la navegación oceánica, pero no cambia el título.' },
  { nombre: 'Anclaje y fondeo', tipo: 'Voluntario', valor: 'Seguridad y cuidado del fondo marino.' },
  { nombre: 'Radiocomunicaciones y SMSSM', tipo: 'Obligatorio según el título', valor: 'Corto alcance para PER, PY y CY; largo alcance opcional.' },
]

export const avisoAtribuciones =
  'Esta guía resume la normativa estatal. Las comunidades pueden añadir requisitos de convocatoria, tasas y plazos. Prevalece siempre el texto oficial del BOE y la resolución de tu comunidad.'
