// Archivo nacional de titulaciones náuticas de recreo.
// Solo se incluyen direcciones oficiales comprobadas. Cuando una administración
// no publica un archivo histórico, se dice expresamente y se enlaza su portal.

export type EstadoArchivo = 'publicado' | 'parcial' | 'sin-archivo' | 'estatal'

export type Territorio = {
  id: string
  nombre: string
  administracion: string
  portal: string
  archivo?: string
  estado: EstadoArchivo
  cobertura: string
  nota: string
  convocatorias?: string
  tasas?: string
  escuelas?: string
  escuelasNota: string
}

const DGMM =
  'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/titulaciones-nauticasde-recreo'
const DGMM_ARCHIVO =
  'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/examenes/examenes-para-la-obtencion-de-titulaciones-de-recreo'
const DGMM_ESCUELAS =
  'https://www.transportes.gob.es/marina-mercante/titulaciones/titulaciones-de-recreo/preguntas-frecuentes'

export const ULTIMA_COMPROBACION_TERRITORIOS = '9 de diciembre de 2026'

export const territorios: Territorio[] = [
  {
    id: 'andalucia',
    nombre: 'Andalucía',
    administracion: 'Instituto Andaluz del Deporte · Junta de Andalucía',
    portal:
      'https://www.juntadeandalucia.es/organismos/culturaydeporte/areas/deporte/formacion-investigacion-innovacion/titulaciones-nauticas.html',
    archivo:
      'https://www.juntadeandalucia.es/organismos/culturaydeporte/areas/deporte/formacion-investigacion-innovacion/titulaciones-nauticas/paginas/cuestionarios-examenes.html',
    estado: 'publicado',
    cobertura: '2015–2026 · PNB, PER, PER complementario, PY y CY',
    nota:
      'Archivo histórico completo por convocatoria, con cuestionarios y plantillas. Es la fuente que ya usa el archivo detallado de NAUTEMA.',
    convocatorias:
      'https://www.juntadeandalucia.es/organismos/culturaydeporte/areas/deporte/formacion-investigacion-innovacion/titulaciones-nauticas/paginas/convocatorias-inscripcion.html',
    escuelas:
      'https://www.juntadeandalucia.es/organismos/culturaydeporte/areas/deporte/formacion-investigacion-innovacion/titulaciones-nauticas/paginas/escuelas-andalucia.html',
    escuelasNota: 'Listado oficial por provincia.',
  },
  {
    id: 'murcia',
    nombre: 'Región de Murcia',
    administracion: 'Dirección General de Litoral y Puertos · CARM',
    portal: 'https://nautica.carm.es/',
    archivo:
      'https://www.carm.es/web/pagina?IDCONTENIDO=74737&IDTIPO=100&RASTRO=c394$m8859,12137,9503',
    estado: 'publicado',
    cobertura: '2015–2026 · PNB, PER, PER complementario, PY y CY',
    nota:
      'Histórico de exámenes con respuestas correctas. Las convocatorias se publican en el BORM.',
    convocatorias:
      'https://www.carm.es/web/pagina?IDCONTENIDO=27541&IDTIPO=100&RASTRO=c394$m8859,12137,9503',
    escuelas:
      'https://www.carm.es/web/pagina?IDCONTENIDO=12116&IDTIPO=100&RASTRO=c394$m8859,12137',
    escuelasNota: 'Escuelas náuticas de recreo y listado de prácticas 2026.',
  },
  {
    id: 'cataluna',
    nombre: 'Cataluña',
    administracion: 'Departament d’Agricultura · Generalitat de Catalunya',
    portal: 'https://agricultura.gencat.cat/ca/ambits/nautica-busseig/nautica-esbarjo',
    archivo:
      'https://agricultura.gencat.cat/ca/ambits/nautica-busseig/nautica-esbarjo/consultar-notes-examens/examens-solucions/index.html',
    estado: 'parcial',
    cobertura: 'Últimas dos convocatorias · PNB y PER, y PY/CY cuando se convocan',
    nota:
      'La Generalitat conserva solo los cuestionarios y soluciones de las dos últimas convocatorias. No hay archivo histórico completo.',
    convocatorias:
      'https://agricultura.gencat.cat/ca/ambits/nautica-busseig/nautica-esbarjo/obtenir-titol/convocatories-examens/',
    tasas: 'https://agricultura.gencat.cat/ca/ambits/nautica-busseig/taxes',
    escuelas:
      'https://agricultura.gencat.cat/ca/ambits/nautica-busseig/nautica-esbarjo/coneixer-academies-nautiques',
    escuelasNota: 'Academias inscritas; el listado se descarga en hoja de cálculo.',
  },
  {
    id: 'baleares',
    nombre: 'Illes Balears',
    administracion: 'Direcció General de Ports i Transport Marítim · Govern Balear',
    portal: 'https://www.caib.es/sites/transportmaritim/es/material_examenes/',
    archivo: 'https://www.caib.es/sites/transportmaritim/es/material_examenes/',
    estado: 'publicado',
    cobertura: '2017–2026 · PNB, PER, PY y CY',
    nota:
      'Exámenes resueltos por convocatoria. Incluye convocatorias de vela y de 24 metros cuando se publican.',
    convocatorias: 'https://www.caib.es/sites/transportmaritim/ca/calendario_de_examenes_2026/',
    tasas: 'https://www.caib.es/sites/transportmaritim/es/relacion_tasas-5440',
    escuelasNota:
      'No se ha localizado un listado público de escuelas autorizadas. La web solo publica el trámite de autorización.',
  },
  {
    id: 'valencia',
    nombre: 'Comunitat Valenciana',
    administracion: 'Direcció General de Costes, Ports i Aeroports · Generalitat Valenciana',
    portal: 'https://mediambient.gva.es/es/web/actividades-nauticas/titulos-de-embarcaciones/examenes',
    archivo:
      'https://mediambient.gva.es/es/web/actividades-nauticas/titulos-de-embarcaciones/examenes/convocatorias-y-resultados/plantillas-de-examenes',
    estado: 'parcial',
    cobertura: 'Plantillas 2015, 2018–2019, 2021–2026 · PNB, PER, PER complementario, PY y CY',
    nota:
      'Se publican plantillas de respuesta, no cuestionarios. Años 2016, 2017 y 2020 no verificados. La resolución oficial indica que los exámenes se destruyen a los doce meses.',
    convocatorias:
      'https://mediambient.gva.es/es/web/actividades-nauticas/calendari-examens-2026',
    escuelas:
      'https://mediambient.gva.es/es/web/actividades-nauticas/academias-nauticas/listado-de-academias-nauticas',
    escuelasNota: 'Listado de escuelas náuticas homologadas en PDF.',
  },
  {
    id: 'asturias',
    nombre: 'Principado de Asturias',
    administracion: 'Dirección General de Pesca Marítima · Principado de Asturias',
    portal: 'https://pesca.asturias.es/ex%C3%A1menes-n%C3%A1uticos-de-recreo',
    archivo: 'https://pesca.asturias.es/modelos-de-ex%C3%A1menes',
    estado: 'publicado',
    cobertura: '2023–2026 · PNB, PER, PER complementario, PY y CY',
    nota:
      'Modelos de examen con plantillas desde enero de 2023. En 2026 el tribunal anuló las preguntas 13 y 18 del módulo de navegación de CY y cambió la respuesta correcta de la 17. No se han localizado documentos públicos anteriores.',
    convocatorias: 'https://pesca.asturias.es/convocatorias-a-ex%C3%A1menes',
    escuelas: 'https://pesca.asturias.es/escuelas-autorizadas-por-el-principado-de-asturias',
    escuelasNota: 'Escuelas autorizadas para titulaciones de recreo.',
  },
  {
    id: 'galicia',
    nombre: 'Galicia',
    administracion: 'Consellería do Mar · Xunta de Galicia',
    portal:
      'https://mar.xunta.gal/es/formacion/informacion-del-alumnado/titulaciones-de-recreo',
    archivo:
      'https://mar.xunta.gal/es/formacion/informacion-del-alumnado/titulaciones-de-recreo',
    estado: 'parcial',
    cobertura: '2025–2026 verificados · PNB, PER/PEL, PY y CY',
    nota:
      'Página rotatoria con el examen y la plantilla de respuestas de las convocatorias recientes. No hay archivo histórico separado. Años anteriores a 2025 no verificados.',
    convocatorias: 'https://sede.xunta.gal/es/detalle-procedemento?codtram=PE616C',
    escuelas:
      'https://mar.xunta.gal/sites/default/files/informacion_alumnado/lecer/Listado-actualizado-Escolas-Lecer-150424.pdf',
    escuelasNota: 'Listado de escuelas de ocio; el archivo tiene fecha de abril de 2024.',
  },
  {
    id: 'cantabria',
    nombre: 'Cantabria',
    administracion: 'Dirección General de Pesca y Alimentación · Gobierno de Cantabria',
    portal:
      'https://sede.cantabria.es/sede/catalogo-de-tramites/tramite/participacion-en-los-examenes-para-la-obtencion-de-titulaciones-para-el-gobierno-de-embarcaciones-de-recreo/422',
    estado: 'sin-archivo',
    cobertura: 'Sin cuestionarios ni plantillas públicas localizadas',
    nota:
      'Las convocatorias se publican en el BOC y los resultados en el tablón del Centro de Formación Náutico-Pesquera. No se ha localizado un archivo público de exámenes.',
    convocatorias:
      'https://www.cantabria.es/web/comunicados/w/el-gobierno-de-cantabria-convoca-los-ex%C3%A1menes-para-obtener-las-titulaciones-n%C3%A1uticas-de-recreo-en-2027',
    escuelasNota:
      'No se ha localizado un directorio público de escuelas autorizadas; solo el trámite de autorización de centros.',
  },
  {
    id: 'euskadi',
    nombre: 'País Vasco',
    administracion: 'Dirección de Puertos, Asuntos Marítimos y Litoral · Gobierno Vasco',
    portal:
      'https://www.euskadi.eus/web01-a2portua/es/contenidos/informacion/titulaciones_nauticas_recreo/es_def/index.shtml',
    archivo: 'https://www.euskadi.eus/titulaciones-nauticas-deportivas-2026/web01-tramite/es',
    estado: 'parcial',
    cobertura: '2026 verificado · PNB, PER, PER complementario, PY y CY',
    nota:
      'Se publican plantillas de las convocatorias de 2026. No se ha verificado un archivo anterior completo.',
    convocatorias:
      'https://www.euskadi.eus/examenes-titulaciones-embarcaciones-recreo-2026/web01-tramite/es',
    escuelas:
      'https://www.euskadi.eus/informacion/academias-homologados-en-euskadi-para-impartir-ensenanzas-para-las-titulaciones-deportivas/web01-a2arraku/es',
    escuelasNota: 'Academias homologadas, con listados separados por tipo de práctica.',
  },
  {
    id: 'canarias',
    nombre: 'Canarias',
    administracion: 'Dirección General de Pesca · Gobierno de Canarias',
    portal: 'https://www.gobiernodecanarias.org/pesca/temas/titulaciones-nauticas/',
    archivo: 'https://www.gobiernodecanarias.org/pesca/temas/titulaciones-nauticas/',
    estado: 'parcial',
    cobertura: '2023–2025 verificados + convocatoria 2026 · PNB, PER, PY y CY',
    nota:
      'Las plantillas correctoras se publican como PDF dentro del repositorio de la Dirección General. No se ha verificado un índice histórico único. No se ha localizado un examen separado de PER complementario.',
    convocatorias: 'https://www.gobiernodecanarias.org/boc/2026/013/188.html',
    escuelasNota:
      'No se ha localizado un directorio público. Los centros funcionan por comunicación previa.',
  },
  {
    id: 'madrid',
    nombre: 'Comunidad de Madrid',
    administracion: 'Dirección General de la Marina Mercante · Estado',
    portal: DGMM,
    archivo: DGMM_ARCHIVO,
    estado: 'estatal',
    cobertura: '2016–2026 · PNB, PER, PY y CY',
    nota:
      'Madrid no tiene competencias transferidas. Los exámenes estatales se celebran en la Facultad de Derecho de la Universidad Autónoma de Madrid.',
    convocatorias: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-510',
    tasas: 'https://apps.fomento.gob.es/Titulaciones/Tasas.aspx?TipoTitulacion=R',
    escuelas: DGMM_ESCUELAS,
    escuelasNota: 'La DGMM publica una lista de escuelas de prácticas de Madrid.',
  },
  {
    id: 'castilla-leon',
    nombre: 'Castilla y León',
    administracion: 'Dirección General de la Marina Mercante · Estado',
    portal: DGMM,
    archivo: DGMM_ARCHIVO,
    estado: 'estatal',
    cobertura: 'Archivo estatal 2016–2026',
    nota:
      'Sin competencias transferidas. No hay archivo autonómico; se aplica el archivo y las convocatorias estatales.',
    convocatorias: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-510',
    escuelasNota: 'No se ha localizado un directorio público autonómico de escuelas.',
  },
  {
    id: 'castilla-la-mancha',
    nombre: 'Castilla-La Mancha',
    administracion: 'Dirección General de la Marina Mercante · Estado',
    portal: DGMM,
    archivo: DGMM_ARCHIVO,
    estado: 'estatal',
    cobertura: 'Archivo estatal 2016–2026',
    nota:
      'Sin competencias transferidas. No hay archivo autonómico; se aplica el archivo y las convocatorias estatales.',
    convocatorias: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-510',
    escuelasNota: 'No se ha localizado un directorio público autonómico de escuelas.',
  },
  {
    id: 'extremadura',
    nombre: 'Extremadura',
    administracion: 'Dirección General de la Marina Mercante · Estado',
    portal: DGMM,
    archivo: DGMM_ARCHIVO,
    estado: 'estatal',
    cobertura: 'Archivo estatal 2016–2026',
    nota:
      'Sin competencias transferidas. No hay archivo autonómico; se aplica el archivo y las convocatorias estatales.',
    convocatorias: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-510',
    escuelasNota: 'No se ha localizado un directorio público autonómico de escuelas.',
  },
  {
    id: 'aragon',
    nombre: 'Aragón',
    administracion: 'Dirección General de la Marina Mercante · Estado',
    portal: DGMM,
    archivo: DGMM_ARCHIVO,
    estado: 'estatal',
    cobertura: 'Archivo estatal 2016–2026',
    nota:
      'Sin competencias transferidas. No hay archivo autonómico; se aplica el archivo y las convocatorias estatales.',
    convocatorias: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-510',
    escuelasNota: 'No se ha localizado un directorio público autonómico de escuelas.',
  },
  {
    id: 'navarra',
    nombre: 'Navarra',
    administracion: 'Dirección General de la Marina Mercante · Estado',
    portal: DGMM,
    archivo: DGMM_ARCHIVO,
    estado: 'estatal',
    cobertura: 'Archivo estatal 2016–2026',
    nota:
      'Sin competencias transferidas. No hay archivo autonómico; se aplica el archivo y las convocatorias estatales.',
    convocatorias: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-510',
    escuelasNota: 'No se ha localizado un directorio público autonómico de escuelas.',
  },
  {
    id: 'la-rioja',
    nombre: 'La Rioja',
    administracion: 'Dirección General de la Marina Mercante · Estado',
    portal: DGMM,
    archivo: DGMM_ARCHIVO,
    estado: 'estatal',
    cobertura: 'Archivo estatal 2016–2026',
    nota:
      'Sin competencias transferidas. No hay archivo autonómico; se aplica el archivo y las convocatorias estatales.',
    convocatorias: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-510',
    escuelasNota: 'No se ha localizado un directorio público autonómico de escuelas.',
  },
  {
    id: 'ceuta',
    nombre: 'Ceuta',
    administracion: 'Instituto Ceutí de Deportes · Ciudad de Ceuta',
    portal: 'https://icdceuta.es/titulaciones-nauticas',
    archivo: 'https://icdceuta.es/titulaciones-nauticas/titulaciones-nauticas-convocatorias',
    estado: 'parcial',
    cobertura: 'Plantillas 2019, 2023, 2025–2026 · CY, PY, PER y PNB',
    nota:
      'Se publican plantillas de respuesta. No se han localizado cuestionarios ni un archivo histórico completo; la cobertura entre 2019 y 2026 no está verificada.',
    convocatorias: 'https://icdceuta.es/titulaciones-nauticas/titulaciones-nauticas-convocatorias',
    escuelas: 'https://icdceuta.es/titulaciones-nauticas/escuelas-nauticas-recreo-ceuta',
    escuelasNota: 'Listado de escuelas náuticas de recreo de Ceuta.',
  },
  {
    id: 'melilla',
    nombre: 'Melilla',
    administracion: 'Dirección General de Política Deportiva · Ciudad de Melilla',
    portal: 'https://melillaciudaddeldeporte.es/titulaciones-nauticas',
    archivo:
      'https://www.melilla.es/melillaportal/contenedor.jsp?codMenu=485&codMenuPN=601&codMenuSN=5&codMenuTN=225&codResi=1&codbusqueda=411&language=es&layout=contenedor.jsp&seccion=s_ldoc_d1_v1.jsp',
    estado: 'parcial',
    cobertura: '2025–2026 · PNB/PER, PY y CY',
    nota:
      'Las plantillas se reparten entre páginas de convocatoria. No hay un archivo histórico consolidado ni un directorio público de escuelas.',
    convocatorias: 'https://melillaciudaddeldeporte.es/titulaciones-nauticas',
    escuelasNota: 'No se ha localizado un directorio público de escuelas autorizadas.',
  },
]

export function territorioDe(id: string) {
  return territorios.find((territorio) => territorio.id === id)
}

export const resumenTerritorios = {
  total: territorios.length,
  publicados: territorios.filter((t) => t.estado === 'publicado').length,
  parciales: territorios.filter((t) => t.estado === 'parcial').length,
  sinArchivo: territorios.filter((t) => t.estado === 'sin-archivo').length,
  estatales: territorios.filter((t) => t.estado === 'estatal').length,
}
