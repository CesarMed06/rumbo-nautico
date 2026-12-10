// Archivo nacional inteligente.
// Convierte el estado del investigador en un catálogo con estados explícitos,
// empareja cuestionarios con plantillas y decide qué se puede publicar como
// metadatos. Nunca publica el contenido de los documentos.
import { huella } from './lib/archivos.mjs'
import { claveEmparejamiento, esCuestionario, esPlantilla } from './lib/nombres.mjs'

export const ESTADOS_ARCHIVO = [
  'detectado',
  'descargado',
  'verificado-contenido',
  'verificado-metadatos',
  'emparejado',
  'rectificado',
  'provisional',
  'pendiente',
  'inaccesible',
  'desaparecido',
]

// Dominios oficiales admitidos. Un documento de otro dominio no se publica
// aunque su PDF sea legible.
export const DOMINIOS_OFICIALES = [
  'transportes.gob.es',
  'boe.es',
  'juntadeandalucia.es',
  'carm.es',
  'gencat.cat',
  'caib.es',
  'gva.es',
  'asturias.es',
  'xunta.gal',
  'cantabria.es',
  'euskadi.eus',
  'gobiernodecanarias.org',
  'icdceuta.es',
  'melillaciudaddeldeporte.es',
  'armada.mde.es',
  'aemet.es',
  'salvamentomaritimo.es',
  'puertos.es',
]

export function esDominioOficial(url) {
  try {
    const host = new URL(url).hostname.toLowerCase()
    return DOMINIOS_OFICIALES.some((dominio) => host === dominio || host.endsWith(`.${dominio}`))
  } catch {
    return false
  }
}

// Traduce el estado del investigador al estado documental del archivo.
export function estadoDocumental(documento) {
  if (documento.estado === 'desaparecido') return 'desaparecido'
  if (documento.estado === 'inaccesible') return 'inaccesible'
  if (documento.estado === 'verificado' && documento.paginas > 0) return 'verificado-contenido'
  if (documento.estado === 'descargado') return 'verificado-metadatos'
  return 'detectado'
}

function idDocumento(url) {
  return `doc-${huella(url, 12)}`
}

function documentoDelArchivo(documento, fuente, ahora) {
  const estado = estadoDocumental(documento)
  const oficial = esDominioOficial(documento.url)
  const disponible = estado !== 'inaccesible' && estado !== 'desaparecido'
  const verificado = estado === 'verificado-contenido'
  const motivos = []
  if (!oficial) motivos.push('El dominio no está en la lista de organismos oficiales.')
  if (estado === 'inaccesible') motivos.push('El documento no se ha podido descargar.')
  if (estado === 'desaparecido') motivos.push('El documento ya no aparece en su portal.')
  if (estado === 'detectado') motivos.push('Solo hay un enlace: falta descargar y comprobar el PDF.')
  if (!documento.huella) motivos.push('No hay huella del contenido.')
  if (!verificado && disponible) motivos.push('El contenido del PDF no está verificado.')

  const publicable = oficial && disponible && verificado
  return {
    id: idDocumento(documento.url),
    url: documento.url,
    fuenteId: fuente.id,
    organismo: fuente.organismo,
    territorio: fuente.territorio,
    tipo: documento.tipo,
    titulacion: documento.titulacion,
    anio: documento.anio,
    modulo: documento.modulo,
    estado,
    // Estados separados: disponibilidad, verificación, revisión y publicación.
    estadoDisponibilidad: disponible ? 'disponible' : estado,
    estadoVerificacion: verificado ? 'contenido' : estado === 'verificado-metadatos' ? 'metadatos' : 'sin-verificar',
    estadoRevision: 'pendiente',
    estadoPublicacion: publicable ? 'publicable' : 'no-publicable',
    version: documento.version ?? (documento.huella ? 1 : 0),
    versiones: documento.versiones ?? [],
    cambios: documento.cambios ?? [],
    reemplazado: documento.reemplazado === true,
    paginas: documento.paginas ?? null,
    bytes: documento.bytes ?? null,
    huella: documento.huella ?? null,
    palabras: documento.palabras ?? null,
    detectado: documento.detectado ?? null,
    comprobado: documento.comprobado ?? null,
    error: documento.error ?? null,
    parejaId: null,
    incidencias: [],
    publicable,
    motivos,
    actualizado: ahora,
  }
}

// Agrupa por convocatoria, titulación y modelo; empareja cuestionario con
// plantilla y marca la plantilla como rectificada si hay corrección.
export function emparejarDocumentos(documentos) {
  const grupos = new Map()
  for (const documento of documentos) {
    if (!esCuestionario(documento.tipo) && !esPlantilla(documento.tipo) && documento.tipo !== 'anulacion') {
      continue
    }
    const clave = claveEmparejamiento(documento.url)
    if (!grupos.has(clave)) grupos.set(clave, [])
    grupos.get(clave).push(documento)
  }

  const parejas = []
  for (const [clave, grupo] of grupos) {
    const cuestionario = grupo.find((documento) => esCuestionario(documento.tipo))
    const plantillas = grupo.filter((documento) => documento.tipo === 'plantilla')
    const correcciones = grupo.filter((documento) => documento.tipo === 'correccion')
    if (!cuestionario || plantillas.length === 0) continue

    const verificados = [cuestionario, ...plantillas, ...correcciones].filter(
      (documento) => documento.estado === 'verificado-contenido'
    )
    const confianza =
      verificados.length === 1 + plantillas.length + correcciones.length ? 'alta' : 'media'
    // Una corrección solo acredita rectificación si los tres documentos están
    // verificados por contenido. Un enlace o una plantilla sin PDF no basta.
    const rectificada =
      correcciones.length > 0 &&
      cuestionario.estado === 'verificado-contenido' &&
      plantillas.every((documento) => documento.estado === 'verificado-contenido') &&
      correcciones.every((documento) => documento.estado === 'verificado-contenido')

    const pareja = {
      clave,
      cuestionarioId: cuestionario.id,
      plantillaId: plantillas[0].id,
      correccionIds: correcciones.map((documento) => documento.id),
      confianza,
      rectificada,
      rectificacionPendiente: correcciones.length > 0 && !rectificada,
      motivo: rectificada
        ? 'Corrección oficial verificada.'
        : correcciones.length > 0
          ? 'Hay corrección, pero falta verificar el PDF.'
          : '',
    }
    parejas.push(pareja)

    cuestionario.parejaId = plantillas[0].id
    cuestionario.estadoRevision = 'emparejado'
    for (const plantilla of plantillas) {
      plantilla.parejaId = cuestionario.id
      plantilla.estadoRevision = 'emparejado'
    }
    for (const correccion of correcciones) {
      correccion.parejaId = cuestionario.id
      correccion.estadoRevision = 'emparejado'
    }

    if (rectificada) {
      for (const documento of [...plantillas, ...correcciones]) {
        documento.estadoRevision = 'rectificado'
        documento.estado = 'rectificado'
        documento.estadoPublicacion = 'publicable'
        documento.motivos = documento.motivos.filter((motivo) => !/contenido del PDF/.test(motivo))
      }
    } else if (correcciones.length > 0) {
      for (const documento of [...plantillas, ...correcciones]) {
        documento.rectificacionPendiente = true
      }
    }
  }

  return parejas
}

export function construirArchivo(estado, registro, { ahora = new Date().toISOString() } = {}) {
  const fuentes = new Map(registro.fuentes.map((fuente) => [fuente.id, fuente]))
  const documentos = []

  for (const [fuenteId, datos] of Object.entries(estado.fuentes ?? {})) {
    const fuente = fuentes.get(fuenteId)
    if (!fuente) continue
    for (const documento of datos.documentos ?? []) {
      documentos.push(documentoDelArchivo(documento, fuente, ahora))
    }
  }

  const parejas = emparejarDocumentos(documentos)

  const porEstado = {}
  const porTipo = {}
  const porTitulacion = {}
  const porTerritorio = {}
  for (const documento of documentos) {
    porEstado[documento.estado] = (porEstado[documento.estado] ?? 0) + 1
    porTipo[documento.tipo] = (porTipo[documento.tipo] ?? 0) + 1
    porTitulacion[documento.titulacion ?? 'sin determinar'] =
      (porTitulacion[documento.titulacion ?? 'sin determinar'] ?? 0) + 1
    porTerritorio[documento.territorio] = (porTerritorio[documento.territorio] ?? 0) + 1
  }

  return {
    version: 1,
    actualizado: ahora.slice(0, 10),
    resumen: {
      documentos: documentos.length,
      publicables: documentos.filter((documento) => documento.publicable).length,
      parejas: parejas.length,
      rectificadas: parejas.filter((pareja) => pareja.rectificada).length,
      rectificacionesPendientes: parejas.filter((pareja) => pareja.rectificacionPendiente).length,
      reemplazados: documentos.filter((documento) => documento.reemplazado).length,
      porEstado,
      porTipo,
      porTitulacion,
      porTerritorio,
    },
    documentos,
    parejas,
  }
}

export function documentosParaPublicar(archivo) {
  return archivo.documentos
    .filter((documento) => documento.publicable && documento.estado !== 'desaparecido')
    .map((documento) => ({
      id: documento.id,
      url: documento.url,
      fuenteId: documento.fuenteId,
      organismo: documento.organismo,
      territorio: documento.territorio,
      tipo: documento.tipo,
      titulacion: documento.titulacion,
      anio: documento.anio,
      modulo: documento.modulo,
      estado: documento.estado,
      paginas: documento.paginas,
      huella: documento.huella,
      parejaId: documento.parejaId,
      comprobado: documento.comprobado,
    }))
}

export function generarInformeArchivo(archivo) {
  const { resumen } = archivo
  const lineas = [
    `# Archivo nacional · ${archivo.actualizado}`,
    '',
    `Documentos catalogados: ${resumen.documentos}.`,
    `Documentos publicables como metadatos: ${resumen.publicables}.`,
    `Parejas cuestionario/plantilla: ${resumen.parejas} (${resumen.rectificadas} con rectificación).`,
    '',
    '## Por estado',
    '',
  ]
  for (const [estado, total] of Object.entries(resumen.porEstado).sort()) {
    lineas.push(`- ${estado}: ${total}`)
  }
  lineas.push('', '## Por territorio', '')
  for (const [territorio, total] of Object.entries(resumen.porTerritorio).sort()) {
    lineas.push(`- ${territorio}: ${total}`)
  }
  lineas.push(
    '',
    '## Límites',
    '',
    '- «Publicable» significa que se puede enlazar y describir con metadatos; no significa que se pueda copiar el contenido.',
    '- Un documento sin plantilla no se descarta: se marca y se conserva.',
    '- Los documentos desaparecidos se conservan hasta que una persona confirme la retirada.',
    ''
  )
  return lineas.join('\n')
}
