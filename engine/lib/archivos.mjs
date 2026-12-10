// Utilidades de archivos y huellas para el motor. Sin dependencias.
import { createHash } from 'node:crypto'
import { copyFile, mkdir, open, readFile, rename, stat, unlink, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

export class ErrorIntegridad extends Error {
  constructor(mensaje, { archivo = null, causa = null, copia = null } = {}) {
    super(mensaje)
    this.name = 'ErrorIntegridad'
    this.archivo = archivo
    this.causa = causa
    this.copia = copia
  }
}

export function ruta(relativa) {
  return join(RAIZ, relativa)
}

export function huella(texto, longitud = 16) {
  return createHash('sha256').update(texto).digest('hex').slice(0, longitud)
}

async function conservarCorrupto(relativa, bruto) {
  const copia = `${relativa}.corrupto-${Date.now()}`
  try {
    await writeFile(ruta(copia), bruto)
    return copia
  } catch {
    return null
  }
}

// Lee un JSON. Un archivo ausente usa el valor por defecto; un archivo dañado
// NUNCA se convierte en vacío: se conserva una copia y se lanza un error para
// que el motor se detenga en lugar de publicar con datos perdidos.
export async function leerJson(relativa, porDefecto = null, lector = readFile) {
  let bruto
  try {
    bruto = await lector(ruta(relativa), 'utf8')
  } catch (error) {
    if (error?.code === 'ENOENT') return porDefecto
    throw new ErrorIntegridad(`No se ha podido leer ${relativa}: ${error?.message ?? error}`, {
      archivo: relativa,
      causa: error,
    })
  }
  try {
    return JSON.parse(bruto)
  } catch (error) {
    const copia = await conservarCorrupto(relativa, bruto)
    throw new ErrorIntegridad(
      `El archivo ${relativa} está dañado. Se conserva una copia en ${copia ?? 'el mismo archivo'}.`,
      { archivo: relativa, causa: error, copia }
    )
  }
}

// Lee y valida esquema y versión. Un archivo ausente sigue usando el valor por
// defecto; una versión distinta o una estructura inválida detiene el motor.
export async function leerJsonValidado(relativa, porDefecto, { version = null, validar = null } = {}) {
  const datos = await leerJson(relativa, porDefecto)
  if (datos === porDefecto) return datos
  if (!datos || typeof datos !== 'object') {
    throw new ErrorIntegridad(`El archivo ${relativa} no contiene un objeto válido.`, { archivo: relativa })
  }
  if (version !== null && datos.version !== version) {
    throw new ErrorIntegridad(
      `El archivo ${relativa} tiene versión ${datos.version ?? 'desconocida'}; se esperaba ${version}.`,
      { archivo: relativa }
    )
  }
  if (validar && !validar(datos)) {
    throw new ErrorIntegridad(`El archivo ${relativa} no cumple el esquema esperado.`, { archivo: relativa })
  }
  return datos
}

// Escritura atómica: temporal en el mismo directorio, validación del JSON,
// copia de seguridad del anterior y sustitución con rename.
export async function escribirJson(relativa, datos) {
  const destino = ruta(relativa)
  const temporal = `${destino}.tmp-${process.pid}-${Date.now()}`
  const texto = JSON.stringify(datos, null, 2) + '\n'
  JSON.parse(texto)
  await mkdir(dirname(destino), { recursive: true })
  const manejador = await open(temporal, 'w')
  try {
    await manejador.writeFile(texto, 'utf8')
    await manejador.sync()
  } finally {
    await manejador.close()
  }
  try {
    await copyFile(destino, `${destino}.bak`)
  } catch (error) {
    if (error?.code !== 'ENOENT') {
      await unlink(temporal).catch(() => {})
      throw error
    }
  }
  try {
    await rename(temporal, destino)
  } catch (error) {
    await unlink(temporal).catch(() => {})
    throw error
  }
}

export async function escribirTexto(relativa, texto) {
  const destino = ruta(relativa)
  const temporal = `${destino}.tmp-${process.pid}-${Date.now()}`
  await mkdir(dirname(destino), { recursive: true })
  const manejador = await open(temporal, 'w')
  try {
    await manejador.writeFile(texto, 'utf8')
    await manejador.sync()
  } finally {
    await manejador.close()
  }
  await rename(temporal, destino)
}

export function hoyIso() {
  return new Date().toISOString().slice(0, 10)
}

/**
 * Bloqueo entre procesos. Crea un archivo con O_EXCL; si ya existe espera y,
 * pasado el plazo, falla. Un bloqueo más antiguo que `caducidadMs` se
 * considera abandonado y se retira una sola vez.
 */
export async function conBloqueo(
  nombre,
  tarea,
  { tiempoMaxMs = 20_000, caducidadMs = 10 * 60 * 1000, esperaMs = 150 } = {}
) {
  const destino = ruta(`.motor/${nombre}.lock`)
  await mkdir(dirname(destino), { recursive: true })
  const inicio = Date.now()
  let adquirido = false
  while (!adquirido) {
    try {
      const manejador = await open(destino, 'wx')
      await manejador.writeFile(JSON.stringify({ pid: process.pid, desde: new Date().toISOString() }))
      await manejador.close()
      adquirido = true
    } catch (error) {
      if (error?.code !== 'EEXIST') throw error
      try {
        const informacion = await stat(destino)
        if (Date.now() - informacion.mtimeMs > caducidadMs) {
          await unlink(destino)
          continue
        }
      } catch {
        continue
      }
      if (Date.now() - inicio > tiempoMaxMs) {
        throw new ErrorIntegridad(`Otro proceso mantiene el bloqueo ${nombre}.`, { archivo: destino })
      }
      await new Promise((resolver) => setTimeout(resolver, esperaMs))
    }
  }
  try {
    return await tarea()
  } finally {
    await unlink(destino).catch(() => {})
  }
}
