#!/usr/bin/env node
// Auditoría de cifras de la séptima tanda.
// Descarga los exámenes usados por el analizador, cuenta preguntas y compara
// las preguntas generadas con las oficiales y con el banco propio.
// No guarda enunciados oficiales: solo recuentos y similitudes.
import { execFile } from 'node:child_process'
import { readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { promisify } from 'node:util'
import { extraerPreguntas } from '../../engine/analizador.mjs'
import { normalizar } from '../../engine/lib/nombres.mjs'
import { tarjetaPorId } from '../../engine/conocimiento.mjs'
import { construirPregunta } from '../../engine/generador.mjs'
import { extraerTextoPdf } from '../../engine/lib/pdf.mjs'
import { descargar } from '../../engine/lib/red.mjs'

const archivo = JSON.parse(await readFile('normativa/archivo-nacional.json', 'utf8'))
const registro = JSON.parse(await readFile('normativa/registro-fuentes.json', 'utf8'))
const estado = JSON.parse(await readFile('normativa/motor-estado.json', 'utf8'))
const generadas = JSON.parse(await readFile('src/data/preguntas/generadas.json', 'utf8'))

const fuentes = new Map(registro.fuentes.map((fuente) => [fuente.id, fuente]))

// Misma selección que scripts/motor.mjs, sin modificar nada.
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

function similitud(a, b) {
  const terminos = (texto) =>
    new Set(
      normalizar(texto)
        .replace(/[^a-z0-9ñ]+/g, ' ')
        .split(' ')
        .filter((palabra) => palabra.length > 3)
    )
  const uno = terminos(a)
  const dos = terminos(b)
  if (uno.size === 0 || dos.size === 0) return 0
  let comunes = 0
  for (const palabra of uno) if (dos.has(palabra)) comunes += 1
  return comunes / (uno.size + dos.size - comunes)
}

const porDocumento = []
const oficiales = []

for (const documento of seleccionados) {
  try {
    const { bytes } = await descargar(documento.url, { tipo: 'binario' })
    const texto = extraerTextoPdf(bytes).texto
    const preguntas = extraerPreguntas(texto)
    const vistos = new Map()
    for (const pregunta of preguntas) {
      const clave = normalizar(pregunta.enunciado)
      vistos.set(clave, (vistos.get(clave) ?? 0) + 1)
      oficiales.push({ documentoId: documento.id, clave, enunciado: pregunta.enunciado })
    }
    const repetidas = [...vistos.entries()].filter(([, total]) => total > 1)
    porDocumento.push({
      id: documento.id,
      url: documento.url,
      territorio: documento.territorio,
      titulacion: documento.titulacion,
      paginas: extraerTextoPdf(bytes).paginas,
      caracteres: texto.length,
      preguntasDetectadas: preguntas.length,
      preguntasUnicas: vistos.size,
      repetidasInternas: repetidas.length,
      enunciadosCortos: preguntas.filter((pregunta) => pregunta.enunciado.length < 25).length,
      numeros: {
        minimo: Math.min(...preguntas.map((pregunta) => pregunta.numero)),
        maximo: Math.max(...preguntas.map((pregunta) => pregunta.numero)),
        distintos: new Set(preguntas.map((pregunta) => pregunta.numero)).size,
      },
    })
    console.log(`OK ${documento.id}: ${preguntas.length} preguntas, ${vistos.size} únicas`)
  } catch (error) {
    porDocumento.push({ id: documento.id, url: documento.url, error: String(error) })
    console.error(`ERROR ${documento.id}: ${error}`)
  }
}

// Banco propio compilado, para medir parecido con las 282 preguntas visibles.
const banco = []
try {
  await promisify(execFile)(
    'node_modules/.bin/esbuild',
    ['src/data/preguntas/index.ts', '--bundle', '--format=esm', '--platform=node', '--outfile=/tmp/nautema-banco-auditoria.mjs'],
    { cwd: process.cwd() }
  )
  const modulo = await import(`${pathToFileURL('/tmp/nautema-banco-auditoria.mjs').href}?v=${Date.now()}`)
  for (const [unidadId, lista] of Object.entries(modulo.preguntasPorUnidad ?? {})) {
    for (const pregunta of lista) banco.push({ id: pregunta.id, unidadId, enunciado: pregunta.enunciado })
  }
} catch (error) {
  console.warn('No se pudo compilar el banco:', error)
}

const unicasOficiales = [...new Set(oficiales.map((pregunta) => pregunta.clave))]

const analisisGeneradas = generadas.preguntas.map((pregunta) => {
  const tarjeta = tarjetaPorId(pregunta.tarjetaId)
  const reconstruida = tarjeta ? construirPregunta(tarjeta, pregunta.semilla, pregunta.generada) : null
  const mejorOficialGlobal = oficiales
    .map((oficial) => ({ documentoId: oficial.documentoId, valor: similitud(pregunta.enunciado, oficial.enunciado) }))
    .sort((a, b) => b.valor - a.valor)[0]
  const mejorBanco = banco
    .filter((item) => item.id !== pregunta.id)
    .map((item) => ({ id: item.id, valor: similitud(pregunta.enunciado, item.enunciado) }))
    .sort((a, b) => b.valor - a.valor)[0]
  return {
    id: pregunta.id,
    tarjetaId: pregunta.tarjetaId,
    semilla: pregunta.semilla,
    reconstruidaIgual: Boolean(
      reconstruida &&
        reconstruida.enunciado === pregunta.enunciado &&
        JSON.stringify(reconstruida.opciones) === JSON.stringify(pregunta.opciones) &&
        reconstruida.correcta === pregunta.correcta
    ),
    opciones: pregunta.opciones,
    correcta: pregunta.correcta,
    explicaciones: pregunta.explicaciones,
    fuente: pregunta.fuente,
    conceptos: pregunta.conceptos,
    enunciado: pregunta.enunciado,
    similitudMaximaOficial: mejorOficialGlobal?.valor ?? 0,
    similitudMaximaBanco: mejorBanco?.valor ?? 0,
    mejorBancoId: mejorBanco?.id ?? null,
  }
})

const resumen = {
  actualizado: new Date().toISOString(),
  documentosCatalo: archivo.resumen.documentos,
  sumaEstados: Object.values(archivo.resumen.porEstado).reduce((suma, total) => suma + total, 0),
  porEstado: archivo.resumen.porEstado,
  parejas: archivo.resumen.parejas,
  rectificadas: archivo.resumen.rectificadas,
  publicables: archivo.resumen.publicables,
  documentosSeleccionados: porDocumento,
  totalPreguntasDetectadas: porDocumento.reduce((suma, item) => suma + (item.preguntasDetectadas ?? 0), 0),
  totalPreguntasUnicasPorDocumento: porDocumento.reduce((suma, item) => suma + (item.preguntasUnicas ?? 0), 0),
  preguntasOficialesUnicasGlobal: unicasOficiales.length,
  repetidasEntreDocumentos: oficiales.length - unicasOficiales.length,
  bancoVisible: banco.length,
  generadas: analisisGeneradas,
  generadasMaxSimilitudOficial: Math.max(0, ...analisisGeneradas.map((item) => item.similitudMaximaOficial)),
  generadasMaxSimilitudBanco: Math.max(0, ...analisisGeneradas.map((item) => item.similitudMaximaBanco)),
  estadoDocumentos: Object.fromEntries(
    Object.entries(estado.fuentes).map(([id, fuente]) => {
      const conteo = {}
      for (const documento of fuente.documentos ?? []) conteo[documento.estado] = (conteo[documento.estado] ?? 0) + 1
      return [id, conteo]
    })
  ),
}

await writeFile('revision/auditoria/reconciliar.json', JSON.stringify(resumen, null, 2) + '\n')
console.log(
  `\nTotal detectadas: ${resumen.totalPreguntasDetectadas}. Únicas por documento: ${resumen.totalPreguntasUnicasPorDocumento}. ` +
    `Únicas globales: ${resumen.preguntasOficialesUnicasGlobal}. Repetidas entre documentos: ${resumen.repetidasEntreDocumentos}.`
)
console.log(
  `Similitud máxima generadas↔oficiales: ${resumen.generadasMaxSimilitudOficial.toFixed(3)}. ` +
    `generadas↔banco: ${resumen.generadasMaxSimilitudBanco.toFixed(3)}.`
)
