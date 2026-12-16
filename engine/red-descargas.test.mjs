import { readFile } from 'node:fs/promises'
import { describe, expect, it, vi } from 'vitest'
import { descargar, motivoDeBloqueo } from './lib/red.mjs'
import { descargarDocumentoAnalisis, politicaParaDocumento } from './descargas.mjs'

function respuesta({ estado = 200, tipo = 'application/pdf', cuerpo = 'ok', url = 'https://www.boe.es/doc.pdf', location = null } = {}) {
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

const BOE = { permitidos: ['www.boe.es'], cdn: [], permitirHttp: false }

describe('seguridad de descargas: lista blanca e IP literales', () => {
  it('bloquea una IPv4 pública no autorizada', () => {
    expect(motivoDeBloqueo('https://8.8.8.8/x', BOE)).toMatch(/IP literal no autorizada/)
    expect(motivoDeBloqueo('https://8.8.8.8/x')).toMatch(/IP literal no autorizada/)
  })

  it('bloquea una IPv6 pública literal aunque no haya lista blanca o la haya', () => {
    // Regresión de la novena tanda: una IPv6 pública devolvía autorización
    // antes de comprobar la lista blanca.
    expect(motivoDeBloqueo('https://[2606:4700:4700::1111]/x', BOE)).not.toBeNull()
    expect(motivoDeBloqueo('https://[2606:4700:4700::1111]/x', BOE)).toMatch(/IP literal no autorizada/)
    expect(motivoDeBloqueo('https://[2606:4700:4700::1111]/x')).not.toBeNull()
    expect(motivoDeBloqueo('https://[2001:4860:4860::8888]/x', BOE)).toMatch(/IP literal no autorizada/)
  })

  it('solo acepta una IP literal si está autorizada de forma expresa y exacta', () => {
    expect(motivoDeBloqueo('https://[2606:4700:4700::1111]/x', { permitidos: ['2606:4700:4700::1111'] })).toBeNull()
    expect(motivoDeBloqueo('https://[2606:4700:4700::1111]/x', { permitidos: ['2606:4700:4700::1112'] })).toMatch(
      /IP literal no autorizada/
    )
    expect(motivoDeBloqueo('https://8.8.8.8/x', { permitidos: ['8.8.8.8'] })).toBeNull()
  })

  it('bloquea IPv4 privadas, reservadas y metadatos', () => {
    for (const url of [
      'https://10.1.2.3/x',
      'https://172.16.0.1/x',
      'https://192.168.0.10/x',
      'https://127.0.0.1/x',
      'https://169.254.169.254/latest/meta-data',
      'https://100.64.0.1/x',
      'https://224.0.0.1/x',
      'https://255.255.255.255/x',
    ]) {
      expect(motivoDeBloqueo(url), url).not.toBeNull()
    }
  })

  it('bloquea IPv6 local, link-local, multicast y IPv4 mapeada privada', () => {
    for (const url of [
      'https://[::1]/x',
      'https://[fe80::1]/x',
      'https://[fc00::1]/x',
      'https://[ff02::1]/x',
      'https://[::ffff:127.0.0.1]/x',
      'https://[::ffff:10.0.0.1]/x',
    ]) {
      expect(motivoDeBloqueo(url), url).not.toBeNull()
    }
  })

  it('normaliza IP decimal, octal, hexadecimal y formatos abreviados', () => {
    for (const url of [
      'https://134744072/x', // 8.8.8.8 en decimal
      'https://2130706433/x', // 127.0.0.1 en decimal
      'https://0x08080808/x', // 8.8.8.8 en hexadecimal
      'https://0177.0.0.1/x', // 127.0.0.1 en octal
      'https://8.8.2056/x', // 8.8.8.8 con dos partes
      'https://127.1/x',
    ]) {
      expect(motivoDeBloqueo(url, BOE), url).not.toBeNull()
    }
  })

  it('acepta el dominio autorizado y bloquea un subdominio no autorizado', () => {
    expect(motivoDeBloqueo('https://www.boe.es/doc.pdf', BOE)).toBeNull()
    expect(motivoDeBloqueo('https://sub.boe.es/doc.pdf', BOE)).toMatch(/no autorizado/)
    expect(motivoDeBloqueo('https://www.boe.es.evil.org/doc.pdf', BOE)).toMatch(/no autorizado/)
  })

  it('bloquea comodines y entradas ambiguas en la lista blanca', () => {
    for (const entrada of ['*.boe.es', 'https://www.boe.es', 'www.boe.es/x', '8.8.8.8']) {
      const resultado = motivoDeBloqueo('https://www.boe.es/x', { permitidos: [entrada] })
      // Un dominio exacto es la única entrada que autoriza a www.boe.es.
      expect(resultado, entrada).not.toBeNull()
    }
  })
})

describe('redirecciones y DNS', () => {
  it('bloquea una redirección a un host externo a la lista blanca', async () => {
    const fetchImpl = vi.fn(async () => respuesta({ estado: 302, location: 'https://otro.example.org/x' }))
    await expect(
      descargar('https://www.boe.es/inicio', { fetchImpl, reintentos: 0, politica: BOE, tipo: 'binario' })
    ).rejects.toThrow(/no autorizado/)
    expect(fetchImpl).toHaveBeenCalledTimes(1)
  })

  it('bloquea una redirección a una IP privada', async () => {
    const fetchImpl = vi.fn(async () => respuesta({ estado: 302, location: 'https://10.0.0.5/x' }))
    await expect(
      descargar('https://www.boe.es/inicio', { fetchImpl, reintentos: 0, politica: BOE, tipo: 'binario' })
    ).rejects.toThrow(/privada|reservada/)
    expect(fetchImpl).toHaveBeenCalledTimes(1)
  })

  it('bloquea una redirección a una IPv6 literal no autorizada', async () => {
    const fetchImpl = vi.fn(async () => respuesta({ estado: 302, location: 'https://[2606:4700:4700::1111]/x' }))
    await expect(
      descargar('https://www.boe.es/inicio', { fetchImpl, reintentos: 0, politica: BOE, tipo: 'binario' })
    ).rejects.toThrow(/IP literal no autorizada/)
    expect(fetchImpl).toHaveBeenCalledTimes(1)
  })

  it('rechaza una resolución DNS que devuelve una dirección privada antes de llamar a fetch', async () => {
    const fetchImpl = vi.fn()
    const resolverDns = vi.fn(async () => [{ address: '10.0.0.7', family: 4 }])
    await expect(
      descargar('https://www.boe.es/doc.pdf', { fetchImpl, resolverDns, reintentos: 0, politica: BOE })
    ).rejects.toThrow(/DNS.*no permitida/)
    expect(fetchImpl).not.toHaveBeenCalled()
    expect(resolverDns).toHaveBeenCalledWith('www.boe.es')
  })

  it('rechaza una resolución DNS con una IPv6 link-local', async () => {
    const fetchImpl = vi.fn()
    const resolverDns = async () => ['fe80::1']
    await expect(
      descargar('https://www.boe.es/doc.pdf', { fetchImpl, resolverDns, reintentos: 0, politica: BOE })
    ).rejects.toThrow(/DNS.*no permitida/)
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('acepta una resolución DNS pública y descarga el documento autorizado', async () => {
    const fetchImpl = vi.fn(async () => respuesta())
    const resultado = await descargar('https://www.boe.es/doc.pdf', {
      fetchImpl,
      resolverDns: async () => ['1.1.1.1'],
      reintentos: 0,
      politica: BOE,
      tipo: 'binario',
    })
    expect(resultado.estado).toBe(200)
    expect(fetchImpl).toHaveBeenCalledTimes(1)
  })
})

describe('política heredada en el analizador', () => {
  const fuentes = new Map([
    ['boe', { id: 'boe', url: 'https://www.boe.es', dominiosPermitidos: ['www.boe.es'] }],
    ['sin-politica', { id: 'sin-politica' }],
  ])

  it('no descarga un documento de fuente desconocida o sin política', () => {
    const desconocida = politicaParaDocumento({ fuenteId: 'otra', url: 'https://www.boe.es/doc.pdf' }, fuentes)
    expect(desconocida.ok).toBe(false)
    expect(desconocida.motivo).toMatch(/Fuente desconocida/)
    const sinDominios = politicaParaDocumento({ fuenteId: 'sin-politica', url: 'https://www.boe.es/doc.pdf' }, fuentes)
    expect(sinDominios.ok).toBe(false)
    expect(sinDominios.motivo).toMatch(/no tiene una política/)
  })

  it('rechaza un documento cuya URL no pertenece a la política de su fuente', async () => {
    const fetchImpl = vi.fn()
    await expect(
      descargarDocumentoAnalisis(
        { fuenteId: 'boe', url: 'https://otro.example.org/doc.pdf' },
        { fuentes, descargarImpl: fetchImpl, tipo: 'binario' }
      )
    ).rejects.toMatchObject({ codigo: 'rechazado' })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('la segunda descarga del analizador pasa la política de su fuente', async () => {
    const fetchImpl = vi.fn(async () => respuesta())
    const resultado = await descargarDocumentoAnalisis(
      { fuenteId: 'boe', url: 'https://www.boe.es/doc.pdf' },
      { fuentes, descargarImpl: fetchImpl, tipo: 'binario' }
    )
    expect(fetchImpl).toHaveBeenCalledTimes(1)
    const [, opciones] = fetchImpl.mock.calls[0]
    expect(opciones.politica).toEqual({ permitidos: ['www.boe.es'], cdn: [], permitirHttp: false })
    expect(resultado.politica.permitidos).toEqual(['www.boe.es'])
  })

  it('el comandoAnalizar usa la política heredada y no descarga directamente', async () => {
    const codigo = await readFile('scripts/motor.mjs', 'utf8')
    const inicio = codigo.indexOf('async function comandoAnalizar()')
    const fin = codigo.indexOf('async function construirFragmentosClasificacion()', inicio)
    expect(inicio).toBeGreaterThan(0)
    expect(fin).toBeGreaterThan(inicio)
    const bloque = codigo.slice(inicio, fin)
    expect(bloque).toContain('descargarDocumentoAnalisis(documento')
    expect(bloque).not.toMatch(/descargar\(documento\.url/)
  })
})
