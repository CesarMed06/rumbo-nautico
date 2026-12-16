import { describe, expect, it, vi } from 'vitest'
import {
  comprobarReferencia,
  detectarVigencia,
  extraerDocumentoOficial,
  fragmentoEnTexto,
  leerFechaConsolidacion,
  verificarBaseConocimiento,
} from './verificacion-fuentes.mjs'
import { huellaEvidencia, huellaTexto, validarHechos } from './conocimiento-verificado.mjs'

const URL_OK = 'https://www.boe.es/buscar/act.php?id=BOE-A-TEST'
const EVIDENCIA = 'La eslora se mide entre dos planos verticales en proa y popa.'
const FECHA = '05/05/2025'

function htmlOficial({
  evidencia = EVIDENCIA,
  fecha = FECHA,
  referencia = 'Artículo 1. Medición de la eslora.',
  derogada = false,
  textoConsolidado = true,
} = {}) {
  return `<html><body><div id="textoxslt">
    <p>${textoConsolidado ? 'Texto consolidado' : 'Texto original'}</p>
    <p>Última actualización, publicada el ${fecha}</p>
    ${derogada ? '<p>Norma derogada.</p>' : ''}
    <h2>${referencia}</h2>
    <p>${evidencia}</p>
    <p>Otro contenido oficial de la norma para que el texto tenga suficiente longitud.</p>
  </div><div>ruido exterior</div></body></html>`
}

function documento(html = htmlOficial()) {
  const extraido = extraerDocumentoOficial(html, 'html-a-texto-boe')
  return { html, extraido }
}

function hechoLiteral(extraido, cambios = {}) {
  return {
    id: 'hecho-prueba',
    concepto: 'Eslora',
    enunciado: 'La eslora se mide entre dos planos verticales.',
    origen: 'norma',
    unidades: ['nomenclatura'],
    titulaciones: ['pnb'],
    riesgo: 'bajo',
    territorio: 'España',
    jurisdiccion: 'Estatal',
    estadoVerificacion: 'comprobado',
    estadoVigencia: 'vigente',
    evidencia: EVIDENCIA,
    huellaFragmento: huellaEvidencia(EVIDENCIA),
    huellaDocumento: extraido.huella,
    fuente: {
      organismo: 'Jefatura del Estado',
      titulo: 'Real Decreto de prueba',
      referencia: 'Artículo 1',
      url: URL_OK,
      fechaPublicacion: '2025-05-06',
      fechaConsolidacion: '2025-05-05',
      version: 'Texto consolidado de prueba',
      tipo: 'norma-consolidada',
    },
    fechaDescarga: '2026-12-16',
    fechaConsulta: '2026-12-16',
    fechaRevision: '2026-12-16',
    incorporado: '2026-12-16',
    metodoExtraccion: 'html-a-texto-boe',
    ...cambios,
  }
}

function base(hechos) {
  return { version: 2, actualizado: '2026-12-16', hechos }
}

function descargaMock(html = htmlOficial()) {
  return vi.fn(async () => ({ cuerpo: html, urlFinal: URL_OK }))
}

describe('extracción del documento oficial', () => {
  it('extrae solo el bloque oficial, decodifica entidades y lee la fecha', () => {
    const html = htmlOficial().replace(EVIDENCIA, 'La eslora &amp; la manga se miden as&iacute;.')
    const extraido = extraerDocumentoOficial(html, 'html-a-texto-boe')
    expect(extraido.ok).toBe(true)
    expect(extraido.texto).toContain('La eslora & la manga se miden así.')
    expect(extraido.texto).not.toContain('ruido exterior')
    expect(extraido.fechaConsolidacion).toBe('2025-05-05')
    expect(leerFechaConsolidacion('Última actualización, publicada el 5/5/2025')).toBe('2025-05-05')
    expect(extraido.huella).toMatch(/^[0-9a-f]{64}$/)
  })

  it('detecta texto consolidado y norma derogada', () => {
    expect(detectarVigencia(htmlOficial(), 'html-a-texto-boe')).toBe('vigente')
    expect(detectarVigencia(htmlOficial({ derogada: true }), 'html-a-texto-boe')).toBe('derogada')
    expect(detectarVigencia(htmlOficial({ textoConsolidado: false }), 'html-a-texto-boe')).toBe('desconocida')
  })

  it('comprueba referencias y fragmentos', () => {
    const { extraido } = documento()
    expect(fragmentoEnTexto(EVIDENCIA, extraido.texto)).toBe(true)
    expect(fragmentoEnTexto('no aparece', extraido.texto)).toBe(false)
    expect(comprobarReferencia('Artículo 1', extraido.texto).ok).toBe(true)
    expect(comprobarReferencia('Regla 99', extraido.texto).ok).toBe(false)
    expect(comprobarReferencia('Anexo II', extraido.texto).ok).toBe(false)
  })
})

describe('verificación real de fuentes de conocimiento', () => {
  it('verifica un hecho literal contra el documento oficial descargado', async () => {
    const { extraido } = documento()
    const descargarImpl = descargaMock()
    const resultado = await verificarBaseConocimiento(base([hechoLiteral(extraido)]), { descargarImpl })
    expect(resultado.ok).toBe(true)
    expect(resultado.resumen.verificados).toBe(1)
    expect(resultado.resumen.documentos).toBe(1)
    expect(resultado.resultados[0].ok).toBe(true)
    expect(resultado.resultados[0].localizador).toBe('Artículo 1')
    expect(resultado.hechos.hechos[0].estadoVerificacion).toBe('comprobado')
    expect(descargarImpl).toHaveBeenCalledTimes(1)
  })

  it('falla si la URL no es de una fuente oficial autorizada', async () => {
    const { extraido } = documento()
    const hecho = hechoLiteral(extraido)
    hecho.fuente.url = 'https://example.org/norma'
    const informe = validarHechos(base([hecho]))
    expect(informe.errores.some((error) => error.campo === 'fuente.url')).toBe(true)
    const descargarImpl = descargaMock()
    const resultado = await verificarBaseConocimiento(base([hecho]), { descargarImpl })
    expect(resultado.ok).toBe(false)
    expect(resultado.resumen.verificados).toBe(0)
    expect(descargarImpl).not.toHaveBeenCalled()
  })

  it('falla si el documento está inaccesible y no deja el hecho como comprobado', async () => {
    const { extraido } = documento()
    const descargarImpl = vi.fn(async () => {
      throw new Error('HTTP 404')
    })
    const resultado = await verificarBaseConocimiento(base([hechoLiteral(extraido)]), { descargarImpl })
    expect(resultado.ok).toBe(false)
    expect(resultado.resumen.fallidos).toBe(1)
    expect(resultado.hechos.hechos[0].estadoVerificacion).toBe('pendiente')
    expect(resultado.resultados[0].motivos.join(' ')).toMatch(/No se ha podido descargar/)
  })

  it('falla si el documento ha cambiado y el hecho necesita revisión', async () => {
    const { extraido } = documento()
    const htmlCambiado = htmlOficial({
      evidencia: `${EVIDENCIA} Texto añadido en una modificación posterior.`,
      fecha: '06/05/2025',
    })
    const hecho = hechoLiteral(extraido)
    const resultado = await verificarBaseConocimiento(base([hecho]), { descargarImpl: descargaMock(htmlCambiado) })
    expect(resultado.ok).toBe(false)
    expect(resultado.resultados[0].motivos.join(' ')).toMatch(/ha cambiado/)
    expect(resultado.hechos.hechos[0].estadoVerificacion).toBe('pendiente')
  })

  it('falla si cambia la fecha de consolidación aunque el fragmento siga presente', async () => {
    const { extraido } = documento()
    const html = htmlOficial({ fecha: '06/05/2025' })
    const hecho = hechoLiteral(extraido)
    const resultado = await verificarBaseConocimiento(base([hecho]), { descargarImpl: descargaMock(html) })
    expect(resultado.ok).toBe(false)
    expect(resultado.resultados[0].motivos.join(' ')).toMatch(/fechaConsolidacion|consolidación/)
    expect(resultado.hechos.hechos[0].estadoVerificacion).toBe('pendiente')
  })

  it('falla si la norma figura como derogada', async () => {
    const { extraido } = documento()
    const html = htmlOficial({ derogada: true })
    const hecho = hechoLiteral(extraido)
    const resultado = await verificarBaseConocimiento(base([hecho]), { descargarImpl: descargaMock(html) })
    expect(resultado.ok).toBe(false)
    expect(resultado.resultados[0].motivos.join(' ')).toMatch(/derogada/)
    expect(resultado.hechos.hechos[0].estadoVerificacion).toBe('pendiente')
  })

  it('falla si el fragmento citado no aparece en el documento oficial', async () => {
    const { extraido } = documento()
    const evidenciaFalsa = 'Una frase que no está en el documento oficial descargado.'
    const hecho = hechoLiteral(extraido, {
      evidencia: evidenciaFalsa,
      huellaFragmento: huellaEvidencia(evidenciaFalsa),
    })
    const resultado = await verificarBaseConocimiento(base([hecho]), { descargarImpl: descargaMock() })
    expect(resultado.ok).toBe(false)
    expect(resultado.resultados[0].motivos.join(' ')).toMatch(/no aparece literalmente/)
    expect(resultado.hechos.hechos[0].estadoVerificacion).toBe('pendiente')
  })

  it('falla si la referencia no existe en el documento', async () => {
    const { extraido } = documento()
    const hecho = hechoLiteral(extraido)
    hecho.fuente.referencia = 'Regla 99'
    const resultado = await verificarBaseConocimiento(base([hecho]), { descargarImpl: descargaMock() })
    expect(resultado.ok).toBe(false)
    expect(resultado.resultados[0].motivos.join(' ')).toMatch(/referencia no se ha localizado/)
  })

  it('no marca comprobado un hecho cuya huella coincide solo con un texto introducido a mano', async () => {
    const { extraido } = documento()
    // El autor escribe su propia evidencia y pone su hash como "documento".
    const hecho = hechoLiteral(extraido, {
      huellaDocumento: huellaTexto(EVIDENCIA),
    })
    const resultado = await verificarBaseConocimiento(base([hecho]), { descargarImpl: descargaMock() })
    expect(resultado.ok).toBe(false)
    expect(resultado.resultados[0].motivos.join(' ')).toMatch(/huellaDocumento/)
    expect(resultado.hechos.hechos[0].estadoVerificacion).toBe('pendiente')
  })

  it('rechaza un método de extracción manual', async () => {
    const { extraido } = documento()
    const hecho = hechoLiteral(extraido, { metodoExtraccion: 'manual' })
    const resultado = await verificarBaseConocimiento(base([hecho]), { descargarImpl: descargaMock() })
    expect(resultado.ok).toBe(false)
    expect(resultado.hechos.hechos[0].estadoVerificacion).toBe('pendiente')
  })

  it('verifica un hecho derivado solo si sus dependencias están verificadas', async () => {
    const { extraido } = documento()
    const literal = hechoLiteral(extraido)
    const derivado = {
      id: 'hecho-derivado',
      concepto: 'Fórmula',
      enunciado: 'Fórmula derivada de la eslora.',
      origen: 'formula-derivada',
      unidades: ['nomenclatura'],
      titulaciones: ['pnb'],
      riesgo: 'bajo',
      territorio: 'España',
      jurisdiccion: 'Estatal',
      estadoVerificacion: 'comprobado',
      estadoVigencia: 'vigente',
      dependeDe: ['hecho-prueba'],
      derivacion: 'La fórmula se deduce del hecho literal de eslora.',
      fuente: { ...literal.fuente },
      fechaDescarga: '2026-12-16',
      fechaConsulta: '2026-12-16',
      fechaRevision: '2026-12-16',
    }
    const bueno = await verificarBaseConocimiento(base([literal, derivado]), { descargarImpl: descargaMock() })
    expect(bueno.ok).toBe(true)
    expect(bueno.resultados.find((resultado) => resultado.id === 'hecho-derivado').ok).toBe(true)

    const htmlCambiado = htmlOficial({
      evidencia: `${EVIDENCIA} Modificación posterior.`,
      fecha: '06/05/2025',
    })
    const malo = await verificarBaseConocimiento(base([literal, derivado]), { descargarImpl: descargaMock(htmlCambiado) })
    expect(malo.ok).toBe(false)
    expect(malo.hechos.hechos.find((hecho) => hecho.id === 'hecho-derivado').estadoVerificacion).toBe('pendiente')
    expect(malo.resultados.find((resultado) => resultado.id === 'hecho-derivado').motivos.join(' ')).toMatch(/dependencia/)
  })

  it('registra fuentes modificadas en el resumen', async () => {
    const { extraido } = documento()
    const hecho = hechoLiteral(extraido)
    const html = htmlOficial({ fecha: '06/05/2025' })
    const resultado = await verificarBaseConocimiento(base([hecho]), { descargarImpl: descargaMock(html) })
    expect(resultado.resumen.modificados).toBe(1)
  })
})
