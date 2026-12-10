import { describe, expect, it } from 'vitest'
import {
  construirArchivo,
  documentosParaPublicar,
  emparejarDocumentos,
  esDominioOficial,
  estadoDocumental,
  generarInformeArchivo,
} from './archivo.mjs'

const REGISTRO = {
  fuentes: [
    {
      id: 'dgmm',
      organismo: 'Dirección General de la Marina Mercante',
      territorio: 'Estado',
      url: 'https://www.transportes.gob.es/examenes',
      estado: 'accesible',
    },
  ],
}

function doc(url, extra = {}) {
  return {
    url,
    tipo: 'cuestionario',
    titulacion: 'PER',
    anio: 2026,
    modulo: null,
    estado: 'verificado',
    paginas: 12,
    bytes: 1000,
    huella: 'abc123',
    palabras: 500,
    detectado: '2026-12-01',
    comprobado: '2026-12-10T00:00:00.000Z',
    ...extra,
  }
}

function estadoCon(documentos) {
  return {
    fuentes: {
      dgmm: { nombre: 'dgmm', url: REGISTRO.fuentes[0].url, hash: 'x', documentos },
    },
  }
}

describe('archivo nacional', () => {
  it('solo admite dominios oficiales', () => {
    expect(esDominioOficial('https://cdn.transportes.gob.es/a.pdf')).toBe(true)
    expect(esDominioOficial('https://www.juntadeandalucia.es/a.pdf')).toBe(true)
    expect(esDominioOficial('https://transportes.gob.es.evil.com/a.pdf')).toBe(false)
    expect(esDominioOficial('no es una url')).toBe(false)
  })

  it('traduce los estados del investigador', () => {
    expect(estadoDocumental({ estado: 'verificado', paginas: 3 })).toBe('verificado-contenido')
    expect(estadoDocumental({ estado: 'descargado' })).toBe('verificado-metadatos')
    expect(estadoDocumental({ estado: 'inaccesible' })).toBe('inaccesible')
    expect(estadoDocumental({ estado: 'desaparecido' })).toBe('desaparecido')
    expect(estadoDocumental({ estado: 'detectado' })).toBe('detectado')
  })

  it('empareja cuestionario y plantilla de la misma convocatoria', () => {
    const archivo = construirArchivo(
      estadoCon([
        doc('https://cdn.transportes.gob.es/2026/04/PER_modelo_A.pdf'),
        doc('https://cdn.transportes.gob.es/2026/04/SOL_PER_modelo_A.pdf', { tipo: 'plantilla' }),
      ]),
      REGISTRO
    )
    expect(archivo.parejas).toHaveLength(1)
    expect(archivo.parejas[0].confianza).toBe('alta')
    expect(archivo.documentos.every((documento) => documento.parejaId)).toBe(true)
  })

  it('marca la plantilla como rectificada si hay corrección', () => {
    const archivo = construirArchivo(
      estadoCon([
        doc('https://cdn.transportes.gob.es/2026/04/PER_modelo_A.pdf'),
        doc('https://cdn.transportes.gob.es/2026/04/SOL_PER_modelo_A.pdf', { tipo: 'plantilla' }),
        doc('https://cdn.transportes.gob.es/2026/04/modificacion_plantilla_PER_modelo_A.pdf', {
          tipo: 'correccion',
        }),
      ]),
      REGISTRO
    )
    expect(archivo.parejas[0].rectificada).toBe(true)
    expect(archivo.resumen.rectificadas).toBe(1)
    expect(archivo.documentos.filter((documento) => documento.estado === 'rectificado')).toHaveLength(2)
  })

  it('no marca rectificado si la corrección no está verificada', () => {
    const archivo = construirArchivo(
      estadoCon([
        doc('https://cdn.transportes.gob.es/2026/04/PER_modelo_A.pdf'),
        doc('https://cdn.transportes.gob.es/2026/04/SOL_PER_modelo_A.pdf', { tipo: 'plantilla' }),
        doc('https://cdn.transportes.gob.es/2026/04/modificacion_plantilla_PER_modelo_A.pdf', {
          tipo: 'correccion',
          estado: 'detectado',
          paginas: null,
          huella: null,
        }),
      ]),
      REGISTRO
    )
    expect(archivo.parejas[0].rectificada).toBe(false)
    expect(archivo.parejas[0].rectificacionPendiente).toBe(true)
    const plantilla = archivo.documentos.find((documento) => documento.tipo === 'plantilla')
    expect(plantilla.estado).toBe('verificado-contenido')
    expect(plantilla.estadoRevision).toBe('emparejado')
    expect(archivo.resumen.rectificadas).toBe(0)
  })

  it('separa verificación, disponibilidad y publicación', () => {
    const archivo = construirArchivo(
      estadoCon([doc('https://cdn.transportes.gob.es/2026/04/PER_modelo_A.pdf')]),
      REGISTRO
    )
    expect(archivo.documentos[0]).toMatchObject({
      estadoDisponibilidad: 'disponible',
      estadoVerificacion: 'contenido',
      estadoRevision: 'pendiente',
      estadoPublicacion: 'publicable',
      version: 1,
    })
  })

  it('no empareja titulaciones distintas', () => {
    const parejas = emparejarDocumentos([
      { url: 'https://cdn.gob.es/2026/04/PER_modelo_A.pdf', tipo: 'cuestionario', estado: 'verificado' },
      { url: 'https://cdn.gob.es/2026/04/SOL_PNB_modelo_A.pdf', tipo: 'plantilla', estado: 'verificado' },
    ])
    expect(parejas).toHaveLength(0)
  })

  it('no publica documentos de dominios ajenos ni enlaces sin comprobar', () => {
    const archivo = construirArchivo(
      estadoCon([
        doc('https://example.org/PER_modelo_A.pdf'),
        doc('https://cdn.transportes.gob.es/2026/04/PNB_modelo_A.pdf', { estado: 'detectado', huella: null }),
      ]),
      REGISTRO
    )
    expect(documentosParaPublicar(archivo)).toHaveLength(0)
    expect(archivo.documentos.every((documento) => documento.motivos.length > 0)).toBe(true)
  })

  it('publica un documento verificado y oficial', () => {
    const archivo = construirArchivo(
      estadoCon([doc('https://cdn.transportes.gob.es/2026/04/PER_modelo_A.pdf')]),
      REGISTRO
    )
    const publicables = documentosParaPublicar(archivo)
    expect(publicables).toHaveLength(1)
    expect(publicables[0]).toMatchObject({ fuenteId: 'dgmm', paginas: 12, titulacion: 'PER' })
  })

  it('conserva los desaparecidos y no los publica', () => {
    const archivo = construirArchivo(
      estadoCon([doc('https://cdn.transportes.gob.es/2026/04/PER_modelo_A.pdf', { estado: 'desaparecido' })]),
      REGISTRO
    )
    expect(archivo.documentos[0].estado).toBe('desaparecido')
    expect(archivo.documentos[0].publicable).toBe(false)
  })

  it('resume por estado, tipo, titulación y territorio', () => {
    const archivo = construirArchivo(
      estadoCon([
        doc('https://cdn.transportes.gob.es/2026/04/PER_modelo_A.pdf'),
        doc('https://cdn.transportes.gob.es/2026/04/SOL_PER_modelo_A.pdf', { tipo: 'plantilla' }),
      ]),
      REGISTRO
    )
    expect(archivo.resumen.documentos).toBe(2)
    expect(archivo.resumen.porTipo.plantilla).toBe(1)
    expect(archivo.resumen.porTerritorio.Estado).toBe(2)
    expect(archivo.resumen.porTitulacion.PER).toBe(2)
    expect(archivo.resumen.porEstado['verificado-contenido']).toBe(2)
  })

  it('genera un informe con los límites explicados', () => {
    const archivo = construirArchivo(estadoCon([]), REGISTRO)
    const informe = generarInformeArchivo(archivo)
    expect(informe).toContain('Archivo nacional')
    expect(informe).toContain('no significa que se pueda copiar el contenido')
  })
})
