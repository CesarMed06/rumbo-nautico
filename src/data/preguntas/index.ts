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
import {
  ampliacionEmergencias,
  ampliacionMeteorologia,
  ampliacionTeoriaNavegacion,
  ampliacionCartaNavegacion,
} from './ampliacion-avanzado'
import { preguntasPySeguridad } from './py-seguridad'
import { preguntasPyMeteorologia } from './py-meteorologia'
import { preguntasPyTeoriaNavegacion } from './py-teoria-navegacion'
import { preguntasPyCarta } from './py-carta'
import { preguntasCyMeteorologia } from './cy-meteorologia'
import { preguntasCyIngles } from './cy-ingles'
import { preguntasCyTeoriaNavegacion } from './cy-teoria-navegacion'
import { preguntasCyCalculo } from './cy-calculo'
import { preguntasGeneradas } from './generadas'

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
  'py-gen-seguridad': preguntasPySeguridad,
  'py-gen-meteorologia': preguntasPyMeteorologia,
  'py-nav-teoria': preguntasPyTeoriaNavegacion,
  'py-nav-carta': preguntasPyCarta,
  'cy-gen-meteorologia': preguntasCyMeteorologia,
  'cy-gen-ingles': preguntasCyIngles,
  'cy-nav-teoria': preguntasCyTeoriaNavegacion,
  'cy-nav-calculo': preguntasCyCalculo,
}

// El motor añade preguntas originales aprobadas por el auditor. Se cargan
// desde JSON: publicar no exige recompilar el banco escrito a mano.
for (const { unidadId, pregunta } of preguntasGeneradas) {
  if (!porUnidad[unidadId]) porUnidad[unidadId] = []
  porUnidad[unidadId].push(pregunta)
}

export const preguntasPorUnidad: Record<string, Pregunta[]> = porUnidad

export const totalPreguntas = Object.values(preguntasPorUnidad).reduce(
  (suma, lista) => suma + lista.length,
  0
)

export const todasLasPreguntas: Pregunta[] = Object.values(preguntasPorUnidad).flat()
