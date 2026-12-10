#!/usr/bin/env node
// Pruebas de escenarios de la auditoría, sobre datos simulados.
// No toca el banco ni el estado real del motor.
import { readFile, writeFile, unlink } from 'node:fs/promises'
import { deflateSync } from 'node:zlib'
import { auditarLote, auditarPregunta } from '../../engine/auditor.mjs'
import { tarjetaPorId } from '../../engine/conocimiento.mjs'
import { construirPregunta } from '../../engine/generador.mjs'
import { investigarFuente, ejecutarInvestigacion, estadoVacio } from '../../engine/investigador.mjs'
import { leerJson } from '../../engine/lib/archivos.mjs'
import { semillaDe } from '../../engine/lib/aleatorio.mjs'
import { aplicarPublicacion, datosVacios, revertirUltimaPublicacion, historialVacio } from '../../engine/publicador.mjs'

const mapa = JSON.parse(await readFile('analisis/mapa-conceptos.json', 'utf8'))
const casos = []
function anotar(id, descripcion, resultado, detalle = '') {
  casos.push({ id, descripcion, resultado, detalle })
  console.log(`${resultado === 'pasa' ? '✔' : '✘'} ${id}: ${descripcion}${detalle ? ' — ' + detalle : ''}`)
}

function pdf(texto = 'BT (Hola) Tj ET') {
  const contenido = deflateSync(Buffer.from(texto, 'latin1'))
  return Buffer.concat([
    Buffer.from('%PDF-1.4\n1 0 obj\n<< /Type /Page >>\nendobj\n2 0 obj\n<< /Length ', 'latin1'),
    Buffer.from(String(contenido.length)),
    Buffer.from(' /Filter /FlateDecode >>\nstream\n'),
    contenido,
    Buffer.from('\nendstream\nendobj\n%%EOF\n'),
  ])
}

const FUENTE = { id: 'prueba', url: 'https://www.transportes.gob.es/examenes', analisisTexto: false }
const PAGINA = `<html><head><title>Exámenes</title></head><body>
<a href="/2026/PER_modelo_A.pdf">Examen</a>
<a href="/2026/SOL_PER_modelo_A.pdf">Solución</a>
</body></html>`

function respuestaPdf(bytes) {
  return {
    ok: true,
    status: 200,
    url: 'https://www.transportes.gob.es/2026/PER_modelo_A.pdf',
    headers: { get: () => 'application/pdf' },
    arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
  }
}

function fetchFijo(pdfBytes = pdf(), html = PAGINA) {
  return async (url) => {
    if (url.endsWith('.pdf')) return respuestaPdf(pdfBytes)
    return {
      ok: true,
      status: 200,
      url: FUENTE.url,
      headers: { get: () => 'text/html; charset=utf-8' },
      arrayBuffer: async () => new TextEncoder().encode(html).buffer,
    }
  }
}

// 1. Ejecución normal y segunda ejecución sin cambios.
const primera = await investigarFuente(FUENTE, null, { fetchImpl: fetchFijo(), dormir: async () => {} })
const segunda = await investigarFuente(FUENTE, primera, { fetchImpl: fetchFijo(), dormir: async () => {} })
anotar(
  'segunda-ejecucion',
  'La segunda pasada no duplica documentos ni vuelve a encolarlos',
  segunda.nuevos.length === 0 && segunda.documentos.length === primera.documentos.length ? 'pasa' : 'falla',
  `${primera.nuevos.length} nuevos → ${segunda.nuevos.length} nuevos`
)

// 2. Fuente inaccesible: no se guarda como comprobación correcta.
const estadoPrevio = {
  ...estadoVacio(),
  fuentes: { prueba: { nombre: 'prueba', url: FUENTE.url, hash: 'huella-vieja', comprobado: '2026-01-01', documentos: [] } },
}
const inaccesible = await ejecutarInvestigacion([FUENTE], estadoPrevio, {
  fetchImpl: async () => ({ ok: false, status: 404 }),
  dormir: async () => {},
})
const fuenteTrasFallo = inaccesible.estado.fuentes.prueba
anotar(
  'fuente-inaccesible',
  'Un 404 conserva huella y fecha y se anota como error',
  fuenteTrasFallo.hash === 'huella-vieja' && fuenteTrasFallo.comprobado === '2026-01-01' && fuenteTrasFallo.estado === 'inaccesible'
    ? 'pasa'
    : 'falla',
  JSON.stringify({ hash: fuenteTrasFallo.hash, estado: fuenteTrasFallo.estado })
)

// 3. Documento repetido en la misma página.
const paginaRepetida = PAGINA.replace(
  '<a href="/2026/SOL_PER_modelo_A.pdf">Solución</a>',
  '<a href="/2026/SOL_PER_modelo_A.pdf">Solución</a><a href="/2026/SOL_PER_modelo_A.pdf">Otra vez</a>'
)
const repetido = await investigarFuente(FUENTE, null, { fetchImpl: fetchFijo(pdf(), paginaRepetida), dormir: async () => {} })
anotar(
  'documento-repetido',
  'Dos enlaces iguales producen un solo documento',
  repetido.documentos.length === 2 ? 'pasa' : 'falla',
  `${repetido.documentos.length} documentos`
)

// 4. El PDF cambia en la misma URL.
const primeraVersion = await investigarFuente(FUENTE, null, {
  fetchImpl: fetchFijo(pdf('BT (Version uno) Tj ET')),
  dormir: async () => {},
})
const segundaVersion = await investigarFuente(FUENTE, primeraVersion, {
  fetchImpl: fetchFijo(pdf('BT (Version dos completamente distinta) Tj ET')),
  dormir: async () => {},
})
const docA = primeraVersion.documentos.find((documento) => documento.tipo === 'cuestionario')
const docB = segundaVersion.documentos.find((documento) => documento.tipo === 'cuestionario')
anotar(
  'pdf-reemplazado',
  'Un PDF nuevo en la misma URL actualiza su huella',
  docA.huella !== docB.huella ? 'pasa' : 'falla',
  docA.huella === docB.huella ? 'la huella antigua se conserva: cambio no detectado' : 'huella actualizada'
)

// 5. Preguntas defectuosas.
const pregunta = construirPregunta(tarjetaPorId('distancia-velocidad-tiempo'), semillaDe('auditoria|defectos'))
function auditar(mutacion, existentes = []) {
  return auditarPregunta({ ...pregunta, ...mutacion }, { existentes, mapa })
}
const defectuosas = [
  ['respuesta-incorrecta', () => auditar({ correcta: (pregunta.correcta + 1) % 4 }), 'recalculo'],
  ['explicacion-contradictoria', () => {
    const explicaciones = [...pregunta.explicaciones]
    explicaciones[pregunta.correcta] = 'No es correcto: esta opción no es la respuesta.'
    return auditar({ explicaciones })
  }, 'explicaciones'],
  ['opciones-repetidas', () => {
    const opciones = [...pregunta.opciones]
    opciones[1] = opciones[0]
    return auditar({ opciones })
  }, 'opciones'],
  ['duplicado', () => auditar({}, [{ id: 'banco-1', enunciado: pregunta.enunciado }]), 'duplicado'],
  ['fuente-insuficiente', () => auditar({ fuente: 'Apuntes' }), 'fuente'],
  ['unidad-inexistente', () => auditar({ unidadId: 'inventada' }), 'unidad'],
  ['calculo-alterado', () => auditar({ opciones: pregunta.opciones.map((texto, i) => (i === pregunta.correcta ? texto.replace(/\d+/, (n) => String(Number(n) + 1)) : texto)) }), 'recalculo'],
  ['normativa-antigua', () => auditar({ fechaComprobacion: '2015-01-01' }), null],
]
for (const [id, ejecutar, esperada] of defectuosas) {
  const informe = ejecutar()
  const detectada = informe.errores.some((error) => error.startsWith(`${esperada}:`))
  anotar(
    `defecto-${id}`,
    esperada ? `El auditor bloquea ${id}` : `El auditor detecta ${id} (no implementado)`,
    detectada ? 'pasa' : 'falla',
    detectada ? '' : informe.errores.join(' | ') || 'sin errores'
  )
}

// 6. Cuarentena y ruta alternativa del publicador.
const lote = auditarLote(
  [pregunta, construirPregunta(tarjetaPorId('ripa-vuelta-encontrada'), semillaDe('auditoria|ripa'))],
  { mapa }
)
const enCuarentena = lote.cuarentena[0]?.pregunta
const publicacionDirecta = aplicarPublicacion(datosVacios(), [enCuarentena])
anotar(
  'publicador-no-verifica',
  'El publicador rechaza una pregunta en cuarentena por sí mismo',
  publicacionDirecta.operacion === null && publicacionDirecta.datos.preguntas.length === 0 ? 'pasa' : 'falla',
  publicacionDirecta.operacion ? 'la publicó sin auditar: solo el CLI audita antes' : ''
)

// 7. Historial y reversión.
const uno = aplicarPublicacion(datosVacios(), [pregunta], { ahora: '2026-12-01T10:00:00.000Z' })
const dos = aplicarPublicacion(uno.datos, [construirPregunta(tarjetaPorId('milla-nautica-metros'), semillaDe('auditoria|milla'))], {
  ahora: '2026-12-02T10:00:00.000Z',
})
const historial = { ...historialVacio(), operaciones: [dos.operacion, uno.operacion] }
const reversion = revertirUltimaPublicacion(dos.datos, historial, { ahora: '2026-12-03T10:00:00.000Z' })
anotar(
  'reversion',
  'La reversión quita solo la última publicación y deja historial',
  reversion.datos.preguntas.length === 1 && reversion.operacion?.tipo === 'reversion' ? 'pasa' : 'falla',
  `${dos.datos.preguntas.length} → ${reversion.datos.preguntas.length}`
)
const reversionDoble = revertirUltimaPublicacion(reversion.datos, reversion.historial)
anotar(
  'reversion-doble',
  'Una segunda reversión no borra preguntas de una publicación anterior',
  reversionDoble.datos.preguntas.length === reversion.datos.preguntas.length ? 'pasa' : 'falla',
  `${reversion.datos.preguntas.length} → ${reversionDoble.datos.preguntas.length}`
)

// 8. Estado corrupto: el lector devuelve el valor por defecto en silencio.
await writeFile('revision/auditoria/corrupto.json', '{ esto no es json')
const leido = await leerJson('revision/auditoria/corrupto.json', { version: 0, fuentes: {} })
await unlink('revision/auditoria/corrupto.json')
anotar(
  'estado-corrupto',
  'Un estado corrupto se detecta y no se sustituye por uno vacío en silencio',
  leido.version === 0 ? 'falla' : 'pasa',
  'leerJson devuelve el valor por defecto: el motor puede continuar con estado vacío'
)

await writeFile('revision/auditoria/escenarios.json', JSON.stringify({ actualizado: new Date().toISOString(), casos }, null, 2) + '\n')
const fallos = casos.filter((caso) => caso.resultado === 'falla').length
console.log(`\n${casos.length - fallos}/${casos.length} casos correctos; ${fallos} hallazgos.`)
