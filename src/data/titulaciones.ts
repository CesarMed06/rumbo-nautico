import { unidadesPer } from './per'

export type Titulacion = {
  id: string
  nombre: string
  descripcion: string
  examen: string
}

export const titulaciones: Titulacion[] = [
  {
    id: 'licencia',
    nombre: 'Licencia de Navegación',
    descripcion: 'Hasta 6 metros, 2 millas de puerto y solo de día. Se saca con un curso, sin examen oficial.',
    examen: 'Curso de 6 horas · sin examen',
  },
  {
    id: 'pnb',
    nombre: 'Patrón de Navegación Básica',
    descripcion: 'Hasta 8 metros y 5 millas de puerto o abrigo. El primer título con examen oficial.',
    examen: '27 preguntas · 45 minutos · 17 aciertos',
  },
  {
    id: 'per',
    nombre: 'Patrón de Embarcaciones de Recreo',
    descripcion: 'Hasta 15 metros y 12 millas de costa. El título más habitual para salir a navegar.',
    examen: '45 preguntas · 90 minutos · 32 aciertos',
  },
  {
    id: 'py',
    nombre: 'Patrón de Yate',
    descripcion: 'Hasta 24 metros y 150 millas de costa. Navegación de altura con teoría de navegación completa.',
    examen: '40 preguntas · 120 minutos · 28 aciertos',
  },
  {
    id: 'cy',
    nombre: 'Capitán de Yate',
    descripcion:
      'Hasta 24 metros de eslora y navegación sin límite geográfico. El nivel más alto de la náutica de recreo, con atribuciones a motor y a vela según la habilitación.',
    examen: '40 preguntas · 150 minutos · 28 aciertos',
  },
]

export const unidadesPnb = [
  'nomenclatura',
  'amarre-fondeo',
  'seguridad',
  'legislacion',
  'balizamiento',
  'ripa',
]

export function tituloDe(id: string | undefined) {
  return titulaciones.find((titulo) => titulo.id === id)
}

export function unidadesDe(titulacionId: string) {
  if (titulacionId === 'pnb') {
    return unidadesPer.filter((unidad) => unidadesPnb.includes(unidad.id))
  }
  return unidadesPer
}

export function titulacionDisponible(id: string) {
  return id === 'per' || id === 'pnb'
}
