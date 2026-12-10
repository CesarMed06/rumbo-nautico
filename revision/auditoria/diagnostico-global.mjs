#!/usr/bin/env node
// Recuento corregido: agrupa por conjunto de opciones, no por prefijo del
// enunciado. Detecta números imposibles y duplicados entre documentos.
import { readFile, writeFile } from 'node:fs/promises'
import { extraerPreguntas } from '../../engine/analizador.mjs'
import { extraerTextoPdf } from '../../engine/lib/pdf.mjs'
import { descargar } from '../../engine/lib/red.mjs'
import { normalizar } from '../../engine/lib/nombres.mjs'

const archivo = JSON.parse(await readFile('normativa/archivo-nacional.json', 'utf8'))
const registro = JSON.parse(await readFile('normativa/registro-fuentes.json', 'utf8'))
const fuentes = new Map(registro.fuentes.map((fuente) => [fuente.id, fuente]))

const documentos = archivo.documentos.filter((documento) => {
  const fuente = fuentes.get(documento.fuenteId)
  return (
    documento.estado === 'verificado-contenido' &&
    documento.tipo === 'cuestionario' &&
    documento.url.toLowerCase().endsWith('.pdf') &&
    fuente?.analisisTexto === true
  )
})
documentos.sort((a, b) => Number(b.tipo === 'cuestionario') - Number(a.tipo === 'cuestionario'))
const seleccionados = documentos.slice(0, 6)

const global = new Map()
const porDocumento = []

for (const documento of seleccionados) {
  const { bytes } = await descargar(documento.url, { tipo: 'binario' })
  const preguntas = extraerPreguntas(extraerTextoPdf(bytes).texto)
  const opciones = new Map()
  for (const pregunta of preguntas) {
    const clave = normalizar(pregunta.opciones.join('|'))
    opciones.set(clave, (opciones.get(clave) ?? 0) + 1)
    if (!global.has(clave)) global.set(clave, new Set())
    global.get(clave).add(documento.id)
  }
  porDocumento.push({
    id: documento.id,
    url: documento.url,
    pagina: documento.url.split('/').pop(),
    detectadas: preguntas.length,
    unicasPorOpciones: opciones.size,
    repetidas: preguntas.length - opciones.size,
    numerosImposibles: preguntas.filter((pregunta) => pregunta.numero > 60).length,
    numeroMaximo: Math.max(...preguntas.map((pregunta) => pregunta.numero)),
    numerosDistintos: new Set(preguntas.map((pregunta) => pregunta.numero)).size,
  })
  console.log(`${documento.url.split('/').pop()}: ${preguntas.length} detectadas, ${opciones.size} únicas`)
}

const enVariosDocumentos = [...global.values()].filter((documentos) => documentos.size > 1).length

const resumen = {
  actualizado: new Date().toISOString(),
  documentos: porDocumento,
  totalDetectadas: porDocumento.reduce((suma, item) => suma + item.detectadas, 0),
  totalUnicasPorDocumento: porDocumento.reduce((suma, item) => suma + item.unicasPorOpciones, 0),
  unicasGlobalesPorOpciones: global.size,
  repetidasEnVariosDocumentos: enVariosDocumentos,
  metodo: 'Conjunto normalizado de las cuatro opciones. No depende del prefijo del enunciado.',
}

await writeFile('revision/auditoria/diagnostico-global.json', JSON.stringify(resumen, null, 2) + '\n')
console.log(JSON.stringify(resumen, null, 2))
