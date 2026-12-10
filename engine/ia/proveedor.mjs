// Proveedores de IA con interfaz común.
//
// Reglas:
// - Desactivado por defecto. Sin configuración no hay ninguna llamada.
// - La clave solo se lee del entorno del proceso; nunca del frontend ni del
//   repositorio, y nunca se escribe en un informe.
// - Cualquier proveedor compatible con la API de OpenAI sirve: se configura la
//   URL base, el modelo y la clave.
// - Hay límites de tiempo, de tokens y de peticiones por ejecución.
import { leerJson } from '../lib/archivos.mjs'

export const VARIABLES = {
  proveedor: 'NAUTEMA_IA_PROVEEDOR',
  baseUrl: 'NAUTEMA_IA_BASE_URL',
  modelo: 'NAUTEMA_IA_MODELO',
  clave: 'NAUTEMA_IA_CLAVE',
  timeoutMs: 'NAUTEMA_IA_TIMEOUT_MS',
  maxTokens: 'NAUTEMA_IA_MAX_TOKENS',
  maxPeticiones: 'NAUTEMA_IA_MAX_PETICIONES',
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

// Una configuración vacía significa «IA desactivada», no «error».
export function leerConfiguracion(env = process.env) {
  const proveedor = String(env[VARIABLES.proveedor] ?? '').trim().toLowerCase()
  if (!proveedor) {
    return { disponible: false, motivo: 'sin proveedor configurado', proveedor: null }
  }
  if (!PROVEEDORES[proveedor]) {
    return { disponible: false, motivo: `proveedor desconocido: ${proveedor}`, proveedor }
  }
  const baseUrl = String(env[VARIABLES.baseUrl] ?? '').trim() || PROVEEDORES[proveedor].baseUrl
  const modelo = String(env[VARIABLES.modelo] ?? '').trim() || PROVEEDORES[proveedor].modelo
  const clave = typeof env[VARIABLES.clave] === 'string' ? env[VARIABLES.clave] : ''

  if (!baseUrl) return { disponible: false, motivo: 'falta la URL base del proveedor', proveedor }
  if (!modelo) return { disponible: false, motivo: 'falta el modelo', proveedor }
  if (proveedor !== 'local' && !clave) {
    return { disponible: false, motivo: 'falta la clave del proveedor', proveedor }
  }

  return {
    disponible: true,
    motivo: null,
    proveedor,
    baseUrl: baseUrl.replace(/\/$/, ''),
    modelo,
    clave,
    timeoutMs: Number(env[VARIABLES.timeoutMs] ?? 45_000),
    maxTokens: Number(env[VARIABLES.maxTokens] ?? 1_200),
    maxPeticiones: Number(env[VARIABLES.maxPeticiones] ?? 20),
    temperatura: Number(env[VARIABLES.temperatura] ?? 0.2),
  }
}

// Estado que se puede publicar en el panel: nunca incluye la clave.
export function estadoPublico(configuracion) {
  return {
    disponible: Boolean(configuracion?.disponible),
    proveedor: configuracion?.proveedor ?? null,
    modelo: configuracion?.modelo ?? null,
    motivo: configuracion?.motivo ?? null,
    limites: configuracion?.disponible
      ? {
          maxTokens: configuracion.maxTokens,
          maxPeticiones: configuracion.maxPeticiones,
          timeoutMs: configuracion.timeoutMs,
        }
      : null,
  }
}

/**
 * Cliente mínimo para la API de chat completions compatible con OpenAI.
 * Devuelve texto, nunca objetos sin validar.
 */
export function crearCliente(configuracion, { fetchImpl = fetch, dormir = null } = {}) {
  if (!configuracion?.disponible) {
    throw new ErrorIA(configuracion?.motivo ?? 'IA desactivada', { codigo: 'desactivada' })
  }
  let peticiones = 0
  const consumo = { peticiones: 0, tokensEntrada: 0, tokensSalida: 0, errores: 0 }

  const consumir = (uso) => {
    consumo.peticiones = peticiones
    consumo.tokensEntrada += Number(uso?.prompt_tokens ?? 0)
    consumo.tokensSalida += Number(uso?.completion_tokens ?? 0)
  }

  async function completar({ sistema, usuario, maxTokens = configuracion.maxTokens, temperatura = configuracion.temperatura }) {
    if (peticiones >= configuracion.maxPeticiones) {
      throw new ErrorIA('Cuota de peticiones agotada en esta ejecución', { codigo: 'cuota' })
    }
    peticiones += 1
    let respuesta
    try {
      respuesta = await fetchImpl(`${configuracion.baseUrl}/chat/completions`, {
        method: 'POST',
        signal: AbortSignal.timeout(configuracion.timeoutMs),
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${configuracion.clave}`,
        },
        body: JSON.stringify({
          model: configuracion.modelo,
          temperature: temperatura,
          max_tokens: maxTokens,
          messages: [
            { role: 'system', content: sistema },
            { role: 'user', content: usuario },
          ],
        }),
      })
    } catch (error) {
      consumo.errores += 1
      if (error?.name === 'TimeoutError' || error?.name === 'AbortError') {
        throw new ErrorIA('El proveedor no ha respondido a tiempo', { codigo: 'tiempo', reintentable: true })
      }
      throw new ErrorIA(`Fallo de red con el proveedor: ${error?.message ?? error}`, { codigo: 'red', reintentable: true })
    }

    if (respuesta.status === 401 || respuesta.status === 403) {
      consumo.errores += 1
      throw new ErrorIA('La clave del proveedor no es válida', { codigo: 'clave' })
    }
    if (respuesta.status === 429) {
      consumo.errores += 1
      throw new ErrorIA('Cuota agotada en el proveedor', { codigo: 'cuota', reintentable: true })
    }
    if (!respuesta.ok) {
      consumo.errores += 1
      throw new ErrorIA(`El proveedor ha respondido HTTP ${respuesta.status}`, {
        codigo: 'http',
        reintentable: respuesta.status >= 500,
      })
    }

    let datos
    try {
      datos = await respuesta.json()
    } catch {
      consumo.errores += 1
      throw new ErrorIA('La respuesta del proveedor no es JSON', { codigo: 'formato' })
    }
    const texto = datos?.choices?.[0]?.message?.content
    if (typeof texto !== 'string' || texto.trim().length === 0) {
      consumo.errores += 1
      throw new ErrorIA('La respuesta no contiene texto', { codigo: 'formato' })
    }
    consumir(datos.usage)
    return { texto, modelo: datos.model ?? configuracion.modelo, consumo: { ...consumo } }
  }

  return { completar, consumo, configuracion: { ...configuracion, clave: undefined } }
}

// Registro de proveedores con sus límites conocidos. Los límites de precio son
// orientativos y deben confirmarse con el proveedor antes de confiar en ellos.
export async function cargarRegistroProveedores() {
  return leerJson('normativa/conocimiento/proveedores-ia.json', { version: 1, proveedores: [] })
}
