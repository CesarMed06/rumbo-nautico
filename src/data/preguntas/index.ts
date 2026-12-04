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
import {
  ampliacionNomenclatura,
  ampliacionAmarre,
  ampliacionSeguridad,
  ampliacionLegislacion,
} from './ampliacion-basico'
import { ampliacionBalizamiento, ampliacionRipa, ampliacionManiobra } from './ampliacion-mar'
import { aplicarCorrecciones } from './correcciones'
import {
  ampliacionEmergencias,
  ampliacionMeteorologia,
  ampliacionTeoriaNavegacion,
  ampliacionCartaNavegacion,
} from './ampliacion-avanzado'

const porUnidad: Record<string, Pregunta[]> = {
  nomenclatura: [...preguntasNomenclatura, ...ampliacionNomenclatura],
  'amarre-fondeo': [...preguntasAmarreFondeo, ...ampliacionAmarre],
  seguridad: [...preguntasSeguridad, ...ampliacionSeguridad],
  legislacion: [...preguntasLegislacion, ...ampliacionLegislacion],
  balizamiento: [...preguntasBalizamiento, ...ampliacionBalizamiento],
  ripa: [...preguntasRipa, ...ampliacionRipa],
  maniobra: [...preguntasManiobra, ...ampliacionManiobra],
  emergencias: [...preguntasEmergencias, ...ampliacionEmergencias],
  meteorologia: [...preguntasMeteorologia, ...ampliacionMeteorologia],
  'teoria-navegacion': [...preguntasTeoriaNavegacion, ...ampliacionTeoriaNavegacion],
  'carta-navegacion': [...preguntasCartaNavegacion, ...ampliacionCartaNavegacion],
}

export const preguntasPorUnidad: Record<string, Pregunta[]> = Object.fromEntries(
  Object.entries(porUnidad).map(([id, lista]) => [id, aplicarCorrecciones(lista)])
)

export const totalPreguntas = Object.values(preguntasPorUnidad).reduce(
  (suma, lista) => suma + lista.length,
  0
)

export const todasLasPreguntas: Pregunta[] = Object.values(preguntasPorUnidad).flat()
