// Clasificación de documentos oficiales a partir de su nombre y su URL.
// Es una ayuda, no una verificación: el estado final depende del contenido.

export const TIPOS = [
  'cuestionario',
  'plantilla',
  'correccion',
  'anulacion',
  'convocatoria',
  'informativo',
  'desconocido',
]

export function normalizar(texto) {
  return String(texto ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function nombreArchivo(url) {
  try {
    const ruta = new URL(url).pathname
    return normalizar(decodeURIComponent(ruta.split('/').pop() ?? ''))
  } catch {
    return normalizar(url)
  }
}

// Tipo de documento sugerido por el nombre.
export function clasificarDocumento(url) {
  const nombre = nombreArchivo(url)
  if (!nombre) return 'desconocido'

  // Los documentos administrativos se descartan antes que los exámenes:
  // «solicitud de revisión de examen» no es un cuestionario.
  if (/(certificado|listado|listaxe|admitid|notas|cualifica|horario|tasas|bases|calendario|resultado|resolucion|solicitud|fechas|plazos)/.test(nombre)) {
    return 'informativo'
  }
  if (/(anulaci|impugnaci|rectificaci)/.test(nombre)) return 'anulacion'
  if (/(modificaci|correcc).*(plantilla|soluc|respuesta)|(plantilla|soluc).*(modificaci|rectific)/.test(nombre)) {
    return 'correccion'
  }
  if (/(plantilla|corrector|soluc|respuestas|soluciones|^sol[-_.]|[-_.]sol[-_.]|[-_.]sol$)/.test(nombre)) {
    return 'plantilla'
  }
  if (/(enunciado|cuestionario|examen|exame|prueba|modelo)/.test(nombre)) return 'cuestionario'
  if (/(convocatoria|matricula)/.test(nombre)) return 'convocatoria'
  return 'desconocido'
}

// Solo los documentos que pueden ser examen, plantilla o corrección entran en
// la cola de revisión. El resto se conserva como metadato, pero no se analiza.
export function esDocumentoRelevante(url) {
  const tipo = clasificarDocumento(url)
  return tipo === 'cuestionario' || tipo === 'plantilla' || tipo === 'correccion' || tipo === 'anulacion'
}

export function extension(url) {
  const nombre = nombreArchivo(url)
  const punto = nombre.lastIndexOf('.')
  return punto >= 0 ? nombre.slice(punto + 1) : ''
}

export function esPdf(url) {
  return extension(url) === 'pdf'
}

// Deduce la titulación a partir del nombre. Devuelve null si no hay pista
// suficiente: es mejor no adivinar que atribuir un documento a otra titulación.
export function deducirTitulacion(url) {
  // Se comparan palabras, no subcadenas: «per» no debe coincidir con
  // «experto» ni «py» con «tipo». Los separadores cuentan igual.
  const palabras = new Set(nombreArchivo(url).replace(/[^a-z0-9]+/g, ' ').trim().split(' '))
  const tiene = (...lista) => lista.every((palabra) => palabras.has(palabra))
  if (tiene('cy') || tiene('capitan', 'yate')) return 'CY'
  if (tiene('py') || (tiene('yate') && (palabras.has('p') || palabras.has('patron')))) return 'PY'
  if (tiene('per') || tiene('patron', 'embarcaciones')) return 'PER'
  if (tiene('pnb') || tiene('navegacion', 'basica')) return 'PNB'
  if (tiene('ln') || tiene('licencia', 'navegacion')) return 'LN'
  return null
}

export function deducirModulo(url) {
  const nombre = nombreArchivo(url)
  if (/(modulo|mod)[-_. ]*(generico|gen)/.test(nombre) || /generico/.test(nombre)) return 'genérico'
  if (/(modulo|mod)[-_. ]*navegacion/.test(nombre) || /navegacion/.test(nombre)) return 'navegación'
  if (/complementario/.test(nombre)) return 'complementario'
  if (/reducido/.test(nombre)) return 'reducido'
  return null
}

export function deducirAnio(url) {
  const nombre = nombreArchivo(url)
  const candidato = nombre.match(/(20\d{2})/)
  if (candidato) return Number(candidato[1])
  try {
    const anio = new URL(url).pathname.match(/\/(20\d{2})\//)
    return anio ? Number(anio[1]) : null
  } catch {
    return null
  }
}

// Clave para emparejar un cuestionario con su plantilla: año, mes si existe,
// titulación y módulo. Dos documentos con la misma clave son candidatos a pareja.
export function claveEmparejamiento(url) {
  const nombre = nombreArchivo(url)
  const anio = deducirAnio(url)
  const mes = nombre.match(/(?:^|[^0-9])(0[1-9]|1[0-2])[^0-9]?20\d{2}/)
  const titulacion = deducirTitulacion(url)
  const modulo = deducirModulo(url)
  const modelo = nombre.match(/modelo[-_. ]*([a-z0-9]+)/)
  return [
    anio ?? 'sin-anio',
    mes ? mes[1] : 'sin-mes',
    titulacion ?? 'sin-titulacion',
    modulo ?? 'sin-modulo',
    modelo ? modelo[1] : 'sin-modelo',
  ].join('|')
}

export function esPlantilla(tipo) {
  return tipo === 'plantilla' || tipo === 'correccion'
}

export function esCuestionario(tipo) {
  return tipo === 'cuestionario'
}
