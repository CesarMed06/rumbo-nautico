export type BloqueExamen = {
  unidadId: string
  nombre: string
  preguntas: number
  maxErrores?: number
}

export type ExamenOficial = {
  id: string
  titulacionId: string
  nombre: string
  minutos: number
  aciertosMinimos: number
  bloques: BloqueExamen[]
  nota?: string
}

export const examenes: ExamenOficial[] = [
  {
    id: 'per',
    titulacionId: 'per',
    nombre: 'Simulacro PER · formato oficial',
    minutos: 90,
    aciertosMinimos: 32,
    bloques: [
      { unidadId: 'nomenclatura', nombre: 'Nomenclatura náutica', preguntas: 4 },
      { unidadId: 'amarre-fondeo', nombre: 'Amarre y fondeo', preguntas: 2 },
      { unidadId: 'seguridad', nombre: 'Seguridad en la mar', preguntas: 4 },
      { unidadId: 'legislacion', nombre: 'Legislación', preguntas: 2 },
      { unidadId: 'balizamiento', nombre: 'Balizamiento', preguntas: 5, maxErrores: 2 },
      { unidadId: 'ripa', nombre: 'Reglamento (RIPA)', preguntas: 10, maxErrores: 5 },
      { unidadId: 'maniobra', nombre: 'Maniobra', preguntas: 2 },
      { unidadId: 'emergencias', nombre: 'Emergencias en la mar', preguntas: 3 },
      { unidadId: 'meteorologia', nombre: 'Meteorología', preguntas: 4 },
      { unidadId: 'teoria-navegacion', nombre: 'Teoría de navegación', preguntas: 5 },
      { unidadId: 'carta-navegacion', nombre: 'Carta de navegación', preguntas: 4, maxErrores: 2 },
    ],
  },
  {
    id: 'pnb',
    titulacionId: 'pnb',
    nombre: 'Simulacro PNB · formato oficial',
    minutos: 45,
    aciertosMinimos: 17,
    bloques: [
      { unidadId: 'nomenclatura', nombre: 'Nomenclatura náutica', preguntas: 4 },
      { unidadId: 'amarre-fondeo', nombre: 'Amarre y fondeo', preguntas: 2 },
      { unidadId: 'seguridad', nombre: 'Seguridad en la mar', preguntas: 4 },
      { unidadId: 'legislacion', nombre: 'Legislación', preguntas: 2 },
      { unidadId: 'balizamiento', nombre: 'Balizamiento', preguntas: 5, maxErrores: 2 },
      { unidadId: 'ripa', nombre: 'Reglamento (RIPA)', preguntas: 10, maxErrores: 5 },
    ],
  },
  {
    id: 'per-reducido',
    titulacionId: 'per-reducido',
    nombre: 'PER · prueba complementaria para PNB',
    minutos: 45,
    aciertosMinimos: 15,
    nota:
      'La web la llama «PER reducido», pero su nombre oficial es prueba complementaria para titulados de PNB. No es un título distinto.',
    bloques: [
      { unidadId: 'maniobra', nombre: 'Maniobra', preguntas: 2 },
      { unidadId: 'emergencias', nombre: 'Emergencias en la mar', preguntas: 2 },
      { unidadId: 'meteorologia', nombre: 'Meteorología', preguntas: 4 },
      { unidadId: 'teoria-navegacion', nombre: 'Teoría de navegación', preguntas: 6 },
      { unidadId: 'carta-navegacion', nombre: 'Carta de navegación', preguntas: 4, maxErrores: 2 },
    ],
  },
  {
    id: 'py-generico',
    titulacionId: 'py',
    nombre: 'Simulacro PY · módulo genérico',
    minutos: 45,
    aciertosMinimos: 10,
    nota: 'Módulo oficial: 20 preguntas, 45 minutos y 10 aciertos mínimos.',
    bloques: [
      { unidadId: 'py-gen-seguridad', nombre: 'Seguridad en la mar', preguntas: 10, maxErrores: 5 },
      { unidadId: 'py-gen-meteorologia', nombre: 'Meteorología', preguntas: 10, maxErrores: 5 },
    ],
  },
  {
    id: 'py-navegacion',
    titulacionId: 'py',
    nombre: 'Simulacro PY · módulo de navegación',
    minutos: 75,
    aciertosMinimos: 12,
    nota: 'Módulo oficial: 20 preguntas, 75 minutos y 12 aciertos mínimos.',
    bloques: [
      { unidadId: 'py-nav-teoria', nombre: 'Teoría de navegación', preguntas: 10, maxErrores: 5 },
      { unidadId: 'py-nav-carta', nombre: 'Navegación por carta', preguntas: 10, maxErrores: 3 },
    ],
  },
  {
    id: 'cy-generico',
    titulacionId: 'cy',
    nombre: 'Simulacro CY · módulo genérico',
    minutos: 60,
    aciertosMinimos: 10,
    nota: 'Módulo oficial: 20 preguntas, 60 minutos y 10 aciertos mínimos.',
    bloques: [
      { unidadId: 'cy-gen-meteorologia', nombre: 'Meteorología', preguntas: 10, maxErrores: 5 },
      { unidadId: 'cy-gen-ingles', nombre: 'Inglés náutico', preguntas: 10, maxErrores: 5 },
    ],
  },
  {
    id: 'cy-navegacion',
    titulacionId: 'cy',
    nombre: 'Simulacro CY · módulo de navegación',
    minutos: 90,
    aciertosMinimos: 11,
    nota: 'Módulo oficial: 20 preguntas, 90 minutos y 11 aciertos mínimos.',
    bloques: [
      { unidadId: 'cy-nav-teoria', nombre: 'Teoría de navegación', preguntas: 10, maxErrores: 5 },
      { unidadId: 'cy-nav-calculo', nombre: 'Cálculo de navegación', preguntas: 10, maxErrores: 4 },
    ],
  },
]

export function examenDe(id: string) {
  return examenes.find((examen) => examen.id === id) ?? examenes.find((examen) => examen.titulacionId === id)
}

export function examenesDe(titulacionId: string) {
  return examenes.filter((examen) => examen.titulacionId === titulacionId)
}
