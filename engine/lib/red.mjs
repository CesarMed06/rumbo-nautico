// Descargas con reintentos, límites de tamaño y agente de navegador.
// Las dependencias (fetch, espera, DNS) se pueden sustituir para probar fallos.
//
// Seguridad: cada URL y cada salto de redirección pasa por `motivoDeBloqueo`.
// - Se bloquean direcciones locales, privadas, link-local, reservadas y de
//   metadatos, tanto IPv4 como IPv6, y también formatos no convencionales
//   (decimal, octal, hexadecimal o IPv4 incrustada en IPv6).
// - Las direcciones IP literales nunca se aceptan salvo autorización expresa
//   y exacta en la lista blanca. Una IPv6 literal no puede saltarse la lista.
// - Si se usa la red real, se resuelve el DNS de cada host y se rechaza si
//   alguna dirección resuelta es privada o reservada.
// - Límite conocido: la comprobación DNS ocurre antes de `fetch`; entre la
//   consulta y la conexión queda una ventana teórica de DNS rebinding porque
//   `fetch` no permite fijar la dirección resuelta. Se documenta en el informe.
import { promises as dns } from 'node:dns'

export const AGENTE =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

const REINTENTABLES = new Set([408, 425, 429, 500, 502, 503, 504])
const MAXIMO_HTML = 5 * 1024 * 1024
const MAXIMO_PDF = 20 * 1024 * 1024
const TIMEOUT = 30_000
const MAXIMO_REDIRECCIONES = 5
const REDIRECCIONES = new Set([301, 302, 303, 307, 308])

const ENTIDADES = {
  aacute: 'á',
  eacute: 'é',
  iacute: 'í',
  oacute: 'ó',
  uacute: 'ú',
  Aacute: 'Á',
  Eacute: 'É',
  Iacute: 'Í',
  Oacute: 'Ó',
  Uacute: 'Ú',
  ntilde: 'ñ',
  Ntilde: 'Ñ',
  uuml: 'ü',
  Uuml: 'Ü',
  laquo: '«',
  raquo: '»',
  ordm: 'º',
  ordf: 'ª',
  deg: '°',
  euro: '€',
  middot: '·',
  iexcl: '¡',
  iquest: '¿',
  mdash: '—',
  ndash: '–',
  hellip: '…',
  copy: '©',
  reg: '®',
  times: '×',
  divide: '÷',
  sup2: '²',
  sup3: '³',
  frac12: '½',
  nbsp: ' ',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  ensp: ' ',
  emsp: ' ',
  thinsp: ' ',
}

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

function normalizarHost(valor) {
  return String(valor ?? '').trim().toLowerCase().replace(/\.$/, '')
}

function hostSinCorchetes(valor) {
  return normalizarHost(valor).replace(/^\[|\]$/g, '')
}

/**
 * Convierte una IPv4 escrita en decimal, octal, hexadecimal o con menos de
 * cuatro partes (formas que los navegadores aceptan) en sus cuatro octetos.
 * Devuelve `null` si no es una IPv4 válida.
 */
export function parsearIPv4(host) {
  const limpio = String(host).trim().toLowerCase()
  if (!limpio) return null
  const partes = limpio.split('.')
  if (partes.length < 1 || partes.length > 4) return null
  const numeros = []
  for (const parte of partes) {
    if (!parte) return null
    let numero
    if (/^0x[0-9a-f]+$/.test(parte)) {
      numero = Number.parseInt(parte.slice(2), 16)
    } else if (/^0[0-7]+$/.test(parte)) {
      numero = Number.parseInt(parte, 8)
    } else if (/^(0|[1-9]\d*)$/.test(parte)) {
      numero = Number(parte)
    } else {
      return null
    }
    if (!Number.isFinite(numero) || numero < 0) return null
    numeros.push(numero)
  }
  const ultimo = numeros[numeros.length - 1]
  const maximoUltimo = 2 ** (8 * (5 - numeros.length)) - 1
  if (numeros.slice(0, -1).some((numero) => numero > 255)) return null
  if (ultimo > maximoUltimo) return null
  let valor = 0
  for (let i = 0; i < numeros.length - 1; i += 1) {
    valor += numeros[i] * 256 ** (3 - i)
  }
  valor += ultimo
  return [(valor >>> 24) & 255, (valor >>> 16) & 255, (valor >>> 8) & 255, valor & 255]
}

/** Convierte una IPv6 (con `::`, zona o IPv4 incrustada) en 8 grupos de 16 bits. */
export function parsearIPv6(host) {
  let texto = hostSinCorchetes(host)
  const zona = texto.indexOf('%')
  if (zona >= 0) texto = texto.slice(0, zona)
  if (!texto.includes(':')) return null
  const ultimoDosPuntos = texto.lastIndexOf(':')
  const cola = texto.slice(ultimoDosPuntos + 1)
  if (cola.includes('.')) {
    const octetos = parsearIPv4(cola)
    if (!octetos) return null
    const alto = ((octetos[0] << 8) | octetos[1]).toString(16)
    const bajo = ((octetos[2] << 8) | octetos[3]).toString(16)
    texto = `${texto.slice(0, ultimoDosPuntos + 1)}${alto}:${bajo}`
  }
  const mitades = texto.split('::')
  if (mitades.length > 2) return null
  const izquierda = mitades[0] ? mitades[0].split(':') : []
  const derecha = mitades.length === 2 && mitades[1] ? mitades[1].split(':') : []
  const grupos = (lista) => lista.filter((grupo) => grupo.length > 0)
  const izq = grupos(izquierda)
  const der = grupos(derecha)
  if (![...izq, ...der].every((grupo) => /^[0-9a-f]{1,4}$/.test(grupo))) return null
  let completa
  if (mitades.length === 1) {
    if (izq.length !== 8) return null
    completa = izq
  } else {
    const huecos = 8 - izq.length - der.length
    if (huecos < 1) return null
    completa = [...izq, ...Array(huecos).fill('0'), ...der]
  }
  return completa.map((grupo) => Number.parseInt(grupo, 16))
}

/** `true` si la IPv6 es privada, local, reservada, multicast o no válida. */
export function ipv6Bloqueada(host) {
  const g = parsearIPv6(host)
  if (!g) return true
  const [a, b, c, d, e, f] = g
  const todoCero = g.every((grupo) => grupo === 0)
  if (todoCero) return true // ::
  if (a === 0 && b === 0 && c === 0 && d === 0 && e === 0 && f === 0 && g[6] === 0 && g[7] === 1) return true // ::1
  // IPv4 mapeada ::ffff:0:0/96 o IPv4 compatible ::/96
  if (a === 0 && b === 0 && c === 0 && d === 0 && e === 0) {
    if (f === 0xffff) {
      const octetos = [g[6] >>> 8, g[6] & 255, g[7] >>> 8, g[7] & 255]
      return ipv4Bloqueada(octetos)
    }
    if (f === 0) return true // compatible (obsoleta)
  }
  if (a === 0x0064 && b === 0xff9b) return true // NAT64 64:ff9b::/96
  if (a === 0x0100 && b === 0 && c === 0 && d === 0) return true // 100::/64 descarte
  if (a === 0x2001 && b <= 0x01ff) return true // 2001::/23 protocolos especiales
  if (a === 0x2001 && b === 0x0db8) return true // documentación
  if (a === 0x2002) return true // 6to4
  if (a === 0x3fff) return true // documentación (3fff::/20)
  if ((a & 0xfe00) === 0xfc00) return true // fc00::/7 único local
  if ((a & 0xffc0) === 0xfe80) return true // fe80::/10 link-local
  if ((a & 0xffc0) === 0xfec0) return true // fec0::/10 site-local
  if ((a & 0xff00) === 0xff00) return true // ff00::/8 multicast
  // Solo se acepta unicast global 2000::/3; el resto es reservado.
  if ((a & 0xe000) !== 0x2000) return true
  return false
}

export function ipv4Bloqueada(octetos) {
  if (!Array.isArray(octetos) || octetos.length !== 4) return true
  const [a, b, c] = octetos
  if (octetos.some((parte) => !Number.isInteger(parte) || parte < 0 || parte > 255)) return true
  if (a === 0 || a === 10 || a === 127) return true
  if (a === 169 && b === 254) return true // link-local y metadatos
  if (a === 172 && b >= 16 && b <= 31) return true
  if (a === 192 && b === 168) return true
  if (a === 100 && b >= 64 && b <= 127) return true // CGNAT 100.64/10
  if (a === 192 && b === 0 && c === 0) return true // 192.0.0.0/24
  if (a === 192 && b === 0 && c === 2) return true // documentación
  if (a === 192 && b === 88 && c === 99) return true // 6to4 relay
  if (a === 198 && (b === 18 || b === 19)) return true // benchmark
  if (a === 198 && b === 51 && c === 100) return true // documentación
  if (a === 203 && b === 0 && c === 113) return true // documentación
  if (a >= 224) return true // multicast, reservado y broadcast
  return false
}

/** Comprueba una dirección ya resuelta (v4 o v6). Devuelve motivo o `null`. */
export function motivoIpBloqueada(direccion) {
  const texto = String(direccion ?? '').trim()
  if (!texto) return 'Dirección vacía'
  if (texto.includes(':')) {
    return ipv6Bloqueada(texto) ? `Dirección IPv6 privada o reservada: ${texto}` : null
  }
  const octetos = parsearIPv4(texto)
  if (!octetos) return `Dirección IP no válida: ${texto}`
  return ipv4Bloqueada(octetos) ? `Dirección IPv4 privada o reservada: ${texto}` : null
}

const HOSTS_PROHIBIDOS = new Set([
  'localhost',
  'localhost.localdomain',
  'metadata',
  'metadata.google.internal',
  'instance-data',
])

// Una entrada de lista blanca debe ser un dominio con al menos dos etiquetas.
// No se aceptan comodines, esquemas, rutas, puertos ni IP literales.
export function dominioAutorizadoValido(dominio) {
  const base = normalizarHost(dominio)
  if (!base || base.includes('*') || base.includes('/') || base.includes(':') || base.includes(' ')) return false
  if (base.startsWith('.') || base.endsWith('.') || base.includes('..')) return false
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(base)) return false
  if (base.split('.').some((etiqueta) => etiqueta.startsWith('-') || etiqueta.endsWith('-'))) return false
  return true
}

function hostCoincide(host, dominio) {
  const base = normalizarHost(dominio)
  if (!dominioAutorizadoValido(base)) return false
  return host === base || host.endsWith(`.${base}`)
}

function esLiteralIp(host) {
  if (host.includes(':')) return true
  // Solo intenta IPv4 si todos los caracteres son propios de sus formatos.
  return /^[0-9a-fx.]+$/i.test(host) && parsearIPv4(host) !== null
}

/**
 * Devuelve el motivo por el que una URL no se puede descargar, o `null` si es
 * aceptable. `permitidos` y `cdn` son listas de dominios; una lista vacía en
 * `permitidos` acepta cualquier host público por nombre DNS, pero nunca una
 * dirección IP literal. Las IP literales requieren una entrada exacta en
 * `permitidos` y además deben ser públicas.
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
  const sinCorchetes = hostSinCorchetes(host)
  const lista = Array.isArray(permitidos) ? permitidos.filter(Boolean).map(normalizarHost) : []
  const listaCdn = Array.isArray(cdn) ? cdn.filter(Boolean).map(normalizarHost) : []

  if (esLiteralIp(host)) {
    if (host.includes(':')) {
      if (ipv6Bloqueada(sinCorchetes)) {
        return `Dirección IPv6 privada, reservada o no válida: ${host}`
      }
    } else {
      const octetos = parsearIPv4(host)
      if (!octetos || ipv4Bloqueada(octetos)) {
        return `Dirección IP privada, reservada o de metadatos: ${host}`
      }
    }
    // Una IP literal solo se acepta si está escrita de forma exacta en la
    // lista blanca. No vale que pertenezca a un dominio autorizado.
    const autorizada = [...lista, ...listaCdn].some((entrada) => hostSinCorchetes(entrada) === sinCorchetes)
    if (!autorizada) {
      return `Dirección IP literal no autorizada: ${host}`
    }
    return null
  }

  if (lista.length > 0) {
    const autorizados = [...lista, ...listaCdn]
    if (!autorizados.some((dominio) => hostCoincide(host, dominio))) {
      return `Dominio no autorizado para esta fuente: ${host}`
    }
  }
  return null
}

async function resolverDnsReal(host) {
  return dns.lookup(host, { all: true, verbatim: true })
}

function direccionesDe(resueltas) {
  if (!resueltas) return []
  const lista = Array.isArray(resueltas) ? resueltas : [resueltas]
  return lista
    .map((entrada) => (typeof entrada === 'string' ? entrada : entrada?.address))
    .filter((direccion) => typeof direccion === 'string' && direccion.length > 0)
}

async function comprobarDns(host, resolver) {
  if (!resolver) return null
  const limpio = hostSinCorchetes(host)
  if (esLiteralIp(limpio)) return null
  let resueltas
  try {
    resueltas = await resolver(limpio)
  } catch (error) {
    return { motivo: `No se ha podido resolver el DNS de ${host}: ${error?.message ?? error}`, codigo: 'dns' }
  }
  const direcciones = direccionesDe(resueltas)
  if (direcciones.length === 0) {
    return { motivo: `El DNS de ${host} no ha devuelto direcciones`, codigo: 'dns' }
  }
  for (const direccion of direcciones) {
    const bloqueo = motivoIpBloqueada(direccion)
    if (bloqueo) {
      return { motivo: `El DNS de ${host} resuelve a una dirección no permitida (${bloqueo})`, codigo: 'rechazado' }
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

function decodificarBytes(bytes, tipoContenido) {
  let charset = null
  const enCabecera = /charset\s*=\s*["']?([\w-]+)/i.exec(tipoContenido ?? '')
  if (enCabecera) charset = enCabecera[1]
  if (!charset) {
    const muestra = new TextDecoder('latin1').decode(bytes.slice(0, 4096))
    const enMeta = /<meta[^>]+charset\s*=\s*["']?([\w-]+)/i.exec(muestra)
    if (enMeta) charset = enMeta[1]
  }
  try {
    return new TextDecoder(charset || 'utf-8').decode(bytes)
  } catch {
    return new TextDecoder('utf-8').decode(bytes)
  }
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
    resolverDns = null,
    politica = null,
    registrarRechazo = null,
    maximoBytes = null,
  } = {}
) {
  const maximo = maximoBytes ?? (tipo === 'binario' ? MAXIMO_PDF : MAXIMO_HTML)
  const resolver = resolverDns ?? (fetchImpl === fetch ? resolverDnsReal : null)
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
        const host = new URL(actual).hostname
        const dnsFallido = await comprobarDns(host, resolver)
        if (dnsFallido) {
          registrarRechazo?.({ url: actual, motivo: dnsFallido.motivo })
          throw new ErrorDescarga(dnsFallido.motivo, { url: actual, codigo: dnsFallido.codigo })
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
        cuerpo: tipo === 'binario' ? bytes : decodificarBytes(bytes, tipoContenido),
        bytes,
        tipo: tipoContenido,
        estado: respuesta.status,
        urlFinal: respuesta.url || actual,
        etag: respuesta.headers.get('etag'),
        ultimaModificacion: respuesta.headers.get('last-modified'),
      }
    } catch (error) {
      // Un rechazo de seguridad o DNS no válido no se reintenta.
      if (error instanceof ErrorDescarga && (error.codigo === 'rechazado' || error.codigo === 'dns')) throw error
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

export function decodificarEntidades(texto) {
  return String(texto ?? '')
    .replace(/&([a-zA-Z][a-zA-Z0-9]*);/g, (coincidencia, nombre) => ENTIDADES[nombre] ?? coincidencia)
    .replace(/&#x([0-9a-fA-F]+);/g, (_, codigo) => {
      const numero = Number.parseInt(codigo, 16)
      return Number.isFinite(numero) ? String.fromCodePoint(numero) : _
    })
    .replace(/&#(\d+);/g, (_, codigo) => {
      const numero = Number(codigo)
      return Number.isFinite(numero) ? String.fromCodePoint(numero) : _
    })
}

export function textoPlano(html) {
  const sinEtiquetas = String(html ?? '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
  return decodificarEntidades(sinEtiquetas)
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function tituloHtml(html) {
  const coincidencia = String(html ?? '').match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  return coincidencia ? textoPlano(coincidencia[1]).slice(0, 200) : ''
}
