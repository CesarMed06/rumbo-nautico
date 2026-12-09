import type { UnidadContenido } from './tipos'

// Cada unidad se carga solo cuando se abre: la portada y el resto de rutas no
// descargan el temario completo.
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
  'py-gen-seguridad': () => import('./py-seguridad').then((modulo) => modulo.unidadPySeguridad),
  'py-gen-meteorologia': () =>
    import('./py-meteorologia').then((modulo) => modulo.unidadPyMeteorologia),
  'py-nav-teoria': () =>
    import('./py-teoria-navegacion').then((modulo) => modulo.unidadPyTeoriaNavegacion),
  'py-nav-carta': () => import('./py-carta').then((modulo) => modulo.unidadPyCarta),
  'cy-gen-meteorologia': () =>
    import('./cy-meteorologia').then((modulo) => modulo.unidadCyMeteorologia),
  'cy-gen-ingles': () => import('./cy-ingles').then((modulo) => modulo.unidadCyIngles),
  'cy-nav-teoria': () =>
    import('./cy-teoria-navegacion').then((modulo) => modulo.unidadCyTeoriaNavegacion),
  'cy-nav-calculo': () => import('./cy-calculo').then((modulo) => modulo.unidadCyCalculo),
}
