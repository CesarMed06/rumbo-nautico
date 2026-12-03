export type Bloque =
  | { tipo: 'texto'; texto: string }
  | { tipo: 'lista'; items: string[] }
  | { tipo: 'destacado'; titulo: string; texto: string }
  | { tipo: 'tabla'; titulo?: string; cabecera: string[]; filas: string[][] }

export type Seccion = {
  id: string
  titulo: string
  bloques: Bloque[]
}

export type Recurso = {
  tipo: 'video' | 'oficial'
  titulo: string
  descripcion: string
  url: string
}

export type UnidadContenido = {
  id: string
  titulo: string
  introduccion: string
  secciones: Seccion[]
  recursos?: Recurso[]
  resumen: string[]
}
