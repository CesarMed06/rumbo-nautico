import { deflateSync } from 'node:zlib'
import { describe, expect, it, vi } from 'vitest'
import {
  analizarPagina,
  ejecutarInvestigacion,
  estadoVacio,
  investigarFuente,
  resumenEstado,
} from './investigador.mjs'

const FUENTE = {
  id: 'dgmm-examenes',
  url: 'https://www.transportes.gob.es/examenes',
  analisisTexto: false,
  dominiosCdn: ['cdn.gob.es'],
}

function pdf() {
  const contenido = deflateSync(Buffer.from('BT (Hola) Tj ET', 'latin1'))
  return Buffer.concat([
    Buffer.from('%PDF-1.4\n1 0 obj\n<< /Type /Page >>\nendobj\n2 0 obj\n<< /Length ', 'latin1'),
    Buffer.from(String(contenido.length)),
    Buffer.from(' /Filter /FlateDecode >>\nstream\n'),
    contenido,
    Buffer.from('\nendstream\nendobj\n%%EOF\n'),
  ])
}

function respuesta(texto) {
  return {
    ok: true,
    status: 200,
    url: FUENTE.url,
    headers: { get: () => 'text/html; charset=utf-8' },
    arrayBuffer: async () => new TextEncoder().encode(texto).buffer,
  }
}

function respuestaPdf(bytes) {
  return {
    ok: true,
    status: 200,
    url: 'https://cdn.gob.es/examen.pdf',
    headers: { get: () => 'application/pdf' },
    arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
  }
}

function fetchDoble(paginas, pdfs = {}) {
  return vi.fn(async (url) => {
    if (pdfs[url]) return respuestaPdf(pdfs[url])
    const html = paginas[url] ?? paginas['*']
    if (!html) throw new Error(`No hay respuesta simulada para ${url}`)
    return respuesta(html)
  })
}

const PAGINA = `
<html><head><title>Exámenes</title></head><body>
<a href="/2026/enunciados_examenes_abril_2026.pdf">Examen</a>
<a href="/2026/plantillas_respuestas_abril_2026.pdf">Plantilla</a>
<a href="/2026/listado_admitidos_2026.pdf">Listado</a>
<a href="/2026/otra-cosa.docx">Otro</a>
</body></html>`

describe('investigador', () => {
  it('descubre y clasifica solo PDF relevantes', () => {
    const datos = analizarPagina(PAGINA, FUENTE.url)
    expect(datos.titulo).toBe('Exámenes')
    expect(datos.documentos).toHaveLength(3)
    const examen = datos.documentos.find((doc) => doc.tipo === 'cuestionario')
    // El nombre de la DGMM no indica titulación: el PDF mezcla varias.
    expect(examen.titulacion).toBeNull()
    expect(examen.relevante).toBe(true)
    expect(datos.documentos.find((doc) => doc.tipo === 'informativo').relevante).toBe(false)
  })

  it('descarga los documentos nuevos y los verifica por contenido', async () => {
    const fetchImpl = fetchDoble(
      { [FUENTE.url]: PAGINA },
      { 'https://www.transportes.gob.es/2026/enunciados_examenes_abril_2026.pdf': pdf() }
    )
    const resultado = await investigarFuente(FUENTE, null, { fetchImpl, dormir: async () => {} })
    expect(resultado.ok).toBe(true)
    expect(resultado.nuevos).toHaveLength(3)
    const descargado = resultado.nuevos.find((doc) => doc.estado === 'verificado')
    expect(descargado.paginas).toBe(1)
    expect(descargado.huella).toHaveLength(24)
    // El listado administrativo no se descarga, pero se guarda como metadato.
    expect(resultado.nuevos.find((doc) => doc.tipo === 'informativo').estado).toBe('detectado')
  })

  it('sigue un nivel de páginas internas de convocatoria', async () => {
    const indice = '<html><head><title>Archivo</title></head><body><a href="/2026/pruebas-nauticas-1.html">1.ª convocatoria</a></body></html>'
    const subpagina =
      '<html><head><title>1.ª convocatoria</title></head><body><a href="/2026/PER_modelo_A.pdf">PER</a><a href="/2026/SOL_PER_modelo_A.pdf">Solución</a></body></html>'
    const fetchImpl = fetchDoble(
      {
        [FUENTE.url]: indice,
        'https://www.transportes.gob.es/2026/pruebas-nauticas-1.html': subpagina,
      },
      { 'https://www.transportes.gob.es/2026/PER_modelo_A.pdf': pdf() }
    )
    const resultado = await investigarFuente(FUENTE, null, { fetchImpl, dormir: async () => {} })
    expect(resultado.paginas).toBe(2)
    expect(resultado.nuevos).toHaveLength(2)
    expect(resultado.nuevos.find((documento) => documento.tipo === 'cuestionario').titulacion).toBe('PER')
  })

  it('no repite documentos ni pierde los ya conocidos', async () => {
    const primera = await investigarFuente(FUENTE, null, { fetchImpl: fetchDoble({ [FUENTE.url]: PAGINA }), dormir: async () => {} })
    const segunda = await investigarFuente(FUENTE, {
      ...primera,
      estado: 'accesible',
    }, { fetchImpl: fetchDoble({ [FUENTE.url]: PAGINA }), dormir: async () => {} })
    expect(segunda.nuevos).toHaveLength(0)
    expect(segunda.documentos).toHaveLength(3)
  })

  it('marca como desaparecido un documento que deja de estar enlazado', async () => {
    const primera = await investigarFuente(FUENTE, null, { fetchImpl: fetchDoble({ [FUENTE.url]: PAGINA }), dormir: async () => {} })
    const otra = PAGINA.replace('/2026/enunciados_examenes_abril_2026.pdf', '/2026/enunciados_examenes_junio_2026.pdf')
    const segunda = await investigarFuente(FUENTE, primera, {
      fetchImpl: fetchDoble({ [FUENTE.url]: otra }),
      dormir: async () => {},
    })
    expect(segunda.desaparecidos).toHaveLength(1)
    expect(segunda.desaparecidos[0].estado).toBe('desaparecido')
  })

  it('no actualiza la huella cuando la fuente falla', async () => {
    const anterior = { hash: 'abc', comprobado: '2026-12-01T00:00:00.000Z', documentos: [] }
    const fetchImpl = vi.fn(async () => ({ ok: false, status: 404 }))
    const resultado = await investigarFuente(FUENTE, anterior, { fetchImpl, dormir: async () => {} })
    expect(resultado.ok).toBe(false)
    expect(resultado).not.toHaveProperty('hash')
  })

  it('respeta el máximo de descargas por pasada', async () => {
    const fetchImpl = fetchDoble({ [FUENTE.url]: PAGINA })
    const resultado = await investigarFuente(FUENTE, null, { fetchImpl, dormir: async () => {}, maxDocumentos: 0 })
    expect(resultado.nuevos).toHaveLength(3)
    expect(resultado.nuevos.every((doc) => doc.estado === 'detectado')).toBe(true)
  })

  it('guarda el resultado en el estado y en la cola sin publicar nada', async () => {
    const { estado, cola, informe } = await ejecutarInvestigacion([FUENTE], estadoVacio(), {
      fetchImpl: fetchDoble({ [FUENTE.url]: PAGINA }, { 'https://www.transportes.gob.es/2026/enunciados_examenes_abril_2026.pdf': pdf() }),
      dormir: async () => {},
      ahora: '2026-12-10T08:00:00.000Z',
    })
    expect(estado.fuentes[FUENTE.id].estado).toBe('accesible')
    expect(estado.fuentes[FUENTE.id].hash).toHaveLength(16)
    expect(estado.ejecuciones).toHaveLength(1)
    // El cuestionario verificado y el listado detectado; la plantilla que no
    // se ha podido descargar queda como inaccesible en el estado, no en la cola.
    expect(cola.documentos).toHaveLength(2)
    expect(cola.documentos.every((documento) => documento.estado === 'pendiente')).toBe(true)
    expect(informe).toContain('Documentos nuevos: 3')
  })

  it('anota el error sin pisar la huella anterior', async () => {
    const previo = {
      ...estadoVacio(),
      fuentes: {
        [FUENTE.id]: { nombre: FUENTE.id, url: FUENTE.url, hash: 'viejo', comprobado: '2026-01-01T00:00:00.000Z', documentos: [] },
      },
    }
    const { estado } = await ejecutarInvestigacion([FUENTE], previo, {
      fetchImpl: vi.fn(async () => ({ ok: false, status: 500 })),
      dormir: async () => {},
      ahora: '2026-12-10T08:00:00.000Z',
    })
    expect(estado.fuentes[FUENTE.id].hash).toBe('viejo')
    expect(estado.fuentes[FUENTE.id].comprobado).toBe('2026-01-01T00:00:00.000Z')
    expect(estado.fuentes[FUENTE.id].estado).toBe('inaccesible')
    expect(estado.ejecuciones[0].errores).toBe(1)
  })

  it('no duplica documentos ya presentes en la cola', async () => {
    const cola = { version: 1, documentos: [{ url: 'https://www.transportes.gob.es/2026/enunciados_examenes_abril_2026.pdf' }] }
    const { cola: nueva } = await ejecutarInvestigacion([FUENTE], estadoVacio(), {
      fetchImpl: fetchDoble({ [FUENTE.url]: PAGINA }),
      dormir: async () => {},
      cola,
      descargarDocumentos: false,
    })
    expect(nueva.documentos.filter((documento) => documento.url.includes('enunciados'))).toHaveLength(1)
  })

  it('limita el historial de ejecuciones a 60', async () => {
    let estado = estadoVacio()
    for (let i = 0; i < 62; i += 1) {
      const resultado = await ejecutarInvestigacion([FUENTE], estado, {
        fetchImpl: fetchDoble({ [FUENTE.url]: PAGINA }),
        dormir: async () => {},
        descargarDocumentos: false,
      })
      estado = resultado.estado
    }
    expect(estado.ejecuciones).toHaveLength(60)
  })

  it('resume el estado para el panel', async () => {
    const { estado } = await ejecutarInvestigacion([FUENTE], estadoVacio(), {
      fetchImpl: fetchDoble({ [FUENTE.url]: PAGINA }),
      dormir: async () => {},
      descargarDocumentos: false,
      ahora: '2026-12-10T08:00:00.000Z',
    })
    const resumen = resumenEstado(estado)
    expect(resumen.fuentes).toBe(1)
    expect(resumen.accesibles).toBe(1)
    expect(resumen.documentos).toBe(3)
    expect(resumen.ultimaEjecucion).toBe('2026-12-10T08:00:00.000Z')
  })

  it('detecta un PDF sustituido en la misma URL y conserva la versión anterior', async () => {
    const primero = await investigarFuente(FUENTE, null, {
      fetchImpl: fetchDoble({ [FUENTE.url]: PAGINA }, { 'https://www.transportes.gob.es/2026/enunciados_examenes_abril_2026.pdf': pdf() }),
      dormir: async () => {},
    })
    const url = 'https://www.transportes.gob.es/2026/enunciados_examenes_abril_2026.pdf'
    const nuevo = (() => {
      const contenido = deflateSync(Buffer.from('BT (Version dos del examen) Tj ET', 'latin1'))
      return Buffer.concat([
        Buffer.from('%PDF-1.4\n1 0 obj\n<< /Type /Page >>\nendobj\n2 0 obj\n<< /Length ', 'latin1'),
        Buffer.from(String(contenido.length)),
        Buffer.from(' /Filter /FlateDecode >>\nstream\n'),
        contenido,
        Buffer.from('\nendstream\nendobj\n%%EOF\n'),
      ])
    })()
    const segunda = await investigarFuente(FUENTE, primero, {
      fetchImpl: fetchDoble({ [FUENTE.url]: PAGINA }, { [url]: nuevo }),
      dormir: async () => {},
    })
    const documento = segunda.documentos.find((doc) => doc.url === url)
    expect(documento.reemplazado).toBe(true)
    expect(documento.version).toBe(2)
    expect(documento.cambios).toHaveLength(1)
    expect(documento.versiones[0].huella).toHaveLength(24)
    expect(documento.huella).not.toBe(primero.documentos.find((doc) => doc.url === url).huella)
  })
})
