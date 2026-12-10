#!/usr/bin/env node
// Diagnóstico de la extracción de preguntas de un examen DGMM.
// Mide duplicados internos, números imposibles y unicidad por opciones.
import { readFile, writeFile } from 'node:fs/promises'
import { extraerPreguntas } from '../../engine/analizador.mjs'
import { extraerTextoPdf } from '../../engine/lib/pdf.mjs'
import { descargar } from '../../engine/lib/red.mjs'
import { normalizar } from '../../engine/lib/nombres.mjs'

const destino = process.argv[2] ?? 'enunciados-examenes-recreo_noviembre-2026.pdf'
const archivo = JSON.parse(await readFile('normativa/archivo-nacional.json', 'utf8'))
const documento = archivo.documentos.find((item) => item.url.includes(destino))
if (!documento) throw new Error(`No está en el archivo: ${destino}`)

const { bytes } = await descargar(documento.url, { tipo: 'binario' })
const texto = extraerTextoPdf(bytes).texto
const preguntas = extraerPreguntas(texto)

const porNumero = new Map()
for (const pregunta of preguntas) porNumero.set(pregunta.numero, (porNumero.get(pregunta.numero) ?? 0) + 1)

const porOpciones = new Map()
for (const pregunta of preguntas) {
  const clave = normalizar(pregunta.opciones.join('|'))
  if (!porOpciones.has(clave)) porOpciones.set(clave, [])
  porOpciones.get(clave).push(pregunta)
}
const clusters = [...porOpciones.values()].filter((lista) => lista.length > 1).sort((a, b) => b.length - a.length)
const altos = preguntas.filter((pregunta) => pregunta.numero > 60)

const resultado = {
  documento: documento.url,
  detectadas: preguntas.length,
  unicasPorOpciones: porOpciones.size,
  unicasPorEnunciado: new Set(preguntas.map((pregunta) => normalizar(pregunta.enunciado))).size,
  numerosDistintos: porNumero.size,
  numeroMaximo: Math.max(...preguntas.map((pregunta) => pregunta.numero)),
  preguntasConNumeroImposible: altos.length,
  numerosRepetidos: [...porNumero.entries()].filter(([, total]) => total > 1).slice(0, 20),
  clustersDuplicados: clusters.length,
  mayorCluster: clusters[0]?.length ?? 0,
  ejemplosClusters: clusters.slice(0, 5).map((cluster) => ({
    repeticiones: cluster.length,
    numeros: cluster.map((pregunta) => pregunta.numero),
    prefijos: cluster.map((pregunta) => pregunta.enunciado.slice(0, 50)),
  })),
  ejemplosNumeroImposible: altos.slice(0, 5).map((pregunta) => ({
    numero: pregunta.numero,
    enunciado: pregunta.enunciado.slice(0, 60),
  })),
}

await writeFile('revision/auditoria/diagnostico-extraccion.json', JSON.stringify(resultado, null, 2) + '\n')
console.log(JSON.stringify(resultado, null, 2))
