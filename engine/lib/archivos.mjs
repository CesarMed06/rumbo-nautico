// Utilidades de archivos y huellas para el motor. Sin dependencias.
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..', '..')

export function ruta(relativa) {
  return join(RAIZ, relativa)
}

export function huella(texto, longitud = 16) {
  return createHash('sha256').update(texto).digest('hex').slice(0, longitud)
}

export async function leerJson(relativa, porDefecto = null, lector = readFile) {
  try {
    const bruto = await lector(ruta(relativa), 'utf8')
    return JSON.parse(bruto)
  } catch {
    return porDefecto
  }
}

export async function escribirJson(relativa, datos) {
  const destino = ruta(relativa)
  await mkdir(dirname(destino), { recursive: true })
  await writeFile(destino, JSON.stringify(datos, null, 2) + '\n')
}

export async function escribirTexto(relativa, texto) {
  const destino = ruta(relativa)
  await mkdir(dirname(destino), { recursive: true })
  await writeFile(destino, texto)
}

export function hoyIso() {
  return new Date().toISOString().slice(0, 10)
}
