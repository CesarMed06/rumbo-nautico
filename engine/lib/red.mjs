// Descargas con reintentos, límites de tamaño y agente de navegador.
// Las dependencias (fetch, espera) se pueden sustituir para probar fallos.

export const AGENTE =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

const REINTENTABLES = new Set([408, 425, 429, 500, 502, 503, 504])
const MAXIMO_HTML = 5 * 1024 * 1024
const MAXIMO_PDF = 20 * 1024 * 1024
const TIMEOUT = 30_000

export class ErrorDescarga extends Error {
  constructor(mensaje, { estado = null, reintentable = false, url = '' } = {}) {
    super(mensaje)
    this.name = 'ErrorDescarga'
    this.estado = estado
    this.reintentable = reintentable
    this.url = url
  }
}

function esperarReal(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms))
}

// Una descarga correcta devuelve el cuerpo y el tipo. Un fallo lanza
// ErrorDescarga para que el investigador lo anote sin actualizar la huella.
export async function descargar(
  url,
  {
    tipo = 'texto',
    timeoutMs = TIMEOUT,
    reintentos = 2,
    esperaBaseMs = 700,
    fetchImpl = fetch,
    dormir = esperarReal,
  } = {}
) {
  const maximo = tipo === 'binario' ? MAXIMO_PDF : MAXIMO_HTML
  let ultimoError = null

  for (let intento = 0; intento <= reintentos; intento += 1) {
    try {
      const respuesta = await fetchImpl(url, {
        redirect: 'follow',
        signal: AbortSignal.timeout(timeoutMs),
        headers: {
          'user-agent': AGENTE,
          accept:
            tipo === 'binario'
              ? 'application/pdf,*/*;q=0.8'
              : 'text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.5',
          'accept-language': 'es-ES,es;q=0.9',
        },
      })

      if (!respuesta.ok) {
        const error = new ErrorDescarga(`HTTP ${respuesta.status}`, {
          estado: respuesta.status,
          reintentable: REINTENTABLES.has(respuesta.status),
          url,
        })
        // Un 404 no se reintenta: el documento ya no está en esa dirección.
        if (!error.reintentable) throw error
        ultimoError = error
        if (intento < reintentos) {
          await dormir(esperaBaseMs * 2 ** intento)
          continue
        }
        throw error
      }

      const tipoContenido = (respuesta.headers.get('content-type') ?? '').toLowerCase()
      const permitidos = tipo === 'binario' ? ['application/pdf', 'application/octet-stream'] : ['text/html', 'application/xhtml+xml', 'text/plain']
      if (tipoContenido && !permitidos.some((permitido) => tipoContenido.includes(permitido))) {
        throw new ErrorDescarga(`Tipo de contenido inesperado: ${tipoContenido}`, { url })
      }

      const bytes = new Uint8Array(await respuesta.arrayBuffer())
      if (bytes.byteLength > maximo) {
        throw new ErrorDescarga(`Documento demasiado grande: ${bytes.byteLength} bytes`, { url })
      }
      if (bytes.byteLength === 0) {
        throw new ErrorDescarga('Respuesta vacía', { url })
      }

      return {
        cuerpo: tipo === 'binario' ? bytes : new TextDecoder('utf-8').decode(bytes),
        bytes,
        tipo: tipoContenido,
        estado: respuesta.status,
        urlFinal: respuesta.url || url,
        etag: respuesta.headers.get('etag'),
        ultimaModificacion: respuesta.headers.get('last-modified'),
      }
    } catch (error) {
      // Un error de red o de tiempo de espera sí se reintenta.
      const conocido = error instanceof ErrorDescarga
      if (conocido && !error.reintentable) throw error
      ultimoError = conocido
        ? error
        : new ErrorDescarga(
            error instanceof Error ? error.message : String(error),
            { url }
          )
      if (intento < reintentos) {
        await dormir(esperaBaseMs * 2 ** intento)
        continue
      }
    }
  }

  throw ultimoError ?? new ErrorDescarga('No se ha podido descargar el recurso', { url })
}

// Extrae todos los enlaces http(s) de una página, resueltos contra su URL.
export function extraerEnlaces(html, base) {
  const encontrados = new Set()
  const regex = /<a\b[^>]*?href\s*=\s*["']([^"']+)["']/gi
  let coincidencia
  while ((coincidencia = regex.exec(html)) !== null) {
    const enlace = coincidencia[1].trim()
    if (!enlace || enlace.startsWith('#') || enlace.startsWith('mailto:') || enlace.startsWith('javascript:')) {
      continue
    }
    try {
      const url = new URL(enlace, base)
      if (url.protocol === 'https:' || url.protocol === 'http:') encontrados.add(url.href)
    } catch {
      // Un enlace mal formado no debe romper la vigilancia.
    }
  }
  return [...encontrados]
}

export function textoPlano(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, codigo) => String.fromCharCode(Number(codigo)))
    .replace(/\s+/g, ' ')
    .trim()
}

export function tituloHtml(html) {
  const coincidencia = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  return coincidencia ? textoPlano(coincidencia[1]).slice(0, 200) : ''
}
