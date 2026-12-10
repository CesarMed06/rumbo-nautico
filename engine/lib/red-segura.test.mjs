import { describe, expect, it, vi } from 'vitest'
import { descargar, ErrorDescarga, motivoDeBloqueo } from './red.mjs'

function respuesta({ estado = 200, tipo = 'text/html', cuerpo = 'ok', url = 'https://example.org', location = null } = {}) {
  return {
    ok: estado >= 200 && estado < 300,
    status: estado,
    url,
    headers: {
      get: (nombre) => {
        if (nombre.toLowerCase() === 'content-type') return tipo
        if (nombre.toLowerCase() === 'location') return location
        return null
      },
    },
    arrayBuffer: async () => new TextEncoder().encode(cuerpo).buffer,
  }
}

describe('lista blanca y destinos peligrosos', () => {
  it('bloquea protocolos que no son https', () => {
    expect(motivoDeBloqueo('http://example.org')).toMatch(/Protocolo/)
    expect(motivoDeBloqueo('file:///etc/passwd')).toMatch(/Protocolo/)
    expect(motivoDeBloqueo('http://example.org', { permitirHttp: true })).toBeNull()
  })

  it('bloquea hosts locales y direcciones privadas', () => {
    for (const url of [
      'https://localhost/x',
      'https://algo.localhost/x',
      'https://servidor.local/x',
      'https://127.0.0.1/x',
      'https://10.0.0.5/x',
      'https://172.16.4.2/x',
      'https://192.168.1.1/x',
      'https://169.254.169.254/latest/meta-data',
      'https://0.0.0.0/x',
      'https://[::1]/x',
      'https://[fe80::1]/x',
      'https://[::ffff:127.0.0.1]/x',
    ]) {
      expect(motivoDeBloqueo(url), url).not.toBeNull()
    }
  })

  it('bloquea IPv4 escrita como número entero', () => {
    // 2130706433 es 127.0.0.1 en decimal.
    expect(motivoDeBloqueo('https://2130706433/x')).toMatch(/privada|reservada/)
  })

  it('bloquea credenciales incrustadas', () => {
    expect(motivoDeBloqueo('https://usuario:clave@example.org/x')).toMatch(/credenciales/)
  })

  it('respeta la lista blanca y los CDN autorizados', () => {
    const politica = { permitidos: ['gob.es'], cdn: ['cdn.gob.es'] }
    expect(motivoDeBloqueo('https://www.gob.es/x', politica)).toBeNull()
    expect(motivoDeBloqueo('https://cdn.gob.es/x', politica)).toBeNull()
    expect(motivoDeBloqueo('https://otro-sitio.org/x', politica)).toMatch(/no autorizado/)
  })

  it('no llama a la red cuando la URL está bloqueada', async () => {
    const fetchImpl = vi.fn()
    const rechazos = []
    await expect(
      descargar('https://127.0.0.1/x', { fetchImpl, reintentos: 0, registrarRechazo: (r) => rechazos.push(r) })
    ).rejects.toBeInstanceOf(ErrorDescarga)
    expect(fetchImpl).not.toHaveBeenCalled()
    expect(rechazos).toHaveLength(1)
    expect(rechazos[0].motivo).toMatch(/privada/)
  })
})

describe('redirecciones', () => {
  it('sigue una redirección pública y descarga el destino', async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce(respuesta({ estado: 302, location: 'https://example.org/final' }))
      .mockResolvedValueOnce(respuesta({ cuerpo: 'final', url: 'https://example.org/final' }))
    const resultado = await descargar('https://example.org/inicio', { fetchImpl, reintentos: 0 })
    expect(resultado.cuerpo).toBe('final')
    expect(resultado.urlFinal).toBe('https://example.org/final')
  })

  it('bloquea una redirección hacia una dirección privada', async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce(respuesta({ estado: 302, location: 'http://169.254.169.254/latest' }))
    await expect(
      descargar('https://example.org/inicio', { fetchImpl, reintentos: 0 })
    ).rejects.toThrow(/protocolo|privada|reservada/i)
    expect(fetchImpl).toHaveBeenCalledTimes(1)
  })

  it('bloquea una redirección fuera de la lista blanca', async () => {
    const politica = { permitidos: ['gob.es'] }
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce(respuesta({ estado: 301, location: 'https://otro.org/x' }))
    await expect(
      descargar('https://www.gob.es/x', { fetchImpl, reintentos: 0, politica })
    ).rejects.toThrow(/no autorizado/)
  })

  it('corta una cadena de redirecciones demasiado larga', async () => {
    const fetchImpl = vi.fn(async (url) => respuesta({ estado: 302, location: `${url}/x` }))
    await expect(descargar('https://example.org/a', { fetchImpl, reintentos: 0 })).rejects.toThrow(
      /Demasiadas redirecciones/
    )
  })

  it('rechaza una redirección sin destino', async () => {
    const fetchImpl = vi.fn(async () => respuesta({ estado: 302, location: null }))
    await expect(descargar('https://example.org/a', { fetchImpl, reintentos: 0 })).rejects.toThrow(
      /sin destino/
    )
  })
})

describe('límite de tamaño', () => {
  it('rechaza por la cabecera content-length', async () => {
    const fetchImpl = vi.fn(async () => ({
      ...respuesta(),
      headers: { get: (nombre) => (nombre.toLowerCase() === 'content-length' ? '999999' : 'text/html') },
    }))
    await expect(
      descargar('https://example.org/x', { fetchImpl, reintentos: 0, maximoBytes: 10 })
    ).rejects.toThrow(/demasiado grande/)
  })

  it('corta la descarga cuando el cuerpo supera el límite', async () => {
    const trozos = [new Uint8Array(8), new Uint8Array(8), new Uint8Array(8)]
    let leidos = 0
    const fetchImpl = vi.fn(async () => ({
      ...respuesta(),
      body: {
        getReader: () => ({
          read: async () => {
            if (leidos >= trozos.length) return { done: true, value: undefined }
            leidos += 1
            return { done: false, value: trozos[leidos - 1] }
          },
          cancel: async () => {},
        }),
      },
    }))
    await expect(
      descargar('https://example.org/x', { fetchImpl, reintentos: 0, maximoBytes: 10 })
    ).rejects.toThrow(/demasiado grande/)
  })

  it('acepta un cuerpo en flujo dentro del límite', async () => {
    const trozos = [new TextEncoder().encode('hola '), new TextEncoder().encode('mar')]
    let leidos = 0
    const fetchImpl = vi.fn(async () => ({
      ...respuesta(),
      body: {
        getReader: () => ({
          read: async () => {
            if (leidos >= trozos.length) return { done: true, value: undefined }
            leidos += 1
            return { done: false, value: trozos[leidos - 1] }
          },
          cancel: async () => {},
        }),
      },
    }))
    const resultado = await descargar('https://example.org/x', { fetchImpl, reintentos: 0, maximoBytes: 100 })
    expect(resultado.cuerpo).toBe('hola mar')
  })
})
