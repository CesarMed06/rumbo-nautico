#!/usr/bin/env node
// Vigila los portales oficiales de exámenes náuticos.
// No publica nada: detecta cambios, guarda una huella y deja los documentos
// nuevos en una cola de revisión manual.

import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const FUENTES = join(RAIZ, 'normativa', 'examenes-fuentes.json')
const ESTADO = join(RAIZ, 'normativa', 'examenes-estado.json')
const COLA = join(RAIZ, 'revision', 'examenes', 'pendientes.json')
const INFORME = join(RAIZ, 'revision', 'examenes', 'informe.md')
const ACTUALIZAR = process.argv.includes('--actualizar')
const ESTRICTO = process.argv.includes('--estricto')
const HOY = new Date().toISOString().slice(0, 10)

function huella(texto) {
  return createHash('sha256').update(texto).digest('hex').slice(0, 16)
}

function textoPlano(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

// Clasifica por nombre de archivo el tipo sugerido de un documento detectado.
function tipoSugeridoDocumento(url) {
  let nombre = ''
  try {
    const ruta = new URL(url).pathname
    nombre = decodeURIComponent(ruta.split('/').pop() ?? '').toLowerCase()
  } catch {
    return 'pendiente de comprobar'
  }
  if (/(solicitud|revision_examen)/.test(nombre)) return 'informativo'
  if (/(fechas_convocatorias|plazos_de_matricula|convocatoria)/.test(nombre)) return 'convocatoria'
  if (/(modificacion_plantilla|modificacion-plantilla)/.test(nombre)) return 'plantilla (rectificación)'
  if (/(plantilla|soluc|corrector|respuestas)/.test(nombre)) return 'plantilla'
  if (/(enunciado|examen|cuestionario|modelo)/.test(nombre)) return 'examen'
  return 'pendiente de comprobar'
}

// No todo PDF de un portal es un examen: certificados, listados de admitidos,
// horarios y tasas también son PDF. Solo se encola lo que puede ser un
// cuestionario, una plantilla o una corrección.
function esDocumentoDeExamen(url) {
  let nombre = ''
  try {
    const ruta = new URL(url).pathname
    nombre = decodeURIComponent(ruta.split('/').pop() ?? '').toLowerCase()
  } catch {
    return false
  }
  const incluye = /(examen|exame|cuestionario|plantilla|soluc|correcc|anulaci|modelo)/.test(nombre)
  const plantillaSol = /(^|[._-])sol([._-]|$)/.test(nombre)
  const excluye =
    /(certificado|listado|listaxe|admitid|notas|cualifica|horario|escuela|tasas|bases|calendario|resultado|resolucion)/.test(
      nombre
    )
  return (incluye || plantillaSol) && !excluye
}

function enlacesPdf(html, base) {
  const encontrados = new Set()
  const regex = /href\s*=\s*["']([^"']+\.pdf[^"']*)["']/gi
  let coincidencia
  while ((coincidencia = regex.exec(html)) !== null) {
    try {
      const url = new URL(coincidencia[1], base)
      if (
        (url.protocol === 'https:' || url.protocol === 'http:') &&
        esDocumentoDeExamen(url.href)
      ) {
        encontrados.add(url.href)
      }
    } catch {
      // Un enlace mal formado no debe romper la vigilancia.
    }
  }
  return [...encontrados]
}

async function descargar(url) {
  const respuesta = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(30_000),
    headers: {
      'user-agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      accept: 'text/html,application/xhtml+xml',
    },
  })
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
  const tipo = respuesta.headers.get('content-type') ?? ''
  if (!tipo.includes('text/html') && !tipo.includes('text/plain')) {
    throw new Error(`Tipo de contenido inesperado: ${tipo || 'desconocido'}`)
  }
  return respuesta.text()
}

async function leerJson(ruta, porDefecto) {
  try {
    return JSON.parse(await readFile(ruta, 'utf8'))
  } catch {
    return porDefecto
  }
}

async function main() {
  const fuentes = await leerJson(FUENTES, { fuentes: [] })
  const estado = await leerJson(ESTADO, { version: 1, fuentes: {} })
  const cola = await leerJson(COLA, { version: 1, documentos: [] })
  const nuevasHuellas = { ...estado.fuentes }
  const cambios = []
  const errores = []
  const documentosNuevos = []

  for (const fuente of fuentes.fuentes ?? []) {
    try {
      const html = await descargar(fuente.url)
      const texto = textoPlano(html)
      const hash = huella(texto)
      const anterior = estado.fuentes?.[fuente.id]
      const pdfs = enlacesPdf(html, fuente.url)
      const pdfsAnteriores = new Set(anterior?.pdfs ?? [])
      const pdfsNuevos = pdfs.filter((url) => !pdfsAnteriores.has(url))
      const pdfsEliminados = (anterior?.pdfs ?? []).filter((url) => !pdfs.includes(url))

      if (anterior && anterior.hash !== hash) {
        cambios.push({
          id: fuente.id,
          nombre: fuente.nombre,
          url: fuente.url,
          anterior: anterior.hash,
          actual: hash,
          pdfsNuevos,
          pdfsEliminados,
        })
      }
      if (!anterior) {
        cambios.push({
          id: fuente.id,
          nombre: fuente.nombre,
          url: fuente.url,
          anterior: null,
          actual: hash,
          pdfsNuevos: [],
        })
      }

      for (const url of pdfsNuevos) {
        documentosNuevos.push({
          fuenteId: fuente.id,
          fuenteNombre: fuente.nombre,
          url,
          detectado: HOY,
          estado: 'pendiente',
          tipoSugerido: tipoSugeridoDocumento(url),
          nota: 'Documento nuevo detectado. Revisar antes de proponer preguntas.',
        })
      }

      nuevasHuellas[fuente.id] = {
        nombre: fuente.nombre,
        url: fuente.url,
        hash,
        pdfs,
        comprobado: new Date().toISOString(),
      }
    } catch (error) {
      errores.push({
        id: fuente.id,
        nombre: fuente.nombre,
        url: fuente.url,
        error: error instanceof Error ? error.message : String(error),
      })
      // Un fallo de red no actualiza la huella: no se declara actualizado.
      nuevasHuellas[fuente.id] = estado.fuentes?.[fuente.id] ?? {
        nombre: fuente.nombre,
        url: fuente.url,
        hash: null,
        pdfs: [],
        comprobado: null,
      }
    }
  }

  const urlsExistentes = new Set(cola.documentos.map((documento) => documento.url))
  const colaFinal = {
    version: 1,
    actualizado: HOY,
    documentos: [
      ...documentosNuevos.filter((documento) => !urlsExistentes.has(documento.url)),
      ...cola.documentos,
    ].slice(0, 300),
  }

  const lineas = [
    `# Informe de vigilancia de exámenes · ${HOY}`,
    '',
    `Fuentes revisadas: ${(fuentes.fuentes ?? []).length}.`,
    `Cambios detectados: ${cambios.length}.`,
    `Errores de acceso: ${errores.length}.`,
    `Documentos nuevos en la cola: ${documentosNuevos.length}.`,
    '',
  ]

  if (cambios.length > 0) {
    lineas.push('## Cambios')
    for (const cambio of cambios) {
      lineas.push(
                  `- **${cambio.nombre}**: ${cambio.anterior ? 'la página cambió' : 'primera comprobación'}. ` +
          `${cambio.pdfsNuevos.length} PDF nuevos, ${cambio.pdfsEliminados?.length ?? 0} eliminados. ${cambio.url}`
      )
    }
    lineas.push('')
  }

  if (documentosNuevos.length > 0) {
    lineas.push('## Documentos nuevos')
    for (const documento of documentosNuevos) {
      lineas.push(`- ${documento.fuenteNombre}: ${documento.url}`)
    }
    lineas.push('')
  }

  if (errores.length > 0) {
    lineas.push('## Errores de acceso')
    for (const error of errores) {
      lineas.push(`- **${error.nombre}**: ${error.error}. ${error.url}`)
    }
    lineas.push('')
  }

  lineas.push(
    '## Qué hacer',
    '',
    '1. Abrir cada documento nuevo y comprobar que es oficial y legible.',
    '2. Si se puede reutilizar, preparar propuestas en `revision/preguntas/propuestas.json`.',
    '3. Ejecutar `npm run validar`.',
    '4. Si el cambio es solo de estructura, actualizar las huellas con `node scripts/vigilar-examenes.mjs --actualizar`.',
    '',
    'NAUTEMA no publica preguntas automáticamente.'
  )

  await mkdir(dirname(COLA), { recursive: true })
  await writeFile(COLA, JSON.stringify(colaFinal, null, 2) + '\n')
  await writeFile(INFORME, lineas.join('\n') + '\n')

  if (ACTUALIZAR) {
    await writeFile(
      ESTADO,
      JSON.stringify({ version: 1, actualizado: HOY, fuentes: nuevasHuellas }, null, 2) + '\n'
    )
    console.log('Huellas actualizadas. Revisa antes el informe.')
  } else {
    console.log(lineas.join('\n'))
  }

  if (process.env.GITHUB_OUTPUT) {
    const salida = [
      `cambios=${cambios.length}`,
      `errores=${errores.length}`,
      `documentos=${documentosNuevos.length}`,
    ].join('\n')
    await writeFile(process.env.GITHUB_OUTPUT, salida + '\n', { flag: 'a' })
  }

  if (ESTRICTO && (cambios.length > 0 || errores.length > 0)) process.exitCode = 1
}

main().catch((error) => {
  console.error('La vigilancia ha fallado:', error)
  process.exitCode = 1
})
