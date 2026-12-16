// Proveedores de IA con interfaz común.
//
// Reglas:
// - Desactivado por defecto. Sin configuración no hay ninguna llamada.
// - La clave solo se lee del entorno del proceso; nunca del frontend ni del
//   repositorio, y nunca se escribe en un informe, en un error o en el panel.
// - Validación estricta de la URL base: OpenAI solo api.openai.com; los
//   proveedores compatibles exigen https y un nombre público (sin IP literal,
//   sin localhost ni dominios internos); el modo local solo acepta loopback.
// - Se bloquean las redirecciones (no se reenvía la clave a otro destino) y se
//   comprueba el DNS resuelto antes de cada petición cuando se usa red real.
//   Límite conocido: entre la resolución DNS y la conexión queda una ventana
//   teórica de DNS rebinding porque `fetch` no permite fijar la IP resuelta.
// - Límites por ejecución: peticiones, tokens por respuesta, tokens totales,
//   tamaño de respuesta y tiempo de espera.
import { promises as dns } from 'node:dns'
import { leerJson } from '../lib/archivos.mjs'
import { ipv6Bloqueada, motivoIpBloqueada, parsearIPv4, parsearIPv6 } from '../lib/red.mjs'

export const VARIABLES = {
  proveedor: 'NAUTEMA_IA_PROVEEDOR',
  baseUrl: 'NAUTEMA_IA_BASE_URL',
  modelo: 'NAUTEMA_IA_MODELO',
  clave: 'NAUTEMA_IA_CLAVE',
  timeoutMs: 'NAUTEMA_IA_TIMEOUT_MS',
  maxTokens: 'NAUTEMA_IA_MAX_TOKENS',
  maxTokensTotales: 'NAUTEMA_IA_MAX_TOKENS_TOTALES',
  maxPeticiones: 'NAUTEMA_IA_MAX_PETICIONES',
  maxRespuestaBytes: 'NAUTEMA_IA_MAX_RESPUESTA_BYTES',
  temperatura: 'NAUTEMA_IA_TEMPERATURA',
}

export const PROVEEDORES = {
  openai: { nombre: 'OpenAI', baseUrl: 'https://api.openai.com/v1', modelo: 'gpt-4o-mini' },
  compatible: { nombre: 'Compatible con OpenAI', baseUrl: null, modelo: null },
  local: { nombre: 'Ejecución local', baseUrl: 'http://127.0.0.1:11434/v1', modelo: null },
}

export class ErrorIA extends Error {
  constructor(mensaje, { codigo = 'ia', reintentable = false } = {}) {
    super(mensaje)
    this.name = 'ErrorIA'
    this.codigo = codigo
    this.reintentable = reintentable
  }
}

function normalizarHost(host) {
  return String(host ?? '').trim().toLowerCase().replace(/\.$/, '')
}

function sinCorchetes(host) {
  return normalizarHost(host).replace(/^\[|\]$/g, '')
}

function esLiteralIp(host) {
  const limpio = sinCorchetes(host)
  if (limpio.includes(':')) return true
  return /^[0-9a-fx.]+$/i.test(limpio) && parsearIPv4(limpio) !== null
}

function esLoopback(host) {
  const limpio = sinCorchetes(host)
  if (limpio === 'localhost') return true
  if (limpio.includes(':')) {
    const grupos = parsearIPv6(limpio)
    return Boolean(grupos && grupos.slice(0, 7).every((grupo) => grupo === 0) && grupos[7] === 1)
  }
  const octetos = parsearIPv4(limpio)
  return Boolean(octetos && octetos[0] === 127)
}

const HOSTS_INTERNOS = new Set(['localhost', 'localhost.localdomain', 'metadata', 'metadata.google.internal', 'instance-data'])

/**
 * Devuelve el motivo por el que una URL base no se puede usar, o `null`.
 * No se aceptan credenciales, query, fragmento ni caracteres de control.
 */
export function motivoBaseUrlInvalida(proveedor, baseUrl) {
  const texto = String(baseUrl ?? '').trim()
  if (!texto) return 'falta la URL base del proveedor'
  if (/[\s\u0000-\u001f\u007f]/.test(texto)) return 'la URL base contiene espacios o caracteres de control'
  let url
  try {
    url = new URL(texto)
  } catch {
    return 'la URL base no es una URL válida'
  }
  if (url.username || url.password) return 'la URL base no puede llevar credenciales incrustadas'
  if (url.search || url.hash) return 'la URL base no puede llevar parámetros ni fragmento'
  if (proveedor === 'openai') {
    if (url.protocol !== 'https:') return 'OpenAI exige https en la URL base'
    if (normalizarHost(url.hostname) !== 'api.openai.com') return 'el proveedor openai solo permite api.openai.com'
    if (url.port && url.port !== '443') return 'el proveedor openai no permite un puerto no estándar'
    return null
  }
  if (proveedor === 'local') {
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return 'el proveedor local exige http o https'
    if (!esLoopback(url.hostname)) return 'el proveedor local solo permite direcciones de loopback (localhost, 127.0.0.1 o ::1)'
    return null
  }
  if (proveedor === 'compatible') {
    if (url.protocol !== 'https:') return 'un proveedor compatible debe usar https en la URL base'
    const host = normalizarHost(url.hostname)
    if (!host || !host.includes('.')) return 'la URL base debe usar un nombre de dominio completo'
    if (HOSTS_INTERNOS.has(host) || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) {
      return `el proveedor compatible no puede apuntar a un host interno (${host})`
    }
    if (esLiteralIp(host)) {
      return 'el proveedor compatible no admite direcciones IP literales en la URL base'
    }
    return null
  }
  return `proveedor desconocido: ${proveedor}`
}

function enteroPositivo(valor, defecto, { min = 1, max = Number.MAX_SAFE_INTEGER } = {}) {
  if (valor === undefined || valor === null || String(valor).trim() === '') return { ok: true, valor: defecto }
  const numero = Number(valor)
  if (!Number.isFinite(numero) || !Number.isInteger(numero) || numero < min || numero > max) {
    return { ok: false }
  }
  return { ok: true, valor: numero }
}

function numeroPositivo(valor, defecto, { min = 0, max = Number.MAX_SAFE_INTEGER } = {}) {
  if (valor === undefined || valor === null || String(valor).trim() === '') return { ok: true, valor: defecto }
  const numero = Number(valor)
  if (!Number.isFinite(numero) || numero < min || numero > max) return { ok: false }
  return { ok: true, valor: numero }
}

// Una configuración vacía significa «IA desactivada», no «error».
export function leerConfiguracion(env = process.env) {
  const proveedor = String(env[VARIABLES.proveedor] ?? '').trim().toLowerCase()
  if (!proveedor) {
    return { disponible: false, motivo: 'sin proveedor configurado', proveedor: null }
  }
  if (!PROVEEDORES[proveedor]) {
    return { disponible: false, motivo: `proveedor desconocido: ${proveedor}`, proveedor }
  }
  const baseUrl = String(env[VARIABLES.baseUrl] ?? '').trim() || PROVEEDORES[proveedor].baseUrl || ''
  const modelo = String(env[VARIABLES.modelo] ?? '').trim() || PROVEEDORES[proveedor].modelo || ''
  const clave = typeof env[VARIABLES.clave] === 'string' ? env[VARIABLES.clave] : ''

  if (!baseUrl) return { disponible: false, motivo: 'falta la URL base del proveedor', proveedor }
  const baseInvalida = motivoBaseUrlInvalida(proveedor, baseUrl)
  if (baseInvalida) return { disponible: false, motivo: `URL base no permitida: ${baseInvalida}`, proveedor }
  if (!modelo) return { disponible: false, motivo: 'falta el modelo', proveedor }
  if (proveedor !== 'local' && !clave) {
    return { disponible: false, motivo: 'falta la clave del proveedor', proveedor }
  }

  const limites = {
    timeoutMs: enteroPositivo(env[VARIABLES.timeoutMs], 45_000, { min: 100, max: 300_000 }),
    maxTokens: enteroPositivo(env[VARIABLES.maxTokens], 1_200, { min: 1, max: 64_000 }),
    maxTokensTotales: enteroPositivo(env[VARIABLES.maxTokensTotales], 20_000, { min: 1, max: 2_000_000 }),
    maxPeticiones: enteroPositivo(env[VARIABLES.maxPeticiones], 20, { min: 1, max: 1_000 }),
    maxRespuestaBytes: enteroPositivo(env[VARIABLES.maxRespuestaBytes], 200_000, { min: 256, max: 10_000_000 }),
    temperatura: numeroPositivo(env[VARIABLES.temperatura], 0.2, { min: 0, max: 2 }),
  }
  for (const [nombre, resultado] of Object.entries(limites)) {
    if (!resultado.ok) return { disponible: false, motivo: `límite no válido: ${nombre}`, proveedor }
  }

  return {
    disponible: true,
    motivo: null,
    proveedor,
    baseUrl: baseUrl.replace(/\/+$/, ''),
    modelo,
    clave,
    timeoutMs: limites.timeoutMs.valor,
    maxTokens: limites.maxTokens.valor,
    maxTokensTotales: limites.maxTokensTotales.valor,
    maxPeticiones: limites.maxPeticiones.valor,
    maxRespuestaBytes: limites.maxRespuestaBytes.valor,
    temperatura: limites.temperatura.valor,
  }
}

// Estado que se puede publicar en el panel: nunca incluye la clave.
export function estadoPublico(configuracion) {
  let host = null
  try {
    host = configuracion?.disponible && configuracion.baseUrl ? new URL(configuracion.baseUrl).host : null
  } catch {
    host = null
  }
  return {
    disponible: Boolean(configuracion?.disponible),
    proveedor: configuracion?.proveedor ?? null,
    modelo: configuracion?.modelo ?? null,
    urlBaseHost: host,
    motivo: configuracion?.motivo ?? null,
    limites: configuracion?.disponible
      ? {
          maxPeticiones: configuracion.maxPeticiones,
          maxTokens: configuracion.maxTokens,
          maxTokensTotales: configuracion.maxTokensTotales,
          maxRespuestaBytes: configuracion.maxRespuestaBytes,
          timeoutMs: configuracion.timeoutMs,
        }
      : null,
  }
}

async function resolverDnsReal(host) {
  return dns.lookup(host, { all: true, verbatim: true })
}

async function comprobarDnsBase(urlBase, resolver) {
  if (!resolver) return null
  const host = sinCorchetes(urlBase.hostname)
  if (!host || esLiteralIp(host) || esLoopback(host)) return null
  let resueltas
  try {
    resueltas = await resolver(host)
  } catch (error) {
    return `No se ha podido resolver el DNS de ${host}: ${error?.message ?? error}`
  }
  const lista = Array.isArray(resueltas) ? resueltas : [resueltas]
  for (const entrada of lista) {
    const direccion = typeof entrada === 'string' ? entrada : entrada?.address
    if (typeof direccion !== 'string' || direccion.length === 0) continue
    const bloqueo = motivoIpBloqueada(direccion)
    if (bloqueo) return `La URL base resuelve a una dirección no permitida (${bloqueo})`
  }
  return null
}

/**
 * Cliente mínimo para la API de chat completions compatible con OpenAI.
 * Devuelve texto, nunca objetos sin validar. No reenvía claves fuera de la
 * URL base configurada: `redirect: 'error'` y comprobación del origen final.
 */
export function crearCliente(configuracion, { fetchImpl = fetch, resolverDns = null } = {}) {
  if (!configuracion?.disponible) {
    throw new ErrorIA(configuracion?.motivo ?? 'IA desactivada', { codigo: 'desactivada' })
  }
  const baseOriginal = String(configuracion.baseUrl ?? '').replace(/\/+$/, '')
  const motivo = motivoBaseUrlInvalida(configuracion.proveedor, baseOriginal)
  if (motivo) {
    throw new ErrorIA(`URL base no permitida: ${motivo}`, { codigo: 'base-url' })
  }
  const baseUrl = new URL(baseOriginal)
  const resolver = resolverDns ?? (fetchImpl === fetch ? resolverDnsReal : null)
  let peticiones = 0
  let detenido = false
  const consumo = {
    peticiones: 0,
    tokensEntrada: 0,
    tokensSalida: 0,
    tokensTotales: 0,
    errores: 0,
  }

  const actualizarConsumo = () => {
    consumo.peticiones = peticiones
    consumo.tokensTotales = consumo.tokensEntrada + consumo.tokensSalida
  }

  async function completar({ sistema, usuario, maxTokens = configuracion.maxTokens, temperatura = configuracion.temperatura }) {
    if (detenido) {
      throw new ErrorIA('El cliente de IA está detenido por un límite o un fallo de autorización', { codigo: 'cuota' })
    }
    if (peticiones >= configuracion.maxPeticiones) {
      throw new ErrorIA('Cuota de peticiones agotada en esta ejecución', { codigo: 'cuota' })
    }
    const tokensPedidos = Number(maxTokens)
    if (!Number.isFinite(tokensPedidos) || tokensPedidos < 1) {
      throw new ErrorIA('Límite de tokens no válido', { codigo: 'configuracion' })
    }
    const restantes = configuracion.maxTokensTotales - consumo.tokensTotales
    if (restantes <= 0) {
      detenido = true
      throw new ErrorIA('Límite global de tokens agotado en esta ejecución', { codigo: 'tokens' })
    }
    const maxTokensEfectivo = Math.min(Math.floor(tokensPedidos), restantes)

    const bloqueoDns = await comprobarDnsBase(baseUrl, resolver)
    if (bloqueoDns) {
      consumo.errores += 1
      actualizarConsumo()
      throw new ErrorIA(bloqueoDns, { codigo: 'base-url' })
    }

    peticiones += 1
    actualizarConsumo()
    const destino = `${baseUrl.href.replace(/\/+$/, '')}/chat/completions`
    let respuesta
    try {
      respuesta = await fetchImpl(destino, {
        method: 'POST',
        redirect: 'error',
        signal: AbortSignal.timeout(configuracion.timeoutMs),
        headers: {
          'content-type': 'application/json',
          ...(configuracion.clave ? { authorization: `Bearer ${configuracion.clave}` } : {}),
        },
        body: JSON.stringify({
          model: configuracion.modelo,
          temperature: temperatura,
          max_tokens: maxTokensEfectivo,
          messages: [
            { role: 'system', content: sistema },
            { role: 'user', content: usuario },
          ],
        }),
      })
    } catch (error) {
      consumo.errores += 1
      actualizarConsumo()
      if (error?.name === 'TimeoutError' || error?.name === 'AbortError') {
        throw new ErrorIA('El proveedor no ha respondido a tiempo', { codigo: 'tiempo', reintentable: true })
      }
      throw new ErrorIA(`Fallo de red con el proveedor: ${error?.message ?? error}`, { codigo: 'red', reintentable: true })
    }

    if (respuesta.status === 401 || respuesta.status === 403) {
      consumo.errores += 1
      actualizarConsumo()
      detenido = true
      throw new ErrorIA('La clave del proveedor no es válida', { codigo: 'clave' })
    }
    if (respuesta.status === 429) {
      consumo.errores += 1
      actualizarConsumo()
      throw new ErrorIA('Cuota agotada en el proveedor', { codigo: 'cuota', reintentable: true })
    }
    if (!respuesta.ok) {
      consumo.errores += 1
      actualizarConsumo()
      throw new ErrorIA(`El proveedor ha respondido HTTP ${respuesta.status}`, {
        codigo: 'http',
        reintentable: respuesta.status >= 500,
      })
    }

    // Defensa extra por si el entorno ignora `redirect: 'error'`.
    if (respuesta.redirected === true) {
      consumo.errores += 1
      actualizarConsumo()
      throw new ErrorIA('El proveedor ha intentado redirigir la petición; se bloquea para no filtrar la clave', {
        codigo: 'redireccion',
      })
    }
    if (typeof respuesta.url === 'string' && respuesta.url) {
      try {
        if (new URL(respuesta.url).origin !== baseUrl.origin) {
          consumo.errores += 1
          actualizarConsumo()
          throw new ErrorIA('La respuesta procede de un origen distinto al configurado; se descarta', {
            codigo: 'redireccion',
          })
        }
      } catch (error) {
        if (error instanceof ErrorIA) throw error
      }
    }

    const declarado = Number(respuesta.headers?.get?.('content-length') ?? NaN)
    if (Number.isFinite(declarado) && declarado > configuracion.maxRespuestaBytes) {
      consumo.errores += 1
      actualizarConsumo()
      throw new ErrorIA('La respuesta del proveedor supera el tamaño máximo permitido', { codigo: 'tamano' })
    }

    let datos
    try {
      if (typeof respuesta.text === 'function') {
        const crudo = await respuesta.text()
        if (new TextEncoder().encode(crudo).byteLength > configuracion.maxRespuestaBytes) {
          throw new ErrorIA('La respuesta del proveedor supera el tamaño máximo permitido', { codigo: 'tamano' })
        }
        datos = JSON.parse(crudo)
      } else if (typeof respuesta.json === 'function') {
        datos = await respuesta.json()
        const bytes = new TextEncoder().encode(JSON.stringify(datos ?? null)).byteLength
        if (bytes > configuracion.maxRespuestaBytes) {
          throw new ErrorIA('La respuesta del proveedor supera el tamaño máximo permitido', { codigo: 'tamano' })
        }
      } else {
        throw new ErrorIA('La respuesta del proveedor no se puede leer', { codigo: 'formato' })
      }
    } catch (error) {
      consumo.errores += 1
      actualizarConsumo()
      if (error instanceof ErrorIA) throw error
      throw new ErrorIA('La respuesta del proveedor no es JSON', { codigo: 'formato' })
    }
    const texto = datos?.choices?.[0]?.message?.content
    if (typeof texto !== 'string' || texto.trim().length === 0) {
      consumo.errores += 1
      actualizarConsumo()
      throw new ErrorIA('La respuesta no contiene texto', { codigo: 'formato' })
    }

    consumo.tokensEntrada += Math.max(0, Number(datos?.usage?.prompt_tokens ?? 0))
    consumo.tokensSalida += Math.max(0, Number(datos?.usage?.completion_tokens ?? 0))
    if (consumo.tokensEntrada + consumo.tokensSalida > configuracion.maxTokensTotales) {
      consumo.errores += 1
      actualizarConsumo()
      detenido = true
      throw new ErrorIA('Límite global de tokens superado; se detiene la IA en esta ejecución', { codigo: 'tokens' })
    }
    actualizarConsumo()
    return {
      texto,
      modelo: datos.model ?? configuracion.modelo,
      consumo: { ...consumo },
    }
  }

  const { clave: _clave, ...publica } = configuracion
  return { completar, consumo, configuracion: publica }
}

// Registro de proveedores con sus límites conocidos. Los límites de precio son
// orientativos y deben confirmarse con el proveedor antes de confiar en ellos.
export async function cargarRegistroProveedores() {
  return leerJson('normativa/conocimiento/proveedores-ia.json', { version: 1, proveedores: [] })
}
