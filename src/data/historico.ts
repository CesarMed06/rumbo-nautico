const JUNTA = 'https://www.juntadeandalucia.es'
const PAGINAS = `${JUNTA}/organismos/culturapatrimoniohistoricoydeporte/areas/deporte/formacion-investigacion-innovacion/titulaciones-nauticas/paginas`

export type DocumentoOficial = {
  etiqueta: string
  url: string
}

export type ExamenHistorico = {
  id: string
  comunidad: string
  anio: number
  convocatoria: string
  titulacion: string
  modelo: string
  documentos: DocumentoOficial[]
  pagina: string
  nota?: string
}

type ExamenFuente = {
  titulacion: string
  modelo: string
  cuestionario: string
  plantilla?: string
  nota?: string
}

function crearConvocatoria(datos: {
  anio: number
  numero: string
  carpeta: string
  pagina: string
  examenes: ExamenFuente[]
}): ExamenHistorico[] {
  return datos.examenes.map((examen, indice) => {
    const base = `${JUNTA}/sites/default/files/inline-files/${datos.carpeta}`
    const documentos: DocumentoOficial[] = [
      { etiqueta: 'Cuestionario', url: `${base}/${examen.cuestionario}` },
    ]
    if (examen.plantilla) {
      documentos.push({ etiqueta: 'Plantilla oficial', url: `${base}/${examen.plantilla}` })
    }
    return {
      id: `${datos.anio}-${datos.numero}-${examen.titulacion}-${examen.modelo}-${indice}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-'),
      comunidad: 'Andalucía',
      anio: datos.anio,
      convocatoria: `${datos.numero} convocatoria`,
      titulacion: examen.titulacion,
      modelo: examen.modelo,
      documentos,
      pagina: datos.pagina,
      nota: examen.nota,
    }
  })
}

const examenes2026: ExamenFuente[] = [
  { titulacion: 'PNB', modelo: 'Modelo A', cuestionario: 'PNB_modelo_A.pdf', plantilla: 'SOL_PNB_modelo_A.pdf' },
  { titulacion: 'PNB', modelo: 'Modelo B', cuestionario: 'PNB_modelo_B.pdf', plantilla: 'SOL_PNB_modelo_B.pdf' },
  { titulacion: 'PER', modelo: 'Modelo A', cuestionario: 'PER_modelo_A.pdf', plantilla: 'SOL_PER_modelo_A.pdf' },
  { titulacion: 'PER', modelo: 'Modelo B', cuestionario: 'PER_modelo_B.pdf', plantilla: 'SOL_PER_modelo_B.pdf' },
  { titulacion: 'PER reducido', modelo: 'Único', cuestionario: 'PER_Reducido.pdf', plantilla: 'SOL_PER_Reducido.pdf' },
  { titulacion: 'PY', modelo: 'Módulo genérico', cuestionario: 'PY_modulo_generico.pdf', plantilla: 'SOL_PY_modulo_generico.pdf' },
  { titulacion: 'PY', modelo: 'Módulo de navegación', cuestionario: 'PY_modulo_navegacion.pdf', plantilla: 'SOL_PY_modulo_navegacion.pdf' },
  { titulacion: 'CY', modelo: 'Módulo genérico', cuestionario: 'CY_modulo_generico.pdf', plantilla: 'SOL_CY_modulo_generico.pdf' },
  { titulacion: 'CY', modelo: 'Módulo de navegación', cuestionario: 'CY_modulo_navegacion.pdf', plantilla: 'SOL_CY_modulo_navegacion.pdf' },
]

function prefijar(lista: ExamenFuente[], prefijo: string): ExamenFuente[] {
  return lista.map((examen) => ({
    ...examen,
    cuestionario: `${prefijo}-C_${examen.cuestionario}`,
    plantilla: examen.plantilla ? `${prefijo}-${examen.plantilla}` : undefined,
  }))
}

export const examenesHistoricos: ExamenHistorico[] = [
  ...crearConvocatoria({
    anio: 2026,
    numero: '3.ª',
    carpeta: '2026/11',
    pagina: `${PAGINAS}/pruebas-nauticas-cuestionarios-soluciones-3-2026.html`,
    examenes: [
      ...prefijar(
        examenes2026.filter((examen) => examen.titulacion !== 'PY'),
        '2026_3'
      ),
      {
        titulacion: 'PY',
        modelo: 'Módulo genérico',
        cuestionario: '2026_3-C_PY_modulo_generico_0.pdf',
        plantilla: '2026_3-SOL_PY_modulo_generico.pdf',
      },
      {
        titulacion: 'PY',
        modelo: 'Módulo de navegación',
        cuestionario: '2026_3-C_PY_modulo_navegacion_0.pdf',
        plantilla: '2026_3-SOL_PY_modulo_navegacion.pdf',
      },
    ],
  }),
  ...crearConvocatoria({
    anio: 2026,
    numero: '2.ª',
    carpeta: '2026/06',
    pagina: `${PAGINAS}/pruebas-nauticas-cuestionarios-soluciones-2-2026.html`,
    examenes: prefijar(
      examenes2026.map((examen) =>
        examen.titulacion === 'PY' && examen.modelo === 'Módulo de navegación'
          ? { ...examen, plantilla: 'SOL_PY_modulo_navegacion_REVISADO.pdf' }
          : examen
      ),
      '2026_2'
    ),
  }),
  ...crearConvocatoria({
    anio: 2026,
    numero: '1.ª',
    carpeta: '2026/03',
    pagina: `${PAGINAS}/pruebas-nauticas-cuestionarios-soluciones-1-2026.html`,
    examenes: prefijar(examenes2026, '2026_1'),
  }),
]

export const ULTIMA_COMPROBACION = '5 de diciembre de 2026'

export const incidenciasOficiales = [
  {
    anio: 2026,
    convocatoria: '2.ª convocatoria',
    texto:
      'El tribunal anuló la pregunta 17 del módulo de navegación de Patrón de Yate. La plantilla revisada ya está publicada.',
    url: `${JUNTA}/sites/default/files/inline-files/2026/06/2026_2_Tribunal_IAD_Anulacion_Pregunta_PY_MN_17.pdf`,
  },
  {
    anio: 2025,
    convocatoria: '3.ª convocatoria',
    texto:
      'El tribunal anuló la pregunta 20 del módulo de navegación de Patrón de Yate. En la misma convocatoria se publicaron rectificaciones de las plantillas de PNB y PER. Comprueba siempre la plantilla revisada antes de corregir.',
    url: `${PAGINAS}/pruebas-nauticas-cuestionarios-soluciones-3-2025.html`,
  },
]

export const convocatoriasOficiales = [
  { anio: 2026, convocatoria: '1.ª', url: `${PAGINAS}/pruebas-nauticas-cuestionarios-soluciones-1-2026.html` },
  { anio: 2026, convocatoria: '2.ª', url: `${PAGINAS}/pruebas-nauticas-cuestionarios-soluciones-2-2026.html` },
  { anio: 2026, convocatoria: '3.ª', url: `${PAGINAS}/pruebas-nauticas-cuestionarios-soluciones-3-2026.html` },
  { anio: 2025, convocatoria: '1.ª', url: `${PAGINAS}/pruebas-nauticas-cuestionarios-soluciones-1-2025.html` },
  { anio: 2025, convocatoria: '2.ª', url: `${PAGINAS}/pruebas-nauticas-cuestionarios-soluciones-2-2025.html` },
  { anio: 2025, convocatoria: '3.ª', url: `${PAGINAS}/pruebas-nauticas-cuestionarios-soluciones-3-2025.html` },
]

export const indiceOficial = `${PAGINAS}/cuestionarios-examenes.html`

export const titulacionesHistoricas = Array.from(
  new Set(examenesHistoricos.map((examen) => examen.titulacion))
)
