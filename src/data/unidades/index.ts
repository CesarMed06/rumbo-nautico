import type { UnidadContenido } from './tipos'

// Cada unidad se carga solo cuando se abre: la portada y el resto de rutas no
// descargan las once unidades completas.
export const cargadoresUnidad: Record<string, () => Promise<UnidadContenido>> = {
  nomenclatura: () => import('./nomenclatura').then((modulo) => modulo.unidadNomenclatura),
  'amarre-fondeo': () => import('./amarre-fondeo').then((modulo) => modulo.unidadAmarreFondeo),
  seguridad: () => import('./seguridad').then((modulo) => modulo.unidadSeguridad),
  legislacion: () => import('./legislacion').then((modulo) => modulo.unidadLegislacion),
  balizamiento: () => import('./balizamiento').then((modulo) => modulo.unidadBalizamiento),
  ripa: () => import('./ripa').then((modulo) => modulo.unidadRipa),
  maniobra: () => import('./maniobra').then((modulo) => modulo.unidadManiobra),
  emergencias: () => import('./emergencias').then((modulo) => modulo.unidadEmergencias),
  meteorologia: () => import('./meteorologia').then((modulo) => modulo.unidadMeteorologia),
  'teoria-navegacion': () =>
    import('./teoria-navegacion').then((modulo) => modulo.unidadTeoriaNavegacion),
  'carta-navegacion': () =>
    import('./carta-navegacion').then((modulo) => modulo.unidadCartaNavegacion),
}
