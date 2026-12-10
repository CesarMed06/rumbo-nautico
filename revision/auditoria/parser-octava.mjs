#!/usr/bin/env node
// Reconstruye el recuento de los seis exámenes con el parser corregido.
// Descarga los PDF reales y guarda solo agregados, sin enunciados completos.
import { readFile, writeFile } from 'node:fs/promises'
import { extraerPreguntas, analizarTextoExamen } from '../../engine/analizador.mjs'
import { extraerTextoPdf } from '../../engine/lib/pdf.mjs'
import { descargar } from '../../engine/lib/red.mjs'

const mapa = JSON.parse(await readFile('analisis/mapa-conceptos.json', 'utf8'))
const reconciliar = JSON.parse(await readFile('revision/auditoria/reconciliar.json', 'utf8'))
const documentos = []
const globales = new Set()

for (const seleccionado of reconciliar.documentosSeleccionados) {
  const nombre = seleccionado.url.split('/').at(-1)
  try {
    const binario = await descargar(seleccionado.url, { tipo: 'binario' })
    const pdf = extraerTextoPdf(binario.bytes)
    const extraidas = extraerPreguntas(pdf.texto)
    const analisis = analizarTextoExamen(pdf.texto, mapa)
    const normalizar = (texto) => String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
    for (const pregunta of extraidas.filter((item) => item.valida)) {
      globales.add(pregunta.opciones.map(normalizar).sort().join('|'))
    }
    const secuencias = [...new Set(extraidas.map((pregunta) => pregunta.secuencia))]
    const porSecuencia = secuencias.map((secuencia) => {
      const lista = extraidas.filter((pregunta) => pregunta.secuencia === secuencia)
      return { secuencia, preguntas: lista.length, desde: lista[0]?.numero, hasta: lista.at(-1)?.numero }
    })
    documentos.push({
      nombre,
      url: seleccionado.url,
      paginas: pdf.paginas,
      caracteres: pdf.texto.length,
      extraidas: extraidas.length,
      validas: extraidas.filter((pregunta) => pregunta.valida).length,
      dudosas: extraidas.filter((pregunta) => !pregunta.valida).length,
      unicas: analisis.total,
      duplicadasInternas: analisis.duplicadasInternas,
      confianza: analisis.porConfianza,
      sinClasificar: analisis.sinClasificar,
      secuencias: porSecuencia,
      maximoNumero: Math.max(0, ...extraidas.map((pregunta) => pregunta.numero)),
      error: null,
    })
    console.log(`${nombre}: ${extraidas.length} extraídas, ${analisis.total} únicas, ${secuencias.length} modelos`)
  } catch (error) {
    documentos.push({ nombre, url: seleccionado.url, error: error instanceof Error ? error.message : String(error) })
    console.log(`${nombre}: ERROR ${error instanceof Error ? error.message : error}`)
  }
}

const salida = {
  actualizado: new Date().toISOString(),
  metodo:
    'PDF descargado, líneas reconstruidas por coordenadas, numeración consecutiva y cuatro opciones; unicidad por conjunto normalizado de opciones.',
  totales: {
    extraidas: documentos.reduce((suma, documento) => suma + (documento.extraidas ?? 0), 0),
    unicas: documentos.reduce((suma, documento) => suma + (documento.unicas ?? 0), 0),
    unicasGlobales: globales.size,
    duplicadasInternas: documentos.reduce((suma, documento) => suma + (documento.duplicadasInternas ?? 0), 0),
    duplicadasEntreDocumentos:
      documentos.reduce((suma, documento) => suma + (documento.unicas ?? 0), 0) - globales.size,
  },
  documentos,
}
await writeFile('revision/auditoria/parser-octava.json', JSON.stringify(salida, null, 2) + '\n')
console.log('Totales:', salida.totales)
