import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const FUENTES = new URL('../normativa/fuentes.json', import.meta.url)
const ESTADO = new URL('../normativa/estado.json', import.meta.url)
const ACTUALIZAR = process.argv.includes('--actualizar')
const PLAZO = 30_000
const ETIQUETA = 'normativa'
const TITULO_INCIDENCIA = 'Normativa: revisar las fuentes que han cambiado'

function textoPlano(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

async function descargar(url) {
  const control = new AbortController()
  const reloj = setTimeout(() => control.abort(), PLAZO)
  try {
    const respuesta = await fetch(url, {
      redirect: 'follow',
      signal: control.signal,
      headers: { 'user-agent': 'NAUTEMA-vigilancia/1.0 (+https://rumbo-nautico.vercel.app)' },
    })
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
    return await respuesta.text()
  } finally {
    clearTimeout(reloj)
  }
}

async function leerEstado() {
  try {
    return JSON.parse(await readFile(ESTADO, 'utf8'))
  } catch {
    return { actualizado: '', fuentes: {} }
  }
}

function resumen(cambios, errores, total) {
  const lineas = ['# Vigilancia de normativa', '']
  lineas.push(`Fuentes comprobadas: ${total}.`)
  if (cambios.length === 0 && errores.length === 0) {
    lineas.push('', 'Sin cambios detectados.')
  }
  if (cambios.length > 0) {
    lineas.push('', '## Fuentes que han cambiado', '')
    for (const fuente of cambios) {
      const unidades = fuente.unidades.length > 0 ? fuente.unidades.join(', ') : 'ninguna unidad concreta'
      lineas.push(`- **${fuente.titulo}**: ${fuente.url}`)
      lineas.push(`  - Unidades que pueden verse afectadas: ${unidades}`)
    }
    lineas.push('', 'No se ha modificado ninguna pregunta. Revisa el cambio antes de tocar el banco.')
  }
  if (errores.length > 0) {
    lineas.push('', '## Avisos de la comprobación', '')
    for (const error of errores) lineas.push(`- ${error}`)
  }
  return lineas.join('\n')
}

async function abrirIncidencia(cuerpo) {
  const token = process.env.GITHUB_TOKEN
  const repo = process.env.GITHUB_REPOSITORY
  if (!token || !repo) return null

  const cabeceras = {
    authorization: `Bearer ${token}`,
    accept: 'application/vnd.github+json',
    'content-type': 'application/json',
    'user-agent': 'NAUTEMA-vigilancia',
  }
  const abiertas = await fetch(
    `https://api.github.com/repos/${repo}/issues?state=open&labels=${ETIQUETA}&per_page=50`,
    { headers: cabeceras }
  )
  if (abiertas.ok) {
    const lista = await abiertas.json()
    const existente = Array.isArray(lista)
      ? lista.find((incidencia) => incidencia.title === TITULO_INCIDENCIA)
      : null
    if (existente) return existente.number
  }

  const respuesta = await fetch(`https://api.github.com/repos/${repo}/issues`, {
    method: 'POST',
    headers: cabeceras,
    body: JSON.stringify({ title: TITULO_INCIDENCIA, body: cuerpo, labels: [ETIQUETA] }),
  })
  if (!respuesta.ok) return null
  const creada = await respuesta.json()
  return creada.number ?? null
}

const fuentes = JSON.parse(await readFile(FUENTES, 'utf8'))
const estado = await leerEstado()
const cambios = []
const errores = []
const huellas = {}

for (const fuente of fuentes) {
  try {
    const html = await descargar(fuente.url)
    const texto = textoPlano(html)
    if (texto.length < 500) throw new Error('la página no tiene texto suficiente')
    const huella = createHash('sha256').update(texto).digest('hex')
    huellas[fuente.id] = huella
    const anterior = estado.fuentes[fuente.id]
    if (!anterior && !ACTUALIZAR) {
      errores.push(`${fuente.id}: no había una huella previa; se toma como referencia en la próxima ejecución`)
      continue
    }
    if (anterior && anterior !== huella) cambios.push(fuente)
  } catch (error) {
    errores.push(`${fuente.id}: ${error.message}`)
    if (estado.fuentes[fuente.id]) huellas[fuente.id] = estado.fuentes[fuente.id]
  }
}

const informe = resumen(cambios, errores, fuentes.length)
console.log(informe)

if (process.env.GITHUB_STEP_SUMMARY) {
  await writeFile(process.env.GITHUB_STEP_SUMMARY, `${informe}\n`, { flag: 'a' })
}

if (ACTUALIZAR) {
  const nuevo = {
    actualizado: new Date().toISOString(),
    fuentes: huellas,
  }
  await writeFile(ESTADO, `${JSON.stringify(nuevo, null, 2)}\n`)
  console.log(`\nHuellas guardadas en ${fileURLToPath(ESTADO)}`)
} else if (cambios.length > 0) {
  const numero = await abrirIncidencia(informe)
  if (numero) console.log(`\nIncidencia abierta o reutilizada: #${numero}`)
}
