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
    nombre: 'Simulacro PER reducido · formato oficial',
    minutos: 45,
    aciertosMinimos: 15,
    bloques: [
      { unidadId: 'maniobra', nombre: 'Maniobra', preguntas: 2 },
      { unidadId: 'emergencias', nombre: 'Emergencias en la mar', preguntas: 2 },
      { unidadId: 'meteorologia', nombre: 'Meteorología', preguntas: 4 },
      { unidadId: 'teoria-navegacion', nombre: 'Teoría de navegación', preguntas: 6 },
      { unidadId: 'carta-navegacion', nombre: 'Carta de navegación', preguntas: 4, maxErrores: 2 },
    ],
  },
]

export function examenDe(id: string) {
  return examenes.find((examen) => examen.titulacionId === id)
}
