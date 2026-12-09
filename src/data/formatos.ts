// Formatos oficiales de examen según el Real Decreto 875/2014, anexo II.
// Cada regla lleva su fuente y su fecha de vigencia. Las comunidades aplican
// este formato estatal; lo que cambia es la convocatoria, la sede y las tasas.

export type BloqueFormato = {
  materia: string
  preguntas: number
  maxErrores?: number
  minimoAciertos?: number
}

export type FormatoExamen = {
  id: string
  titulacionId: string
  nombre: string
  modulo?: string
  preguntas: number
  minutos: number
  aciertosMinimos: number
  maxErrores?: number
  bloques: BloqueFormato[]
  nota?: string
}

export const FUENTE_FORMATOS =
  'Real Decreto 875/2014, anexo II (BOE-A-2014-10344), texto consolidado'
export const VIGENCIA_FORMATOS = 'Vigente a 9 de diciembre de 2026'

export const formatos: FormatoExamen[] = [
  {
    id: 'pnb',
    titulacionId: 'pnb',
    nombre: 'Patrón de Navegación Básica',
    preguntas: 27,
    minutos: 45,
    aciertosMinimos: 17,
    maxErrores: 10,
    bloques: [
      { materia: 'Nomenclatura náutica', preguntas: 4 },
      { materia: 'Amarre y fondeo', preguntas: 2 },
      { materia: 'Seguridad en la mar', preguntas: 4 },
      { materia: 'Legislación', preguntas: 2 },
      { materia: 'Balizamiento', preguntas: 5, maxErrores: 2, minimoAciertos: 3 },
      { materia: 'Reglamento (RIPA)', preguntas: 10, maxErrores: 5, minimoAciertos: 5 },
    ],
  },
  {
    id: 'per',
    titulacionId: 'per',
    nombre: 'Patrón de Embarcaciones de Recreo',
    preguntas: 45,
    minutos: 90,
    aciertosMinimos: 32,
    maxErrores: 13,
    bloques: [
      { materia: 'Nomenclatura náutica', preguntas: 4 },
      { materia: 'Amarre y fondeo', preguntas: 2 },
      { materia: 'Seguridad en la mar', preguntas: 4 },
      { materia: 'Legislación', preguntas: 2 },
      { materia: 'Balizamiento', preguntas: 5, maxErrores: 2, minimoAciertos: 3 },
      { materia: 'Reglamento (RIPA)', preguntas: 10, maxErrores: 5, minimoAciertos: 5 },
      { materia: 'Maniobra', preguntas: 2 },
      { materia: 'Emergencias en la mar', preguntas: 3 },
      { materia: 'Meteorología', preguntas: 4 },
      { materia: 'Teoría de navegación', preguntas: 5 },
      { materia: 'Carta de navegación', preguntas: 4, maxErrores: 2, minimoAciertos: 2 },
    ],
  },
  {
    id: 'per-complementario',
    titulacionId: 'per',
    nombre: 'PER · prueba complementaria para titulados de PNB',
    modulo: 'Prueba específica',
    preguntas: 18,
    minutos: 45,
    aciertosMinimos: 15,
    maxErrores: 3,
    bloques: [
      { materia: 'Maniobra', preguntas: 2 },
      { materia: 'Emergencias en la mar', preguntas: 2 },
      { materia: 'Meteorología', preguntas: 4 },
      { materia: 'Teoría de navegación', preguntas: 6 },
      { materia: 'Carta de navegación', preguntas: 4, maxErrores: 2, minimoAciertos: 2 },
    ],
    nota:
      'No es un título distinto: es la prueba que permite al PNB obtener el PER. La web la llama «PER reducido» para entenderse, pero el nombre oficial es prueba complementaria.',
  },
  {
    id: 'py-generico',
    titulacionId: 'py',
    nombre: 'Patrón de Yate · módulo genérico',
    modulo: 'Genérico',
    preguntas: 20,
    minutos: 45,
    aciertosMinimos: 10,
    bloques: [
      { materia: 'Seguridad en la mar', preguntas: 10, maxErrores: 5, minimoAciertos: 5 },
      { materia: 'Meteorología', preguntas: 10, maxErrores: 5, minimoAciertos: 5 },
    ],
    nota:
      'Se puede aprobar por módulos. El módulo aprobado vale en la misma administración durante las dos convocatorias siguientes.',
  },
  {
    id: 'py-navegacion',
    titulacionId: 'py',
    nombre: 'Patrón de Yate · módulo de navegación',
    modulo: 'Navegación',
    preguntas: 20,
    minutos: 75,
    aciertosMinimos: 12,
    bloques: [
      { materia: 'Teoría de navegación', preguntas: 10, maxErrores: 5, minimoAciertos: 5 },
      { materia: 'Navegación por carta', preguntas: 10, maxErrores: 3, minimoAciertos: 7 },
    ],
    nota:
      'La ruta global exige 28 aciertos de 40 y un máximo de 12 fallos. La ruta por módulos exige 12 de 20 en este módulo.',
  },
  {
    id: 'cy-generico',
    titulacionId: 'cy',
    nombre: 'Capitán de Yate · módulo genérico',
    modulo: 'Genérico',
    preguntas: 20,
    minutos: 60,
    aciertosMinimos: 10,
    bloques: [
      { materia: 'Meteorología', preguntas: 10, maxErrores: 5, minimoAciertos: 5 },
      { materia: 'Inglés', preguntas: 10, maxErrores: 5, minimoAciertos: 5 },
    ],
    nota:
      'Se puede aprobar por módulos. El módulo aprobado vale en la misma administración durante las dos convocatorias siguientes.',
  },
  {
    id: 'cy-navegacion',
    titulacionId: 'cy',
    nombre: 'Capitán de Yate · módulo de navegación',
    modulo: 'Navegación',
    preguntas: 20,
    minutos: 90,
    aciertosMinimos: 11,
    bloques: [
      { materia: 'Teoría de navegación', preguntas: 10, maxErrores: 5, minimoAciertos: 5 },
      { materia: 'Cálculo de navegación', preguntas: 10, maxErrores: 4, minimoAciertos: 6 },
    ],
    nota:
      'La ruta global exige 28 aciertos de 40 y un máximo de 12 fallos. La ruta por módulos exige 11 de 20 en este módulo.',
  },
]

export function formatoDe(id: string) {
  return formatos.find((formato) => formato.id === id)
}

export const rutasGlobales = [
  {
    titulacionId: 'py',
    nombre: 'Patrón de Yate',
    preguntas: 40,
    minutos: 120,
    aciertosMinimos: 28,
    maxErrores: 12,
    nota: 'Teoría de navegación: máximo 5 fallos. Carta: máximo 3 fallos.',
  },
  {
    titulacionId: 'cy',
    nombre: 'Capitán de Yate',
    preguntas: 40,
    minutos: 150,
    aciertosMinimos: 28,
    maxErrores: 12,
    nota: 'Teoría de navegación: máximo 5 fallos. Cálculo: máximo 4 fallos.',
  },
]
