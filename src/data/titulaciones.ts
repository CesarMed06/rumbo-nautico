import { unidadesPer } from './per'
import type { Unidad } from './per'

export type { Unidad }

export type Modulo = {
  id: string
  nombre: string
  descripcion: string
  unidades: Unidad[]
  examenId?: string
}

export type EstadoTitulacion = 'completa' | 'inicial' | 'guia'

export type Titulacion = {
  id: string
  nombre: string
  corto: string
  descripcion: string
  examen: string
  estado: EstadoTitulacion
  modulos: Modulo[]
  nota?: string
}

const unidadesPy: Unidad[] = [
  {
    numero: 1,
    id: 'py-gen-seguridad',
    nombre: 'Seguridad en la mar',
    emoji: '🦺',
    resumen: 'Material, hombre al agua, abandono, incendios y organización de la seguridad.',
    disponible: true,
  },
  {
    numero: 2,
    id: 'py-gen-meteorologia',
    nombre: 'Meteorología',
    emoji: '🌦️',
    resumen: 'Presión, frentes, borrascas, vientos y previsión para navegación de altura.',
    disponible: true,
  },
  {
    numero: 3,
    id: 'py-nav-teoria',
    nombre: 'Teoría de navegación',
    emoji: '📐',
    resumen: 'Coordenadas, rumbos, estima, mareas, corrientes y cinemática.',
    disponible: true,
  },
  {
    numero: 4,
    id: 'py-nav-carta',
    nombre: 'Navegación por carta',
    emoji: '🗺️',
    resumen: 'Situación, derrotas, corrección total, abatimiento y ejercicios de carta.',
    disponible: true,
  },
]

const unidadesCy: Unidad[] = [
  {
    numero: 1,
    id: 'cy-gen-meteorologia',
    nombre: 'Meteorología',
    emoji: '🌪️',
    resumen: 'Meteorología oceánica, ciclones, frentes y predicción a medio plazo.',
    disponible: true,
  },
  {
    numero: 2,
    id: 'cy-gen-ingles',
    nombre: 'Inglés náutico',
    emoji: '🇬🇧',
    resumen: 'Vocabulario, órdenes, mensajes de socorro y correspondencia marítima.',
    disponible: true,
  },
  {
    numero: 3,
    id: 'cy-nav-teoria',
    nombre: 'Teoría de navegación',
    emoji: '📐',
    resumen: 'Navegación astronómica, ortos y ocasos, triángulo de posición y tiempo.',
    disponible: true,
  },
  {
    numero: 4,
    id: 'cy-nav-calculo',
    nombre: 'Cálculo de navegación',
    emoji: '🧮',
    resumen: 'Cálculos de altura, azimut, corrección de sextante y recta de altura.',
    disponible: true,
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

export const titulaciones: Titulacion[] = [
  {
    id: 'licencia',
    nombre: 'Licencia de Navegación',
    corto: 'Licencia',
    descripcion:
      'Hasta 6 metros, 2 millas de puerto y solo de día. Se obtiene con un curso teórico-práctico, sin examen oficial.',
    examen: 'Curso de 6 horas · sin examen oficial',
    estado: 'guia',
    modulos: [],
    nota:
      'No existe un examen teórico oficial de la Licencia de Navegación. La expide una escuela o federación autorizada tras el curso.',
  },
  {
    id: 'pnb',
    nombre: 'Patrón de Navegación Básica',
    corto: 'PNB',
    descripcion: 'Hasta 8 metros y 5 millas de puerto o abrigo. El primer título con examen oficial.',
    examen: '27 preguntas · 45 minutos · 17 aciertos',
    estado: 'completa',
    modulos: [
      {
        id: 'pnb-general',
        nombre: 'Temario del PNB',
        descripcion: 'Las seis unidades comunes con el PER.',
        unidades: unidadesPer.filter((unidad) => unidadesPnb.includes(unidad.id)),
        examenId: 'pnb',
      },
    ],
  },
  {
    id: 'per',
    nombre: 'Patrón de Embarcaciones de Recreo',
    corto: 'PER',
    descripcion: 'Hasta 15 metros y 12 millas de costa. El título más habitual para salir a navegar.',
    examen: '45 preguntas · 90 minutos · 32 aciertos',
    estado: 'completa',
    modulos: [
      {
        id: 'per-general',
        nombre: 'Temario del PER',
        descripcion: 'Las once unidades del programa oficial.',
        unidades: unidadesPer,
        examenId: 'per',
      },
    ],
  },
  {
    id: 'py',
    nombre: 'Patrón de Yate',
    corto: 'PY',
    descripcion: 'Hasta 24 metros y 150 millas de costa. Navegación de altura con dos módulos oficiales.',
    examen: 'Dos módulos · 20 preguntas y 45/75 minutos cada uno',
    estado: 'inicial',
    modulos: [
      {
        id: 'py-generico',
        nombre: 'Módulo genérico',
        descripcion: 'Seguridad en la mar y meteorología.',
        unidades: unidadesPy.filter((unidad) => unidad.id.startsWith('py-gen')),
        examenId: 'py-generico',
      },
      {
        id: 'py-navegacion',
        nombre: 'Módulo de navegación',
        descripcion: 'Teoría de navegación y navegación por carta.',
        unidades: unidadesPy.filter((unidad) => unidad.id.startsWith('py-nav')),
        examenId: 'py-navegacion',
      },
    ],
    nota:
      'Temario oficial cubierto con banco inicial de 12 preguntas por unidad. Los simulacros ya usan el formato oficial de cada módulo.',
  },
  {
    id: 'cy',
    nombre: 'Capitán de Yate',
    corto: 'CY',
    descripcion:
      'Hasta 24 metros de eslora y navegación sin límite geográfico. El nivel más alto de la náutica de recreo.',
    examen: 'Dos módulos · 20 preguntas y 60/90 minutos cada uno',
    estado: 'inicial',
    modulos: [
      {
        id: 'cy-generico',
        nombre: 'Módulo genérico',
        descripcion: 'Meteorología e inglés náutico.',
        unidades: unidadesCy.filter((unidad) => unidad.id.startsWith('cy-gen')),
        examenId: 'cy-generico',
      },
      {
        id: 'cy-navegacion',
        nombre: 'Módulo de navegación',
        descripcion: 'Teoría de navegación y cálculo de navegación.',
        unidades: unidadesCy.filter((unidad) => unidad.id.startsWith('cy-nav')),
        examenId: 'cy-navegacion',
      },
    ],
    nota:
      'Temario oficial cubierto con banco inicial de 12 preguntas por unidad. Los simulacros ya usan el formato oficial de cada módulo.',
  },
]

export function tituloDe(id: string | undefined) {
  return titulaciones.find((titulo) => titulo.id === id)
}

export function modulosDe(titulacionId: string): Modulo[] {
  return tituloDe(titulacionId)?.modulos ?? []
}

export function unidadesDe(titulacionId: string): Unidad[] {
  return modulosDe(titulacionId).flatMap((modulo) => modulo.unidades)
}

export function titulacionDisponible(id: string) {
  return tituloDe(id)?.estado !== 'guia'
}

export function estadoTitulacion(id: string) {
  const titulo = tituloDe(id)
  if (!titulo) return 'No disponible'
  if (titulo.estado === 'completa') return 'Disponible'
  if (titulo.estado === 'inicial') return 'Disponible · banco inicial'
  return 'Guía y curso'
}
