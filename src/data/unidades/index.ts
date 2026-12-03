import type { UnidadContenido } from './tipos'
import { unidadNomenclatura } from './nomenclatura'
import { unidadAmarreFondeo } from './amarre-fondeo'

export const contenidosPorUnidad: Record<string, UnidadContenido> = {
  nomenclatura: unidadNomenclatura,
  'amarre-fondeo': unidadAmarreFondeo,
}
