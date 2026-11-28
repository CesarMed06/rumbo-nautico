import type { UnidadContenido } from './tipos'
import { unidadNomenclatura } from './nomenclatura'

export const contenidosPorUnidad: Record<string, UnidadContenido> = {
  nomenclatura: unidadNomenclatura,
}
