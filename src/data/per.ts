export type Unidad = {
  numero: number
  id: string
  nombre: string
  resumen: string
  disponible?: boolean
}

export const unidadesPer: Unidad[] = [
  {
    numero: 1,
    id: 'nomenclatura',
    nombre: 'Nomenclatura náutica',
    resumen: 'Partes del barco, rumbos, demoras y el vocabulario de a bordo.',
    disponible: true,
  },
  {
    numero: 2,
    id: 'amarre-fondeo',
    nombre: 'Amarre y fondeo',
    resumen: 'Cabos, nudos, amarres a puerto y maniobras de fondeo.',
  },
  {
    numero: 3,
    id: 'seguridad',
    nombre: 'Seguridad en la mar',
    resumen: 'Material de seguridad, extintores, bengalas y radiobalizas.',
  },
  {
    numero: 4,
    id: 'legislacion',
    nombre: 'Legislación',
    resumen: 'Títulos, documentación del barco, seguros y obligaciones del patrón.',
  },
  {
    numero: 5,
    id: 'balizamiento',
    nombre: 'Balizamiento',
    resumen: 'Marcas laterales, cardinales, de peligro y de aguas seguras.',
  },
  {
    numero: 6,
    id: 'ripa',
    nombre: 'Reglamento (RIPA)',
    resumen: 'Reglas de rumbo y gobierno, preferencias, luces y señales.',
  },
  {
    numero: 7,
    id: 'maniobra',
    nombre: 'Maniobra',
    resumen: 'Atraque, desatraque, maniobras en puerto y con mal tiempo.',
  },
  {
    numero: 8,
    id: 'emergencias',
    nombre: 'Emergencias',
    resumen: 'Hombre al agua, abordajes, vía de agua e incendios a bordo.',
  },
  {
    numero: 9,
    id: 'meteorologia',
    nombre: 'Meteorología',
    resumen: 'Vientos, nubes, borrascas y cómo leer la previsión del tiempo.',
  },
  {
    numero: 10,
    id: 'teoria-navegacion',
    nombre: 'Teoría de navegación',
    resumen: 'Coordenadas, rumbos, distancias, mareas y corrientes.',
  },
  {
    numero: 11,
    id: 'carta-navegacion',
    nombre: 'Carta de navegación',
    resumen: 'Situarse en la carta, trazar derrotas y corregir el rumbo.',
  },
]
