// Descargas con reintentos, límites de tamaño y agente de navegador.
// Las dependencias (fetch, espera) se pueden sustituir para probar fallos.
//
// Seguridad: cada URL y cada salto de redirección pasa por `motivoDeBloqueo`.
// Se bloquean direcciones locales, privadas, link-local, reservadas y de
// metadatos. Una fuente puede fijar su propia lista de dominios permitidos y
// una lista corta de CDN autorizados.

export const AGENTE =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

const REINTENTABLES = new Set([408, 425, 429, 500, 502, 503, 504])
const MAXIMO_HTML = 5 * 1024 * 1024
const MAXIMO_PDF = 20 * 1024 * 1024
const TIMEOUT = 30_000
const MAXIMO_REDIRECCIONES = 5
const REDIRECCIONES = new Set([301, 302, 303, 307, 308])

export class ErrorDescarga extends Error {
  constructor(mensaje, { estado = null, reintentable = false, url = '', codigo = null } = {}) {
    super(mensaje)
    this.name = 'ErrorDescarga'
    this.estado = estado
    this.reintentable = reintentable
    this.url = url
    this.codigo = codigo
  }
}

function esperarReal(ms) {
  return new Promise((resolver) => setTimeout(resolver, ms))
}

// Convierte una IPv4 escrita de forma decimal, octal o hexadecimal en sus
// cuatro octetos. Los navegadores aceptan esas formas; un filtro ingenuo no.
function ipv4De(host) {
  const limpio = String(host).trim().toLowerCase()
  if (/^\d+\.\d+\.\d+\.\d+$/.test(limpio)) {
    return limpio.split('.').map((parte) => Number(parte))
  }
  if (/^0x[0-9a-f]+$/.test(limpio)) {
    const numero = Number.parseInt(limpio, 16)
    return [numero >>> 24, (numero >>> 16) & 255, (numero >>> 8) & 255, numero & 255]
  }
  if (/^\d+$/.test(limpio)) {
    const numero = Number(limpio)
    if (!Number.isSafeInteger(numero) || numero > 0xffffffff) return null
    return [numero >>> 24, (numero >>> 16) & 255, (numero >>> 8) & 255, numero & 255]
  }
  return null
}

function ipv4Bloqueada(octetos) {
  const [a, b] = octetos
  if (octetos.some((parte) => !Number.isInteger(parte) || parte < 0 || parte > 255)) return true
  if (a === 0 || a === 10 || a === 127) return true
  if (a === 169 && b === 254) return true // link-local y 169.254.169.254 (metadatos)
  if (a === 172 && b >= 16 && b <= 31) return true
  if (a === 192 && b === 168) return true
  if (a === 100 && b >= 64 && b <= 127) return true
  if (a === 192 && b === 0) return true
  if (a === 198 && (b === 18 || b === 19)) return true
  if (a === 198 && b === 51) return true
  if (a === 203 && b === 0) return true
  if (a >= 224) return true
  return false
}

function ipv6Bloqueada(host) {
  const limpio = host.replace(/^\[|\]$/g, '').toLowerCase()
  if (limpio === '::' || limpio === '::1') return true
  if (limpio.startsWith('::ffff:')) {
    const resto = limpio.slice('::ffff:'.length)
    const octetos = ipv4De(resto)
    return octetos ? ipv4Bloqueada(octetos) : true
  }
  if (/^f[cd][0-9a-f]{2}:/.test(limpio)) return true // fc00::/7 (único local)
  if (/^fe[89ab][0-9a-f]:/.test(limpio)) return true // fe80::/10 (link-local)
  if (/^ff[0-9a-f]{2}:/.test(limpio)) return true // multicast
  return false
}

const HOSTS_PROHIBIDOS = new Set([
  'localhost',
  'localhost.localdomain',
  'metadata',
  'metadata.google.internal',
  'instance-data',
])

function normalizarHost(valor) {
  return String(valor ?? '').trim().toLowerCase().replace(/\.$/, '')
}

function hostCoincide(host, dominio) {
  const base = normalizarHost(dominio)
  if (!base) return false
  return host === base || host.endsWith(`.${base}`)
}

/**
 * Devuelve el motivo por el que una URL no se puede descargar, o `null` si es
 * aceptable. `permitidos` y `cdn` son listas de dominios; una lista vacía en
 * `permitidos` acepta cualquier host público.
 */
export function motivoDeBloqueo(
  url,
  { permitidos = [], cdn = [], permitirHttp = false } = {}
) {
  let destino
  try {
    destino = new URL(url)
  } catch {
    return 'URL mal formada'
  }
  if (!permitirHttp && destino.protocol !== 'https:') {
    return `Protocolo no permitido: ${destino.protocol}`
  }
  if (permitirHttp && destino.protocol !== 'https:' && destino.protocol !== 'http:') {
    return `Protocolo no permitido: ${destino.protocol}`
  }
  if (destino.username || destino.password) {
    return 'La URL lleva credenciales incrustadas'
  }

  const host = normalizarHost(destino.hostname)
  if (!host) return 'La URL no tiene host'
  if (HOSTS_PROHIBIDOS.has(host) || host.endsWith('.localhost') || host.endsWith('.local')) {
    return `Host local bloqueado: ${host}`
  }
  if (host.includes(':')) {
    if (ipv6Bloqueada(host)) return `Dirección IPv6 privada o reservada: ${host}`
    return null
  }
  const octetos = ipv4De(host)
  if (octetos && ipv4Bloqueada(octetos)) {
    return `Dirección IP privada, reservada o de metadatos: ${host}`
  }

  const lista = Array.isArray(permitidos) ? permitidos.filter(Boolean) : []
  if (lista.length > 0) {
    const autorizados = [...lista, ...(Array.isArray(cdn) ? cdn : [])]
    if (!autorizados.some((dominio) => hostCoincide(host, dominio))) {
      return `Dominio no autorizado para esta fuente: ${host}`
    }
  }
  return null
}

function leerCuerpo(respuesta, maximo) {
  return (async () => {
    const declarado = Number(respuesta.headers?.get?.('content-length') ?? NaN)
    if (Number.isFinite(declarado) && declarado > maximo) {
      throw new ErrorDescarga(`Documento demasiado grande: ${declarado} bytes`, { codigo: 'tamano' })
    }
    if (respuesta.body && typeof respuesta.body.getReader === 'function') {
      const lector = respuesta.body.getReader()
      const trozos = []
      let total = 0
      for (;;) {
        const { done, value } = await lector.read()
        if (done) break
        total += value.byteLength
        if (total > maximo) {
          await lector.cancel?.().catch(() => {})
          throw new ErrorDescarga(`Documento demasiado grande: más de ${maximo} bytes`, { codigo: 'tamano' })
        }
        trozos.push(value)
      }
      const bytes = new Uint8Array(total)
      let posicion = 0
      for (const trozo of trozos) {
        bytes.set(trozo, posicion)
        posicion += trozo.byteLength
      }
      return bytes
    }
    const buffer = await respuesta.arrayBuffer()
    const bytes = new Uint8Array(buffer)
    if (bytes.byteLength > maximo) {
      throw new ErrorDescarga(`Documento demasiado grande: ${bytes.byteLength} bytes`, { codigo: 'tamano' })
    }
    return bytes
  })()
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
    politica = null,
    registrarRechazo = null,
    maximoBytes = null,
  } = {}
) {
  const maximo = maximoBytes ?? (tipo === 'binario' ? MAXIMO_PDF : MAXIMO_HTML)
  let ultimoError = null

  for (let intento = 0; intento <= reintentos; intento += 1) {
    try {
      let actual = url
      let respuesta = null

      // Redirecciones a mano: cada salto se valida antes de descargarlo.
      for (let salto = 0; salto <= MAXIMO_REDIRECCIONES; salto += 1) {
        const bloqueo = motivoDeBloqueo(actual, politica ?? {})
        if (bloqueo) {
          registrarRechazo?.({ url: actual, motivo: bloqueo })
          throw new ErrorDescarga(bloqueo, { url: actual, codigo: 'rechazado' })
        }
        respuesta = await fetchImpl(actual, {
          redirect: 'manual',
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
        if (!REDIRECCIONES.has(respuesta.status)) break
        const destino = respuesta.headers?.get?.('location')
        if (!destino) {
          throw new ErrorDescarga(`Redirección ${respuesta.status} sin destino`, {
            estado: respuesta.status,
            url: actual,
            codigo: 'redireccion',
          })
        }
        if (salto === MAXIMO_REDIRECCIONES) {
          throw new ErrorDescarga('Demasiadas redirecciones', { url: actual, codigo: 'redireccion' })
        }
        const siguiente = new URL(destino, actual)
        if (siguiente.protocol !== new URL(url).protocol) {
          const bloqueoProtocolo =
            siguiente.protocol === 'https:' && new URL(url).protocol === 'http:'
              ? null
              : `Cambio de protocolo no permitido: ${siguiente.protocol}`
          if (bloqueoProtocolo) {
            registrarRechazo?.({ url: siguiente.href, motivo: bloqueoProtocolo })
            throw new ErrorDescarga(bloqueoProtocolo, { url: siguiente.href, codigo: 'rechazado' })
          }
        }
        actual = siguiente.href
      }

      if (!respuesta.ok) {
        const error = new ErrorDescarga(`HTTP ${respuesta.status}`, {
          estado: respuesta.status,
          reintentable: REINTENTABLES.has(respuesta.status),
          url: actual,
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
        throw new ErrorDescarga(`Tipo de contenido inesperado: ${tipoContenido}`, { url: actual })
      }

      const bytes = await leerCuerpo(respuesta, maximo)
      if (bytes.byteLength === 0) {
        throw new ErrorDescarga('Respuesta vacía', { url: actual })
      }

      return {
        cuerpo: tipo === 'binario' ? bytes : new TextDecoder('utf-8').decode(bytes),
        bytes,
        tipo: tipoContenido,
        estado: respuesta.status,
        urlFinal: respuesta.url || actual,
        etag: respuesta.headers.get('etag'),
        ultimaModificacion: respuesta.headers.get('last-modified'),
      }
    } catch (error) {
      // Un rechazo de seguridad no se reintenta: repetirlo no cambia el destino.
      if (error instanceof ErrorDescarga && error.codigo === 'rechazado') throw error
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
