#!/usr/bin/env node
// Comprueba una muestra de fuentes: estado HTTP, tipo, tamaño, enlaces PDF y
// páginas internas candidatas. No modifica el estado del motor.
import { readFile, writeFile } from 'node:fs/promises'
import { AGENTE } from '../../engine/lib/red.mjs'

const registro = JSON.parse(await readFile('normativa/registro-fuentes.json', 'utf8'))
const muestra = [
  'dgmm-examenes',
  'andalucia',
  'galicia',
  'cataluna',
  'baleares',
  'valencia',
  'murcia',
  'euskadi',
  'canarias',
  'asturias',
  'cantabria',
  'melilla',
  'boe',
  'aemet',
]

const fuentes = registro.fuentes.filter((fuente) => muestra.includes(fuente.id))

function contar(html) {
  const enlaces = [...html.matchAll(/href\s*=\s*["']([^"']+)["']/gi)].map((coincidencia) => coincidencia[1])
  const pdf = new Set()
  const internas = new Set()
  for (const enlace of enlaces) {
    try {
      const url = new URL(enlace, 'https://example.org')
      if (url.pathname.toLowerCase().endsWith('.pdf')) pdf.add(url.pathname)
      else if (/(cuestionario|examen|prueba|convocatoria|titulacion)/i.test(decodeURIComponent(url.pathname))) {
        internas.add(url.pathname)
      }
    } catch {
      // Enlace no válido: se ignora.
    }
  }
  return { pdf: pdf.size, internas: internas.size }
}

const resultados = []

async function revisar(fuente) {
  const inicio = Date.now()
  try {
    const respuesta = await fetch(fuente.url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(25_000),
      headers: { 'user-agent': AGENTE, accept: 'text/html,application/xhtml+xml' },
    })
    const tipo = respuesta.headers.get('content-type') ?? ''
    const html = tipo.includes('text/html') ? await respuesta.text() : ''
    const conteo = contar(html)
    const resultado = {
      id: fuente.id,
      url: fuente.url,
      estado: respuesta.status,
      tipo,
      bytes: html.length,
      pdf: conteo.pdf,
      internas: conteo.internas,
      ms: Date.now() - inicio,
    }
    resultados.push(resultado)
    console.log(`${fuente.id}: HTTP ${respuesta.status}, ${conteo.pdf} PDF, ${conteo.internas} internas`)
  } catch (error) {
    resultados.push({
      id: fuente.id,
      url: fuente.url,
      estado: null,
      error: error instanceof Error ? error.message : String(error),
      ms: Date.now() - inicio,
    })
    console.log(`${fuente.id}: ERROR ${error instanceof Error ? error.message : error}`)
  }
}

for (let i = 0; i < fuentes.length; i += 3) {
  await Promise.all(fuentes.slice(i, i + 3).map(revisar))
}

await writeFile('revision/auditoria/fuentes.json', JSON.stringify({ actualizado: new Date().toISOString(), resultados }, null, 2) + '\n')
