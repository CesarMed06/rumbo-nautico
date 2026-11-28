export type Bloque =
  | { tipo: 'texto'; texto: string }
  | { tipo: 'lista'; items: string[] }
  | { tipo: 'destacado'; titulo: string; texto: string }

export type Seccion = {
  id: string
  titulo: string
  bloques: Bloque[]
}

export type UnidadContenido = {
  id: string
  titulo: string
  introduccion: string
  secciones: Seccion[]
  resumen: string[]
}
