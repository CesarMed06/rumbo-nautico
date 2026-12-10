// Registro central de fuentes oficiales.
// Valida y normaliza el archivo normativa/registro-fuentes.json.
// No descarga nada: eso lo hace engine/investigador.mjs.

export const CATEGORIAS = [
  'examenes',
  'convocatorias',
  'normativa',
  'temarios',
  'meteorologia',
  'seguridad-maritima',
  'navegacion',
]

export const TITULACIONES = ['ln', 'pnb', 'per', 'py', 'cy', 'todas']

export const METODOS = ['html-enlaces', 'html-texto', 'api-json', 'manual']

export const FRECUENCIAS = ['diaria', 'semanal', 'mensual']

export const ESTADOS = ['accesible', 'parcial', 'inaccesible', 'sin-comprobar']

export const FIABILIDADES = ['alta', 'media', 'baja']

const CAMPOS_OBLIGATORIOS = ['id', 'organismo', 'territorio', 'url', 'metodo', 'frecuencia']

function esObjeto(valor) {
  return Boolean(valor) && typeof valor === 'object' && !Array.isArray(valor)
}

function textoLimpio(valor) {
  return typeof valor === 'string' ? valor.trim() : ''
}

function urlValida(valor) {
  if (typeof valor !== 'string') return false
  try {
    const url = new URL(valor)
    return url.protocol === 'https:'
  } catch {
    return false
  }
}

function listaTexto(valor) {
  return Array.isArray(valor) ? valor.filter((item) => typeof item === 'string' && item.trim()) : []
}

// Un dominio autorizado es un nombre DNS, sin esquema, ruta ni puerto.
function dominiosValidos(valor) {
  return listaTexto(valor).filter((dominio) => /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(dominio))
}

// Devuelve errores (bloquean la carga) y avisos (no bloquean, pero conviene
// corregirlos). Un registro con errores no debe usarse en una ejecución.
export function validarRegistro(datos) {
  const errores = []
  const avisos = []

  if (!esObjeto(datos)) {
    return {
      errores: [{ id: 'registro', campo: 'formato', detalle: 'El registro debe ser un objeto JSON.' }],
      avisos,
      fuentes: [],
    }
  }

  if (datos.version !== 1) {
    errores.push({ id: 'registro', campo: 'version', detalle: 'La versión del registro debe ser 1.' })
  }

  if (!Array.isArray(datos.fuentes) || datos.fuentes.length === 0) {
    errores.push({
      id: 'registro',
      campo: 'fuentes',
      detalle: 'El registro debe contener al menos una fuente.',
    })
    return { errores, avisos, fuentes: [] }
  }

  const ids = new Set()
  const urls = new Map()
  const fuentes = []

  datos.fuentes.forEach((fuente, indice) => {
    const id = textoLimpio(fuente?.id) || `#${indice + 1}`
    const fallo = (campo, detalle) => errores.push({ id, campo, detalle })
    const aviso = (campo, detalle) => avisos.push({ id, campo, detalle })

    if (!esObjeto(fuente)) {
      errores.push({ id, campo: 'formato', detalle: 'La fuente debe ser un objeto.' })
      return
    }

    for (const campo of CAMPOS_OBLIGATORIOS) {
      if (!textoLimpio(fuente[campo])) fallo(campo, `Falta el campo obligatorio «${campo}».`)
    }

    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) {
      fallo('id', 'El identificador debe usar minúsculas, números y guiones.')
    }
    if (ids.has(id)) fallo('id', 'El identificador está repetido.')
    ids.add(id)

    if (textoLimpio(fuente.url) && !urlValida(fuente.url)) {
      fallo('url', 'La URL principal debe ser https y estar bien formada.')
    }
    const anteriores = urls.get(textoLimpio(fuente.url))
    if (anteriores) {
      fallo('url', `La URL principal ya está en la fuente «${anteriores}».`)
    } else if (textoLimpio(fuente.url)) {
      urls.set(textoLimpio(fuente.url), id)
    }

    for (const alternativa of listaTexto(fuente.urlsAlternativas)) {
      if (!urlValida(alternativa)) {
        aviso('urlsAlternativas', 'Hay una URL alternativa que no es https o está mal formada.')
      }
    }

    for (const dominio of listaTexto(fuente.dominiosPermitidos)) {
      if (!dominiosValidos([dominio]).length) {
        fallo('dominiosPermitidos', `Dominio no válido: «${dominio}».`)
      }
    }
    for (const dominio of listaTexto(fuente.dominiosCdn)) {
      if (!dominiosValidos([dominio]).length) {
        fallo('dominiosCdn', `CDN no válida: «${dominio}».`)
      }
    }

    const categorias = listaTexto(fuente.categorias)
    if (categorias.length === 0) {
      fallo('categorias', 'Indica al menos una categoría de información.')
    }
    for (const categoria of categorias) {
      if (!CATEGORIAS.includes(categoria)) {
        fallo('categorias', `Categoría desconocida: «${categoria}».`)
      }
    }

    const titulaciones = listaTexto(fuente.titulaciones)
    if (titulaciones.length === 0) {
      fallo('titulaciones', 'Indica al menos una titulación afectada.')
    }
    for (const titulacion of titulaciones) {
      if (!TITULACIONES.includes(titulacion)) {
        fallo('titulaciones', `Titulación desconocida: «${titulacion}».`)
      }
    }

    if (fuente.metodo && !METODOS.includes(fuente.metodo)) {
      fallo('metodo', `Método desconocido: «${fuente.metodo}».`)
    }
    if (fuente.frecuencia && !FRECUENCIAS.includes(fuente.frecuencia)) {
      fallo('frecuencia', `Frecuencia desconocida: «${fuente.frecuencia}».`)
    }
    if (fuente.estado && !ESTADOS.includes(fuente.estado)) {
      fallo('estado', `Estado desconocido: «${fuente.estado}».`)
    }
    if (fuente.fiabilidad && !FIABILIDADES.includes(fuente.fiabilidad)) {
      fallo('fiabilidad', `Fiabilidad desconocida: «${fuente.fiabilidad}».`)
    }

    if (fuente.estado === 'accesible' && !textoLimpio(fuente.ultimaComprobacion)) {
      aviso('ultimaComprobacion', 'Una fuente accesible debería tener fecha de última comprobación.')
    }
    if (fuente.ultimaComprobacion && !/^\d{4}-\d{2}-\d{2}$/.test(fuente.ultimaComprobacion)) {
      fallo('ultimaComprobacion', 'La fecha debe ser AAAA-MM-DD.')
    }

    fuentes.push(normalizarFuente(fuente))
  })

  return { errores, avisos, fuentes }
}

export function normalizarFuente(fuente) {
  return {
    id: textoLimpio(fuente.id),
    organismo: textoLimpio(fuente.organismo),
    territorio: textoLimpio(fuente.territorio),
    categorias: listaTexto(fuente.categorias),
    titulaciones: listaTexto(fuente.titulaciones),
    url: textoLimpio(fuente.url),
    urlsAlternativas: listaTexto(fuente.urlsAlternativas),
    metodo: fuente.metodo || 'html-enlaces',
    frecuencia: fuente.frecuencia || 'semanal',
    estado: fuente.estado || 'sin-comprobar',
    fiabilidad: fuente.fiabilidad || 'media',
    ultimaComprobacion: fuente.ultimaComprobacion ?? null,
    ultimoCambio: fuente.ultimoCambio ?? null,
    huella: fuente.huella ?? null,
    analisisTexto: fuente.analisisTexto === true,
    dominiosPermitidos: dominiosValidos(fuente.dominiosPermitidos).map((dominio) => dominio.toLowerCase()),
    dominiosCdn: dominiosValidos(fuente.dominiosCdn).map((dominio) => dominio.toLowerCase()),
    notas: textoLimpio(fuente.notas),
  }
}

// Carga el registro y falla con un mensaje claro si no es válido.
export async function cargarRegistro(leerArchivo) {
  const { leerJson } = await import('./lib/archivos.mjs')
  const datos = await leerJson('normativa/registro-fuentes.json', null, leerArchivo)
  if (!datos) {
    throw new Error('No se ha podido leer normativa/registro-fuentes.json.')
  }
  const informe = validarRegistro(datos)
  if (informe.errores.length > 0) {
    const detalle = informe.errores
      .slice(0, 10)
      .map((error) => `${error.id}: ${error.campo} · ${error.detalle}`)
      .join('\n')
    throw new Error(`El registro de fuentes no es válido:\n${detalle}`)
  }
  return informe
}

export function fuentesPorCategoria(fuentes, categoria) {
  return fuentes.filter((fuente) => fuente.categorias.includes(categoria))
}

export function resumenRegistro(fuentes) {
  const resumen = {
    total: fuentes.length,
    porEstado: {},
    porTerritorio: {},
    porCategoria: {},
  }
  for (const fuente of fuentes) {
    resumen.porEstado[fuente.estado] = (resumen.porEstado[fuente.estado] ?? 0) + 1
    resumen.porTerritorio[fuente.territorio] = (resumen.porTerritorio[fuente.territorio] ?? 0) + 1
    for (const categoria of fuente.categorias) {
      resumen.porCategoria[categoria] = (resumen.porCategoria[categoria] ?? 0) + 1
    }
  }
  return resumen
}
