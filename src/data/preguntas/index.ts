import type { Pregunta } from './tipos'
import { preguntasNomenclatura } from './nomenclatura'

export const preguntasPorUnidad: Record<string, Pregunta[]> = {
  nomenclatura: preguntasNomenclatura,
}
