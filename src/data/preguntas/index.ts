import type { Pregunta } from './tipos'
import { preguntasNomenclatura } from './nomenclatura'
import { preguntasAmarreFondeo } from './amarre-fondeo'
import { preguntasSeguridad } from './seguridad'
import { preguntasLegislacion } from './legislacion'
import { preguntasBalizamiento } from './balizamiento'
import { preguntasRipa } from './ripa'
import { preguntasManiobra } from './maniobra'
import { preguntasEmergencias } from './emergencias'
import { preguntasMeteorologia } from './meteorologia'
import { preguntasTeoriaNavegacion } from './teoria-navegacion'
import { preguntasCartaNavegacion } from './carta-navegacion'

export const preguntasPorUnidad: Record<string, Pregunta[]> = {
  nomenclatura: preguntasNomenclatura,
  'amarre-fondeo': preguntasAmarreFondeo,
  seguridad: preguntasSeguridad,
  legislacion: preguntasLegislacion,
  balizamiento: preguntasBalizamiento,
  ripa: preguntasRipa,
  maniobra: preguntasManiobra,
  emergencias: preguntasEmergencias,
  meteorologia: preguntasMeteorologia,
  'teoria-navegacion': preguntasTeoriaNavegacion,
  'carta-navegacion': preguntasCartaNavegacion,
}
