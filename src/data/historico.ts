const JUNTA = 'https://www.juntadeandalucia.es'
const PAGINAS = `${JUNTA}/organismos/culturapatrimoniohistoricoydeporte/areas/deporte/formacion-investigacion-innovacion/titulaciones-nauticas/paginas`

export type TipoDocumentoOficial =
  | 'oficial'
  | 'provisional'
  | 'rectificado'
  | 'simulacro-nautema'

export type ClaseDocumento =
  | 'cuestionario'
  | 'plantilla'
  | 'correccion'
  | 'anulacion'
  | 'convocatoria'
  | 'normativa'
  | 'informativo'

export type DocumentoOficial = {
  etiqueta: string
  url: string
  tipo?: ClaseDocumento
  verificado?: boolean
  fechaComprobacion?: string
}

export type ExamenHistorico = {
  id: string
  comunidad: string
  administracion?: string
  anio: number
  convocatoria: string
  titulacion: string
  modelo: string
  modulo?: string
  documentos: DocumentoOficial[]
  pagina: string
  nota?: string
  estadoPlantilla?: 'definitiva' | 'rectificada' | 'provisional'
  sede?: string
  fecha?: string
  turno?: string
  fechaComprobacion?: string
  verificado?: boolean
  tipo?: TipoDocumentoOficial
  fuenteId?: string
}

type ExamenFuente = {
  titulacion: string
  modelo: string
  cuestionario: string
  plantilla?: string
  nota?: string
  estadoPlantilla?: 'definitiva' | 'rectificada' | 'provisional'
  sede?: string
  fecha?: string
  turno?: string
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
      estadoPlantilla: examen.estadoPlantilla,
      sede: examen.sede,
      fecha: examen.fecha,
      turno: examen.turno,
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

const examenesAndalucia: ExamenHistorico[] = [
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
          ? {
              ...examen,
              plantilla: 'SOL_PY_modulo_navegacion_REVISADO.pdf',
              estadoPlantilla: 'rectificada' as const,
            }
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

const GALICIA =
  'https://mar.xunta.gal/sites/default/files/informacion_alumnado'
const CANARIAS =
  'https://www.gobiernodecanarias.org/cmsgob2/export/sites/pesca/galerias/doc/tit_nautica/Convocatorias'
const CEUTA = 'https://icdceuta.es/wp-content/uploads/2026/11'

const PAGINA_GALICIA =
  'https://mar.xunta.gal/es/formacion/informacion-del-alumnado/titulaciones-de-recreo'
const PAGINA_CANARIAS = 'https://www.gobiernodecanarias.org/pesca/temas/titulaciones-nauticas/'
const PAGINA_CEUTA = 'https://icdceuta.es/titulaciones-nauticas/titulaciones-nauticas-convocatorias'

const examenesOtrasComunidades: ExamenHistorico[] = [
  {
    id: 'galicia-2026-11-pnb',
    comunidad: 'Galicia',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'PNB',
    modelo: 'Convocatoria de noviembre',
    documentos: [
      { etiqueta: 'Cuestionario', url: `${GALICIA}/2026-11/EXAMEN-PNB-23_11_26.pdf` },
      { etiqueta: 'Plantilla oficial', url: `${GALICIA}/2026-11/PLANTILLA-PNB-23_11_26.pdf` },
    ],
    pagina: PAGINA_GALICIA,
    fecha: '23 de noviembre de 2026',
    estadoPlantilla: 'definitiva',
  },
  {
    id: 'galicia-2026-11-per',
    comunidad: 'Galicia',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'PER',
    modelo: 'Convocatoria de noviembre',
    documentos: [
      { etiqueta: 'Cuestionario', url: `${GALICIA}/2026-11/EXAMEN-PER-24_11_26.pdf` },
      { etiqueta: 'Plantilla oficial', url: `${GALICIA}/2026-11/PLANTILLA-PER-24_11_26.pdf` },
    ],
    pagina: PAGINA_GALICIA,
    fecha: '24 de noviembre de 2026',
    estadoPlantilla: 'definitiva',
  },
  {
    id: 'galicia-2026-11-py-generico',
    comunidad: 'Galicia',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'PY',
    modelo: 'Módulo genérico',
    documentos: [
      {
        etiqueta: 'Cuestionario',
        url: `${GALICIA}/2026-11/EXAMEN-P.-YATE-MODULO-GENERICO-25_11_26.pdf`,
      },
      { etiqueta: 'Plantilla oficial', url: `${GALICIA}/2026-11/PLANTILLA-P.-YATE-25_11_26.pdf` },
    ],
    pagina: PAGINA_GALICIA,
    fecha: '25 de noviembre de 2026',
    estadoPlantilla: 'definitiva',
  },
  {
    id: 'galicia-2026-11-py-navegacion',
    comunidad: 'Galicia',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'PY',
    modelo: 'Módulo de navegación',
    documentos: [
      {
        etiqueta: 'Cuestionario',
        url: `${GALICIA}/2026-11/EXAMEN-P.-YATE-MODULO-NAVEGACION-25_11_26.pdf`,
      },
      { etiqueta: 'Plantilla oficial', url: `${GALICIA}/2026-11/PLANTILLA-P.-YATE-25_11_26.pdf` },
    ],
    pagina: PAGINA_GALICIA,
    fecha: '25 de noviembre de 2026',
    estadoPlantilla: 'definitiva',
    nota: 'La plantilla publicada es común a los dos módulos de Patrón de Yate.',
  },
  {
    id: 'galicia-2026-11-cy-generico',
    comunidad: 'Galicia',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'CY',
    modelo: 'Módulo genérico',
    documentos: [
      {
        etiqueta: 'Cuestionario',
        url: `${GALICIA}/2026-11/Examen-teorico-CY-Modulo-Generico.pdf`,
      },
    ],
    pagina: PAGINA_GALICIA,
    fecha: 'Noviembre de 2026',
    nota: 'La administración publica el cuestionario; no se ha localizado la plantilla de este módulo.',
  },
  {
    id: 'galicia-2026-11-cy-navegacion',
    comunidad: 'Galicia',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'CY',
    modelo: 'Módulo de navegación',
    documentos: [
      {
        etiqueta: 'Cuestionario',
        url: `${GALICIA}/2026-11/Examen-teorico-CY-Modulo-Navegacion.pdf`,
      },
    ],
    pagina: PAGINA_GALICIA,
    fecha: 'Noviembre de 2026',
    nota: 'La administración publica el cuestionario; no se ha localizado la plantilla de este módulo.',
  },
  {
    id: 'canarias-2026-11-gc-pnb',
    comunidad: 'Canarias',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'PNB',
    modelo: 'Gran Canaria',
    documentos: [
      {
        etiqueta: 'Plantilla oficial',
        url: `${CANARIAS}/20261114_GC-PNB_Plantilla_Correctora.pdf`,
      },
    ],
    pagina: PAGINA_CANARIAS,
    fecha: '14 de noviembre de 2026',
    nota: 'La administración publica la plantilla correctora; el cuestionario no está enlazado en esta ficha.',
  },
  {
    id: 'canarias-2026-11-tf-per',
    comunidad: 'Canarias',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'PER',
    modelo: 'Tenerife',
    documentos: [
      {
        etiqueta: 'Plantilla oficial',
        url: `${CANARIAS}/20261114_TF-PER_Plantilla_Correctora.pdf`,
      },
    ],
    pagina: PAGINA_CANARIAS,
    fecha: '14 de noviembre de 2026',
    nota: 'La administración publica la plantilla correctora; el cuestionario no está enlazado en esta ficha.',
  },
  {
    id: 'canarias-2026-10-lz-py-generico',
    comunidad: 'Canarias',
    anio: 2026,
    convocatoria: 'Octubre 2026',
    titulacion: 'PY',
    modelo: 'Lanzarote · módulo genérico',
    documentos: [
      {
        etiqueta: 'Plantilla oficial',
        url: `${CANARIAS}/20261017_LZ-PY-Plantilla_Correctora_Modulo_Generico.pdf`,
      },
    ],
    pagina: PAGINA_CANARIAS,
    fecha: '17 de octubre de 2026',
    nota: 'La administración publica la plantilla correctora; el cuestionario no está enlazado en esta ficha.',
  },
  {
    id: 'canarias-2026-10-lz-cy-navegacion',
    comunidad: 'Canarias',
    anio: 2026,
    convocatoria: 'Octubre 2026',
    titulacion: 'CY',
    modelo: 'Lanzarote · módulo de navegación',
    documentos: [
      {
        etiqueta: 'Plantilla oficial',
        url: `${CANARIAS}/20261017_LZ-CY-Plantilla_Correctora_Modulo_Navegacion.pdf`,
      },
    ],
    pagina: PAGINA_CANARIAS,
    fecha: '17 de octubre de 2026',
    nota: 'La administración publica la plantilla correctora; el cuestionario no está enlazado en esta ficha.',
  },
  {
    id: 'canarias-2026-06-gc-per',
    comunidad: 'Canarias',
    anio: 2026,
    convocatoria: 'Junio 2026',
    titulacion: 'PER',
    modelo: 'Gran Canaria',
    documentos: [
      {
        etiqueta: 'Plantilla oficial',
        url: `${CANARIAS}/20260606_GC-PER_Plantilla_Correctora.pdf`,
      },
    ],
    pagina: PAGINA_CANARIAS,
    fecha: '6 de junio de 2026',
    nota: 'La administración publica la plantilla correctora; el cuestionario no está enlazado en esta ficha.',
  },
  {
    id: 'ceuta-2026-11-per-a',
    comunidad: 'Ceuta',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'PER',
    modelo: 'Modelo A',
    documentos: [
      {
        etiqueta: 'Plantilla oficial',
        url: `${CEUTA}/SOL_PER_MODELO_A_21_NOVIEMBRE_2026_CEUTA.pdf`,
      },
    ],
    pagina: PAGINA_CEUTA,
    fecha: '21 de noviembre de 2026',
    nota: 'Ceuta publica las plantillas; no se han localizado los cuestionarios.',
  },
  {
    id: 'ceuta-2026-11-per-b',
    comunidad: 'Ceuta',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'PER',
    modelo: 'Modelo B',
    documentos: [
      {
        etiqueta: 'Plantilla oficial',
        url: `${CEUTA}/SOL_PER_MODELO_B_21_NOVIEMBRE_2026_CEUTA.pdf`,
      },
    ],
    pagina: PAGINA_CEUTA,
    fecha: '21 de noviembre de 2026',
    nota: 'Ceuta publica las plantillas; no se han localizado los cuestionarios.',
  },
  {
    id: 'ceuta-2026-11-pnb',
    comunidad: 'Ceuta',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'PNB',
    modelo: 'Convocatoria de noviembre',
    documentos: [
      {
        etiqueta: 'Plantilla oficial',
        url: `${CEUTA}/SOLUCIONES_PNB_21_NOVIEMBRE_2026_CEUTA.pdf`,
      },
    ],
    pagina: PAGINA_CEUTA,
    fecha: '21 de noviembre de 2026',
    nota: 'Ceuta publica las plantillas; no se han localizado los cuestionarios.',
  },
]

const examenesDGMM: ExamenHistorico[] = [
  {
    id: 'dgmm-2026-04',
    comunidad: 'Estado (DGMM)',
    administracion: 'Dirección General de la Marina Mercante',
    anio: 2026,
    convocatoria: 'Abril 2026',
    titulacion: 'PNB, PER, PY y CY',
    modelo: 'Convocatoria estatal (todas las titulaciones)',
    documentos: [
      { etiqueta: 'Cuestionario', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/enunciados_examenes_abril_2026.pdf', tipo: 'cuestionario', verificado: true },
      { etiqueta: 'Plantilla oficial', url: 'https://www.transportes.gob.es/recursos_mfom/comodin/recursos/plantillas_respuestas_abril_2026.pdf', tipo: 'plantilla', verificado: true },
      { etiqueta: 'Modificación de plantilla (PER/PNB)', url: 'https://www.transportes.gob.es/recursos_mfom/comodin/recursos/modificacion_plantilla_respuestas_examenes_per_-_pnb_02_y_04_abril_2026_vi.pdf', tipo: 'correccion', verificado: true },
    ],
    pagina: 'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo',
    fecha: 'Abril de 2026',
    estadoPlantilla: 'rectificada',
    nota: 'La plantilla de PER/PNB se modificó tras la convocatoria; comprueba la versión revisada.',
    fechaComprobacion: '9 de diciembre de 2026',
    verificado: true,
    tipo: 'oficial',
    fuenteId: 'dgmm',
  },
  {
    id: 'dgmm-2026-06',
    comunidad: 'Estado (DGMM)',
    administracion: 'Dirección General de la Marina Mercante',
    anio: 2026,
    convocatoria: 'Junio 2026',
    titulacion: 'PNB, PER, PY y CY',
    modelo: 'Convocatoria estatal (todas las titulaciones)',
    documentos: [
      { etiqueta: 'Cuestionario', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/enunciados_examenes_recreo_junio_2026.pdf', tipo: 'cuestionario', verificado: true },
      { etiqueta: 'Plantilla oficial', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/plantillas_respuestas_examenes_junio_2026.pdf', tipo: 'plantilla', verificado: true },
    ],
    pagina: 'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo',
    fecha: 'Junio de 2026',
    estadoPlantilla: 'definitiva',
    fechaComprobacion: '9 de diciembre de 2026',
    verificado: true,
    tipo: 'oficial',
    fuenteId: 'dgmm',
  },
  {
    id: 'dgmm-2026-11',
    comunidad: 'Estado (DGMM)',
    administracion: 'Dirección General de la Marina Mercante',
    anio: 2026,
    convocatoria: 'Noviembre 2026',
    titulacion: 'PNB, PER, PY y CY',
    modelo: 'Convocatoria estatal (todas las titulaciones)',
    documentos: [
      { etiqueta: 'Cuestionario', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/enunciados-examenes-recreo_noviembre-2026.pdf', tipo: 'cuestionario', verificado: true },
      { etiqueta: 'Plantilla oficial', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/plantillas-respuestas-examenes_noviembre-2026.pdf', tipo: 'plantilla', verificado: true },
    ],
    pagina: 'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo',
    fecha: 'Noviembre de 2026',
    estadoPlantilla: 'definitiva',
    fechaComprobacion: '9 de diciembre de 2026',
    verificado: true,
    tipo: 'oficial',
    fuenteId: 'dgmm',
  },
  {
    id: 'dgmm-2025-04',
    comunidad: 'Estado (DGMM)',
    administracion: 'Dirección General de la Marina Mercante',
    anio: 2025,
    convocatoria: 'Abril 2025',
    titulacion: 'PNB, PER, PY y CY',
    modelo: 'Convocatoria estatal (todas las titulaciones)',
    documentos: [
      { etiqueta: 'Cuestionario', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/enunciados_examenes_recreo_abril_2025.pdf', tipo: 'cuestionario', verificado: true },
      { etiqueta: 'Plantilla oficial (rev. 1)', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/plantillas-examenes_abril-2025_(rev-1).pdf', tipo: 'plantilla', verificado: true },
      { etiqueta: 'Modificación de plantilla (PER/PNB)', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/modificacion-plantilla-respuestas-examenes-per---pnb-02-y-04_abril-2025_vi.pdf', tipo: 'correccion', verificado: true },
    ],
    pagina: 'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo',
    fecha: 'Abril de 2025',
    estadoPlantilla: 'rectificada',
    nota: 'La plantilla de PER/PNB se modificó tras la convocatoria; comprueba la versión revisada.',
    fechaComprobacion: '9 de diciembre de 2026',
    verificado: true,
    tipo: 'oficial',
    fuenteId: 'dgmm',
  },
  {
    id: 'dgmm-2025-06',
    comunidad: 'Estado (DGMM)',
    administracion: 'Dirección General de la Marina Mercante',
    anio: 2025,
    convocatoria: 'Junio 2025',
    titulacion: 'PNB, PER, PY y CY',
    modelo: 'Convocatoria estatal (todas las titulaciones)',
    documentos: [
      { etiqueta: 'Cuestionario', url: 'https://www.transportes.gob.es/recursos_mfom/comodin/recursos/enunciados_examenes_junio_2025.pdf', tipo: 'cuestionario', verificado: true },
      { etiqueta: 'Plantilla oficial', url: 'https://www.transportes.gob.es/recursos_mfom/comodin/recursos/plantilla_respuestas_examenes_junio_2025.pdf', tipo: 'plantilla', verificado: true },
    ],
    pagina: 'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo',
    fecha: 'Junio de 2025',
    estadoPlantilla: 'definitiva',
    fechaComprobacion: '9 de diciembre de 2026',
    verificado: true,
    tipo: 'oficial',
    fuenteId: 'dgmm',
  },
  {
    id: 'dgmm-2025-11',
    comunidad: 'Estado (DGMM)',
    administracion: 'Dirección General de la Marina Mercante',
    anio: 2025,
    convocatoria: 'Noviembre 2025',
    titulacion: 'PNB, PER, PY y CY',
    modelo: 'Convocatoria estatal (todas las titulaciones)',
    documentos: [
      { etiqueta: 'Cuestionario', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/enunciados_examenes_noviembre_2025.pdf', tipo: 'cuestionario', verificado: true },
      { etiqueta: 'Plantilla oficial', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/plantilla_respuestas_noviembre_2025.pdf', tipo: 'plantilla', verificado: true },
    ],
    pagina: 'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo',
    fecha: 'Noviembre de 2025',
    estadoPlantilla: 'definitiva',
    fechaComprobacion: '9 de diciembre de 2026',
    verificado: true,
    tipo: 'oficial',
    fuenteId: 'dgmm',
  },
  {
    id: 'dgmm-2024-04',
    comunidad: 'Estado (DGMM)',
    administracion: 'Dirección General de la Marina Mercante',
    anio: 2024,
    convocatoria: 'Abril 2024',
    titulacion: 'PNB, PER, PY y CY',
    modelo: 'Convocatoria estatal (todas las titulaciones)',
    documentos: [
      { etiqueta: 'Cuestionario', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/enunciados_examenes_titulos_recreo_abril_2024.pdf', tipo: 'cuestionario', verificado: true },
      { etiqueta: 'Plantilla oficial', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes-teoricos/plantillas_respuestas_examenes_titulos_recreo_abril_2024.pdf', tipo: 'plantilla', verificado: true },
    ],
    pagina: 'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo',
    fecha: 'Abril de 2024',
    estadoPlantilla: 'definitiva',
    fechaComprobacion: '9 de diciembre de 2026',
    verificado: true,
    tipo: 'oficial',
    fuenteId: 'dgmm',
  },
  {
    id: 'dgmm-2024-06',
    comunidad: 'Estado (DGMM)',
    administracion: 'Dirección General de la Marina Mercante',
    anio: 2024,
    convocatoria: 'Junio 2024',
    titulacion: 'PNB, PER, PY y CY',
    modelo: 'Convocatoria estatal (todas las titulaciones)',
    documentos: [
      { etiqueta: 'Cuestionario', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes_y_formacion/enunciados_examenes_titulos_recreo_junio_2024.pdf', tipo: 'cuestionario', verificado: true },
      { etiqueta: 'Plantilla oficial', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes_y_formacion/plantillas_respuestas_examenes_titulos_recreo_junio_2024.pdf', tipo: 'plantilla', verificado: true },
    ],
    pagina: 'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo',
    fecha: 'Junio de 2024',
    estadoPlantilla: 'definitiva',
    fechaComprobacion: '9 de diciembre de 2026',
    verificado: true,
    tipo: 'oficial',
    fuenteId: 'dgmm',
  },
  {
    id: 'dgmm-2024-11',
    comunidad: 'Estado (DGMM)',
    administracion: 'Dirección General de la Marina Mercante',
    anio: 2024,
    convocatoria: 'Noviembre 2024',
    titulacion: 'PNB, PER, PY y CY',
    modelo: 'Convocatoria estatal (todas las titulaciones)',
    documentos: [
      { etiqueta: 'Cuestionario', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes_y_formacion/enunciados_examenes_recreo_noviembre_2024.pdf', tipo: 'cuestionario', verificado: true },
      { etiqueta: 'Plantilla oficial', url: 'https://cdn.transportes.gob.es/portal-web-transportes/maritimo/examenes_y_formacion/plantillas_examenes_noviembre_2024.pdf', tipo: 'plantilla', verificado: true },
    ],
    pagina: 'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo',
    fecha: 'Noviembre de 2024',
    estadoPlantilla: 'definitiva',
    fechaComprobacion: '9 de diciembre de 2026',
    verificado: true,
    tipo: 'oficial',
    fuenteId: 'dgmm',
  },
]

export const examenesHistoricos: ExamenHistorico[] = [
  ...examenesAndalucia,
  ...examenesOtrasComunidades,
  ...examenesDGMM,
]

export const ULTIMA_COMPROBACION = '9 de diciembre de 2026'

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

export type FiltrosHistorico = {
  comunidad?: string
  anio?: string
  titulacion?: string
  convocatoria?: string
  modelo?: string
  estadoPlantilla?: string
  texto?: string
}

const TODAS = 'Todas'

export function filtrarExamenes(
  examenes: ExamenHistorico[],
  filtros: FiltrosHistorico
): ExamenHistorico[] {
  const texto = (filtros.texto ?? '').trim().toLowerCase()
  return examenes.filter((examen) => {
    if (filtros.comunidad && filtros.comunidad !== TODAS && examen.comunidad !== filtros.comunidad) {
      return false
    }
    if (filtros.anio && filtros.anio !== TODAS && String(examen.anio) !== filtros.anio) {
      return false
    }
    if (filtros.titulacion && filtros.titulacion !== TODAS && examen.titulacion !== filtros.titulacion) {
      return false
    }
    if (filtros.convocatoria && filtros.convocatoria !== TODAS && examen.convocatoria !== filtros.convocatoria) {
      return false
    }
    if (filtros.modelo && filtros.modelo !== TODAS && examen.modelo !== filtros.modelo) {
      return false
    }
    if (
      filtros.estadoPlantilla &&
      filtros.estadoPlantilla !== TODAS &&
      (examen.estadoPlantilla ?? '') !== filtros.estadoPlantilla
    ) {
      return false
    }
    if (texto) {
      const campos = [
        examen.comunidad,
        examen.administracion ?? '',
        examen.titulacion,
        examen.modelo,
        examen.convocatoria,
        examen.nota ?? '',
        examen.sede ?? '',
        examen.fecha ?? '',
        ...examen.documentos.map((d) => d.etiqueta),
      ]
        .join(' ')
        .toLowerCase()
      if (!campos.includes(texto)) return false
    }
    return true
  })
}

export function buscarExamenes(examenes: ExamenHistorico[], texto: string): ExamenHistorico[] {
  return filtrarExamenes(examenes, { texto })
}

export function comunidadesConArchivo(examenes: ExamenHistorico[]): string[] {
  return Array.from(new Set(examenes.map((examen) => examen.comunidad))).sort()
}

export function titulacionesDelArchivo(examenes: ExamenHistorico[]): string[] {
  return Array.from(new Set(examenes.map((examen) => examen.titulacion))).sort()
}

export function aniosDelArchivo(examenes: ExamenHistorico[]): string[] {
  return Array.from(new Set(examenes.map((examen) => String(examen.anio)))).sort()
}

export function convocatoriasDelArchivo(examenes: ExamenHistorico[]): string[] {
  return Array.from(new Set(examenes.map((examen) => examen.convocatoria))).sort()
}

export function modelosDelArchivo(examenes: ExamenHistorico[]): string[] {
  return Array.from(new Set(examenes.map((examen) => examen.modelo))).sort()
}

export function estadosPlantillaDelArchivo(examenes: ExamenHistorico[]): string[] {
  return Array.from(
    new Set(examenes.map((examen) => examen.estadoPlantilla).filter(Boolean) as string[])
  ).sort()
}

export function detectarDuplicados(examenes: ExamenHistorico[]): string[] {
  const vistosIds = new Set<string>()
  const vistosCuestionarios = new Set<string>()
  const duplicados: string[] = []
  for (const examen of examenes) {
    if (vistosIds.has(examen.id)) duplicados.push(`id:${examen.id}`)
    vistosIds.add(examen.id)
    for (const documento of examen.documentos) {
      // Una plantilla puede ser compartida por varios módulos de la misma
      // convocatoria (caso real en Galicia); no se considera duplicado.
      // Solo los cuestionarios deben ser únicos.
      if (documento.etiqueta === 'Cuestionario') {
        if (vistosCuestionarios.has(documento.url)) {
          duplicados.push(`cuestionario:${documento.url}`)
        }
        vistosCuestionarios.add(documento.url)
      }
    }
  }
  return duplicados
}
