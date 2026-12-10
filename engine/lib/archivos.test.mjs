import { readdir, readFile, unlink, utimes, writeFile } from 'node:fs/promises'
import { afterEach, describe, expect, it } from 'vitest'
import {
  conBloqueo,
  ErrorIntegridad,
  escribirJson,
  leerJson,
  leerJsonValidado,
  ruta,
} from './archivos.mjs'

const BASE = 'revision/auditoria/pruebas-integridad'
const ARCHIVO = `${BASE}/datos.json`

async function limpiar() {
  try {
    for (const nombre of await readdir(ruta(BASE))) {
      if (nombre.startsWith('datos.json') || nombre.endsWith('.lock')) {
        await unlink(ruta(`${BASE}/${nombre}`)).catch(() => {})
      }
    }
  } catch {
    // La carpeta puede no existir todavía.
  }
}

afterEach(limpiar)

describe('integridad de archivos', () => {
  it('devuelve el valor por defecto solo si el archivo no existe', async () => {
    expect(await leerJson(`${BASE}/no-existe.json`, { version: 1 })).toEqual({ version: 1 })
  })

  it('falla de forma explícita con un JSON dañado y conserva una copia', async () => {
    await escribirJson(ARCHIVO, { version: 1, valor: 'bueno' })
    await writeFile(ruta(ARCHIVO), '{ esto no es json')
    await expect(leerJson(ARCHIVO, { version: 0 })).rejects.toBeInstanceOf(ErrorIntegridad)
    const copias = (await readdir(ruta(BASE))).filter((nombre) => nombre.includes('.corrupto-'))
    expect(copias.length).toBeGreaterThan(0)
    expect(await readFile(ruta(`${BASE}/${copias[0]}`), 'utf8')).toContain('esto no es json')
  })

  it('rechaza una versión de esquema distinta', async () => {
    await escribirJson(ARCHIVO, { version: 99, fuentes: {} })
    await expect(
      leerJsonValidado(ARCHIVO, { version: 1, fuentes: {} }, { version: 1 })
    ).rejects.toBeInstanceOf(ErrorIntegridad)
  })

  it('escribe de forma atómica y deja una copia de seguridad', async () => {
    await escribirJson(ARCHIVO, { version: 1, valor: 'primero' })
    await escribirJson(ARCHIVO, { version: 1, valor: 'segundo' })
    expect(await leerJson(ARCHIVO)).toMatchObject({ valor: 'segundo' })
    expect(await leerJson(`${ARCHIVO}.bak`)).toMatchObject({ valor: 'primero' })
    const temporales = (await readdir(ruta(BASE))).filter((nombre) => nombre.includes('.tmp-'))
    expect(temporales).toEqual([])
  })

  it('impide dos escritores simultáneos y libera el bloqueo', async () => {
    let dentro = 0
    let maximo = 0
    const tarea = () =>
      conBloqueo(
        'prueba-bloqueo',
        async () => {
          dentro += 1
          maximo = Math.max(maximo, dentro)
          await new Promise((resolver) => setTimeout(resolver, 60))
          dentro -= 1
        },
        { esperaMs: 10, tiempoMaxMs: 2000 }
      )
    await Promise.all([tarea(), tarea()])
    expect(maximo).toBe(1)
    expect(await conBloqueo('prueba-bloqueo', async () => 'libre')).toBe('libre')
  })

  it('retira un bloqueo abandonado', async () => {
    await escribirJson('.motor/abandonado.lock', { pid: 999999, desde: '2020-01-01' })
    await utimes(ruta('.motor/abandonado.lock'), new Date('2020-01-01'), new Date('2020-01-01'))
    expect(
      await conBloqueo('abandonado', async () => 'recuperado', { caducidadMs: 1, esperaMs: 5 })
    ).toBe('recuperado')
  })

  it('falla si otro proceso mantiene el bloqueo', async () => {
    await escribirJson('.motor/ocupado.lock', { pid: process.pid, desde: new Date().toISOString() })
    await expect(
      conBloqueo('ocupado', async () => 'no', { tiempoMaxMs: 120, caducidadMs: 60_000, esperaMs: 20 })
    ).rejects.toBeInstanceOf(ErrorIntegridad)
    await unlink(ruta('.motor/ocupado.lock')).catch(() => {})
  })
})
