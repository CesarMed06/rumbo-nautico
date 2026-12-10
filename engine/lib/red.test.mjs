import { describe, expect, it, vi } from 'vitest'
import { descargar, ErrorDescarga, extraerEnlaces, textoPlano, tituloHtml } from './red.mjs'

function respuesta({ estado = 200, tipo = 'text/html; charset=utf-8', cuerpo = '<html></html>', url = 'https://example.org' } = {}) {
  return {
    ok: estado >= 200 && estado < 300,
    status: estado,
    url,
    headers: { get: (nombre) => (nombre.toLowerCase() === 'content-type' ? tipo : null) },
    arrayBuffer: async () => new TextEncoder().encode(cuerpo).buffer,
  }
}

describe('descargas', () => {
  it('devuelve el texto de una respuesta correcta', async () => {
    const fetchImpl = vi.fn(async () => respuesta({ cuerpo: '<p>hola</p>' }))
    const resultado = await descargar('https://example.org', { fetchImpl })
    expect(resultado.cuerpo).toContain('hola')
    expect(fetchImpl).toHaveBeenCalledTimes(1)
  })

  it('reintenta un 503 y termina bien', async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce(respuesta({ estado: 503 }))
      .mockResolvedValueOnce(respuesta({ cuerpo: 'ok' }))
    const dormir = vi.fn(async () => {})
    const resultado = await descargar('https://example.org', { fetchImpl, dormir })
    expect(resultado.cuerpo).toBe('ok')
    expect(fetchImpl).toHaveBeenCalledTimes(2)
    expect(dormir).toHaveBeenCalledWith(700)
  })

  it('no reintenta un 404', async () => {
    const fetchImpl = vi.fn(async () => respuesta({ estado: 404 }))
    const dormir = vi.fn(async () => {})
    await expect(descargar('https://example.org', { fetchImpl, dormir })).rejects.toBeInstanceOf(ErrorDescarga)
    expect(fetchImpl).toHaveBeenCalledTimes(1)
    expect(dormir).not.toHaveBeenCalled()
  })

  it('agota los reintentos y devuelve el último error', async () => {
    const fetchImpl = vi.fn(async () => respuesta({ estado: 500 }))
    const dormir = vi.fn(async () => {})
    await expect(
      descargar('https://example.org', { fetchImpl, dormir, reintentos: 2 })
    ).rejects.toMatchObject({ estado: 500 })
    expect(fetchImpl).toHaveBeenCalledTimes(3)
    expect(dormir.mock.calls.map(([ms]) => ms)).toEqual([700, 1400])
  })

  it('rechaza un tipo de contenido que no es HTML', async () => {
    const fetchImpl = vi.fn(async () => respuesta({ tipo: 'image/png' }))
    await expect(descargar('https://example.org', { fetchImpl, reintentos: 0 })).rejects.toThrow(
      /Tipo de contenido inesperado/
    )
  })

  it('acepta PDF cuando se pide un binario', async () => {
    const fetchImpl = vi.fn(async () => respuesta({ tipo: 'application/pdf', cuerpo: '%PDF-1.4' }))
    const resultado = await descargar('https://example.org/examen.pdf', { fetchImpl, tipo: 'binario' })
    expect(resultado.bytes.byteLength).toBeGreaterThan(0)
  })

  it('rechaza una respuesta vacía', async () => {
    const fetchImpl = vi.fn(async () => respuesta({ cuerpo: '' }))
    await expect(descargar('https://example.org', { fetchImpl, reintentos: 0 })).rejects.toThrow(/vacía/)
  })
})

describe('enlaces y texto', () => {
  it('resuelve enlaces relativos y descarta correos y anclas', () => {
    const html = `
      <a href="/docs/examen.pdf">Examen</a>
      <a href='plantilla.PDF'>Plantilla</a>
      <a href="#arriba">Arriba</a>
      <a href="mailto:info@example.org">Correo</a>
      <a href="javascript:void(0)">Nada</a>
    `
    const enlaces = extraerEnlaces(html, 'https://example.org/paginas/index.html')
    expect(enlaces).toEqual([
      'https://example.org/docs/examen.pdf',
      'https://example.org/paginas/plantilla.PDF',
    ])
  })

  it('convierte el HTML en texto plano', () => {
    const texto = textoPlano('<style>p{}</style><p>Hola&nbsp;<b>mar</b> &amp; viento</p><script>x()</script>')
    expect(texto).toBe('Hola mar & viento')
  })

  it('lee el título de la página', () => {
    expect(tituloHtml('<html><head><title> Exámenes 2026 </title></head></html>')).toBe('Exámenes 2026')
    expect(tituloHtml('<html></html>')).toBe('')
  })
})
