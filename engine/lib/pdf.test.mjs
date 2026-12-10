import { deflateSync } from 'node:zlib'
import { describe, expect, it } from 'vitest'
import { contarPaginas, extraerTextoPdf, leerMetadatos, resumirPdf } from './pdf.mjs'

function construirPdf({ contenido = 'BT (Hola mar) Tj ET', comprimir = false, titulo = 'Examen de prueba' } = {}) {
  const cuerpo = comprimir ? deflateSync(Buffer.from(contenido, 'latin1')) : Buffer.from(contenido, 'latin1')
  const filtro = comprimir ? '/Filter /FlateDecode ' : ''
  const piezas = [
    '%PDF-1.4\n',
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [] /Count 2 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Page /Parent 2 0 R >>\nendobj\n',
    `5 0 obj\n<< /Length ${cuerpo.length} ${filtro}>>\nstream\n`,
    cuerpo,
    '\nendstream\nendobj\n',
    `6 0 obj\n<< /Title (${titulo}) /Author (Junta) /CreationDate (D:20261209) >>\nendobj\n`,
    'trailer\n<< /Root 1 0 R >>\n%%EOF\n',
  ]
  return Buffer.concat(piezas.map((pieza) => (Buffer.isBuffer(pieza) ? pieza : Buffer.from(pieza, 'latin1'))))
}

describe('lector de PDF', () => {
  it('lee texto de un flujo sin comprimir', () => {
    const datos = extraerTextoPdf(construirPdf())
    expect(datos.texto).toContain('Hola mar')
    expect(datos.paginas).toBe(2)
  })

  it('descomprime FlateDecode', () => {
    const datos = extraerTextoPdf(construirPdf({ contenido: 'BT (Pregunta numero 1) Tj ET', comprimir: true }))
    expect(datos.texto).toContain('Pregunta numero 1')
  })

  it('junta varias cadenas de un mismo flujo', () => {
    const datos = extraerTextoPdf(
      construirPdf({ contenido: 'BT 12 12 Td (Primera) Tj 0 -14 Td (Segunda) Tj ET' })
    )
    expect(datos.texto).toContain('Primera')
    expect(datos.texto).toContain('Segunda')
  })

  it('rechaza un archivo que no es PDF', () => {
    expect(() => extraerTextoPdf(Buffer.from('<html>no</html>'))).toThrow(/no es un PDF/)
  })

  it('no falla con un PDF vacío o dañado', () => {
    const datos = extraerTextoPdf(Buffer.from('%PDF-1.4\nsin flujos\n%%EOF'))
    expect(datos.texto).toBe('')
    expect(datos.paginas).toBe(0)
  })

  it('lee metadatos y cuenta páginas con /Count', () => {
    const crudo = Buffer.from('%PDF-1.4 /Count 3 /Title (Temario 2026) /Author (DGMM)', 'latin1').toString('latin1')
    expect(contarPaginas(crudo)).toBe(3)
    expect(leerMetadatos(crudo)).toMatchObject({ titulo: 'Temario 2026', autor: 'DGMM' })
  })

  it('resume sin copiar el texto', () => {
    const resumen = resumirPdf(construirPdf({ contenido: 'BT (una dos tres cuatro) Tj ET' }))
    expect(resumen.paginas).toBe(2)
    expect(resumen.palabras).toBe(4)
    expect(resumen).not.toHaveProperty('texto')
  })
})
