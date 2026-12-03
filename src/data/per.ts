export type Unidad = {
  numero: number
  id: string
  nombre: string
  emoji: string
  resumen: string
  disponible?: boolean
}

export const unidadesPer: Unidad[] = [
  {
    numero: 1,
    id: 'nomenclatura',
    nombre: 'Nomenclatura náutica',
    emoji: '⚓',
    resumen: 'Partes del barco, rumbos, demoras y el vocabulario de a bordo.',
    disponible: true,
  },
  {
    numero: 2,
    id: 'amarre-fondeo',
    nombre: 'Amarre y fondeo',
    emoji: '🪢',
    resumen: 'Cabos, nudos, amarres a puerto y maniobras de fondeo.',
    disponible: true,
  },
  {
    numero: 3,
    id: 'seguridad',
    nombre: 'Seguridad en la mar',
    emoji: '🦺',
    resumen: 'Material de seguridad, extintores, bengalas y radiobalizas.',
    disponible: true,
  },
  {
    numero: 4,
    id: 'legislacion',
    nombre: 'Legislación',
    emoji: '📜',
    resumen: 'Títulos, documentación del barco, seguros y obligaciones del patrón.',
    disponible: true,
  },
  {
    numero: 5,
    id: 'balizamiento',
    nombre: 'Balizamiento',
    emoji: '🚩',
    resumen: 'Marcas laterales, cardinales, de peligro y de aguas seguras.',
    disponible: true,
  },
  {
    numero: 6,
    id: 'ripa',
    nombre: 'Reglamento (RIPA)',
    emoji: '🧭',
    resumen: 'Reglas de rumbo y gobierno, preferencias, luces y señales.',
    disponible: true,
  },
  {
    numero: 7,
    id: 'maniobra',
    nombre: 'Maniobra',
    emoji: '🕹️',
    resumen: 'Atraque, desatraque, maniobras en puerto y con mal tiempo.',
    disponible: true,
  },
  {
    numero: 8,
    id: 'emergencias',
    nombre: 'Emergencias',
    emoji: '🆘',
    resumen: 'Hombre al agua, abordajes, vía de agua e incendios a bordo.',
    disponible: true,
  },
  {
    numero: 9,
    id: 'meteorologia',
    nombre: 'Meteorología',
    emoji: '🌦️',
    resumen: 'Vientos, nubes, borrascas y cómo leer la previsión del tiempo.',
    disponible: true,
  },
  {
    numero: 10,
    id: 'teoria-navegacion',
    nombre: 'Teoría de navegación',
    emoji: '📐',
    resumen: 'Coordenadas, rumbos, distancias, mareas y corrientes.',
    disponible: true,
  },
  {
    numero: 11,
    id: 'carta-navegacion',
    nombre: 'Carta de navegación',
    emoji: '🗺️',
    resumen: 'Situarse en la carta, trazar derrotas y corregir el rumbo.',
    disponible: true,
  },
]
