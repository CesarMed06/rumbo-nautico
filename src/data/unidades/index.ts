import type { UnidadContenido } from './tipos'
import { unidadNomenclatura } from './nomenclatura'
import { unidadAmarreFondeo } from './amarre-fondeo'
import { unidadSeguridad } from './seguridad'
import { unidadLegislacion } from './legislacion'
import { unidadBalizamiento } from './balizamiento'
import { unidadRipa } from './ripa'
import { unidadManiobra } from './maniobra'
import { unidadEmergencias } from './emergencias'
import { unidadMeteorologia } from './meteorologia'
import { unidadTeoriaNavegacion } from './teoria-navegacion'
import { unidadCartaNavegacion } from './carta-navegacion'

export const contenidosPorUnidad: Record<string, UnidadContenido> = {
  nomenclatura: unidadNomenclatura,
  'amarre-fondeo': unidadAmarreFondeo,
  seguridad: unidadSeguridad,
  legislacion: unidadLegislacion,
  balizamiento: unidadBalizamiento,
  ripa: unidadRipa,
  maniobra: unidadManiobra,
  emergencias: unidadEmergencias,
  meteorologia: unidadMeteorologia,
  'teoria-navegacion': unidadTeoriaNavegacion,
  'carta-navegacion': unidadCartaNavegacion,
}
