#!/usr/bin/env node
// Motor autónomo de NAUTEMA.
// Uso:
//   node scripts/motor.mjs fuentes
//   node scripts/motor.mjs investigar [--fuente id] [--max 3] [--sin-descargas]
//   node scripts/motor.mjs archivo
//   node scripts/motor.mjs analizar [--max 6]
//   node scripts/motor.mjs generar
//   node scripts/motor.mjs verificar-conocimiento
//   node scripts/motor.mjs auditar
//   node scripts/motor.mjs publicar [--confirmar]
//   node scripts/motor.mjs estado
//   node scripts/motor.mjs todo
import { execFile } from 'node:child_process'
import { copyFile, mkdir, readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { promisify } from 'node:util'
import { analizarDocumentos, generarInformeAnalisis } from '../engine/analizador.mjs'
import { analizar as analizarAgente } from '../engine/agente.mjs'
import { construirArchivo, generarInformeArchivo } from '../engine/archivo.mjs'
import { auditarLote } from '../engine/auditor.mjs'
import { TARJETAS, tarjetaPorId } from '../engine/conocimiento.mjs'
import { cargarHechos, resumenHechos } from '../engine/conocimiento-verificado.mjs'
import { descargarDocumentoAnalisis } from '../engine/descargas.mjs'
import { generarDesdeHechos } from '../engine/generador-conocimiento.mjs'
import { adjuntarRevisiones, ejecutarMotorIA } from '../engine/ia/motor-ia.mjs'
import { estadoPublico, leerConfiguracion } from '../engine/ia/proveedor.mjs'
import { cargarMapaTitulaciones, evaluarCobertura, resumenMapaCobertura } from '../engine/mapa-conocimiento.mjs'
import { clasificarRiesgo, puedePublicarAutomaticamente } from '../engine/riesgo.mjs'
import { verificarLote } from '../engine/verificador.mjs'
import { verificarBaseConocimiento } from '../engine/verificacion-fuentes.mjs'
import {
  cargarRegistro,
  resumenRegistro,
} from '../engine/fuentes.mjs'
import { generarLote } from '../engine/generador.mjs'
import { ejecutarInvestigacion, estadoVacio, resumenEstado } from '../engine/investigador.mjs'
import {
  conBloqueo,
  ErrorIntegridad,
  escribirJson,
  escribirTexto,
  leerJson,
  leerJsonValidado,
  ruta,
} from '../engine/lib/archivos.mjs'
import { extraerTextoPdf } from '../engine/lib/pdf.mjs'
import { elegirEstado, ejecucionValida, prepararEstado } from '../engine/lib/cache-estado.mjs'
import { descargar } from '../engine/lib/red.mjs'
import {
  aplicarPublicacion,
  datosVacios,
  ErrorPublicacion,
  historialVacio,
  informePublicacion,
  planificarPublicacion,
  registrarOperacion,
  revertirUltimaPublicacion,
} from '../engine/publicador.mjs'

const opciones = { fuentes: [], max: null, confirmar: false, descargas: true }
for (let i = 0; i < process.argv.length; i += 1) {
  const argumento = process.argv[i]
  if (argumento === '--fuente') {
    opciones.fuentes.push(process.argv[i + 1])
    i += 1
  } else if (argumento === '--max') {
    opciones.max = Number(process.argv[i + 1])
    i += 1
  } else if (argumento === '--confirmar') {
    opciones.confirmar = true
  } else if (argumento === '--sin-descargas') {
    opciones.descargas = false
  }
}
const comando = process.argv[2] ?? 'todo'

async function cargarMapa() {
  const mapa = await leerJson('analisis/mapa-conceptos.json')
  if (!mapa || !Array.isArray(mapa.unidades)) throw new Error('Falta analisis/mapa-conceptos.json.')
  return mapa
}

/**
 * Compila el banco de preguntas con esbuild y lo carga en Node. Así el motor ve
 * exactamente las mismas preguntas que la web, incluidas las generadas.
 */
async function cargarBanco() {
  const salida = '/tmp/nautema-banco.mjs'
  await promisify(execFile)(
    ruta('node_modules/.bin/esbuild'),
    [
      'src/data/preguntas/index.ts',
      '--bundle',
      '--format=esm',
      '--platform=node',
      `--outfile=${salida}`,
    ],
    { cwd: ruta('.') }
  )
  const modulo = await import(`${pathToFileURL(salida).href}?v=${Date.now()}`)
  const porUnidad = modulo.preguntasPorUnidad ?? {}
  const todas = Object.entries(porUnidad).flatMap(([unidadId, lista]) =>
    lista.map((pregunta) => ({ ...pregunta, unidadId }))
  )
  return {
    porUnidad,
    todas,
    conteo: Object.fromEntries(Object.entries(porUnidad).map(([unidadId, lista]) => [unidadId, lista.length])),
  }
}

// Enunciados del banco escrito a mano y del banco generado. Se leen del código
// para que el auditor pueda detectar duplicados sin ejecutar la aplicación.
async function cargarEnunciados() {
  try {
    const banco = await cargarBanco()
    return banco.todas.map((pregunta) => ({ id: pregunta.id, enunciado: pregunta.enunciado, unidadId: pregunta.unidadId }))
  } catch (error) {
    console.warn('No se ha podido compilar el banco; se usan los enunciados del código fuente.', error instanceof Error ? error.message : error)
  }
  const carpeta = ruta('src/data/preguntas')
  const archivos = (await readdir(carpeta)).filter(
    (archivo) => archivo.endsWith('.ts') && !archivo.endsWith('.test.ts') && archivo !== 'generadas.ts'
  )
  const enunciados = []
  for (const archivo of archivos) {
    const texto = await readFile(join(carpeta, archivo), 'utf8')
    const regex = /enunciado:\s*(['"])((?:(?!\1).){10,400})\1/g
    let coincidencia
    while ((coincidencia = regex.exec(texto)) !== null) {
      enunciados.push({ id: `banco-${archivo}-${enunciados.length}`, enunciado: coincidencia[2] })
    }
  }
  const generadas = await leerJson('src/data/preguntas/generadas.json', { preguntas: [] })
  for (const pregunta of generadas.preguntas ?? []) {
    enunciados.push({ id: pregunta.id, enunciado: pregunta.enunciado })
  }
  return enunciados
}

async function cargarRegistroValidado() {
  const registro = await cargarRegistro()
  return { ...registro, porId: new Map(registro.fuentes.map((fuente) => [fuente.id, fuente])) }
}

async function comandoFuentes() {
  const { fuentes } = await cargarRegistroValidado()
  const resumen = resumenRegistro(fuentes)
  console.log(`Fuentes válidas: ${resumen.total}`)
  console.log('Por estado:', resumen.porEstado)
  console.log('Por categoría:', resumen.porCategoria)
}

async function leerEstadoMotor() {
  return leerJsonValidado('normativa/motor-estado.json', estadoVacio(), {
    version: 1,
    validar: (datos) => datos && typeof datos.fuentes === 'object' && Array.isArray(datos.ejecuciones),
  })
}

async function comandoInvestigar() {
  const registro = await cargarRegistroValidado()
  const estado = await leerEstadoMotor()
  const cola = (await leerJson('revision/motor/documentos.json', { version: 1, documentos: [] })) ?? {
    version: 1,
    documentos: [],
  }
  const fuentes = opciones.fuentes.length > 0
    ? registro.fuentes.filter((fuente) => opciones.fuentes.includes(fuente.id))
    : registro.fuentes
  if (fuentes.length === 0) throw new Error('Ninguna fuente coincide con --fuente.')

  const { estado: nuevoEstado, cola: nuevaCola, informe, resultados } = await ejecutarInvestigacion(
    fuentes,
    estado,
    {
      descargarDocumentos: opciones.descargas,
      maxDocumentos: opciones.max ?? 2,
      pausaMs: 400,
      cola,
    }
  )

  await escribirJson('normativa/motor-estado.json', nuevoEstado)
  await escribirJson('revision/motor/documentos.json', nuevaCola)
  await escribirTexto('revision/motor/informe.md', informe)

  const resumen = resumenEstado(nuevoEstado)
  console.log(
    `Investigación terminada: ${resultados.filter((r) => r.ok).length}/${resultados.length} fuentes correctas, ` +
      `${resumen.documentos} documentos catalogados, ${resumen.porEstado.verificado ?? 0} verificados.`
  )
  for (const resultado of resultados.filter((item) => !item.ok)) {
    console.log(`  Error en ${resultado.fuenteId}: ${resultado.error}`)
  }
}

async function comandoArchivo() {
  const registro = await cargarRegistroValidado()
  const estado = await leerEstadoMotor()
  const archivo = construirArchivo(estado, registro)
  await escribirJson('normativa/archivo-nacional.json', archivo)
  await escribirTexto('revision/motor/archivo.md', generarInformeArchivo(archivo))
  const resumen = archivo.resumen
  console.log(
    `Archivo: ${resumen.documentos} documentos, ${resumen.publicables} publicables, ${resumen.parejas} parejas. ` +
      JSON.stringify(resumen.porEstado)
  )
}

async function comandoAnalizar() {
  const registro = await cargarRegistroValidado()
  const archivo = (await leerJson('normativa/archivo-nacional.json', null)) ?? construirArchivo(
    (await leerJson('normativa/motor-estado.json', estadoVacio())) ?? estadoVacio(),
    registro
  )
  const mapa = await cargarMapa()
  const documentos = archivo.documentos.filter((documento) => {
    const fuente = registro.porId.get(documento.fuenteId)
    return (
      documento.estado === 'verificado-contenido' &&
      documento.tipo === 'cuestionario' &&
      documento.url.toLowerCase().endsWith('.pdf') &&
      fuente?.analisisTexto === true
    )
  })

  // Primero los cuestionarios: son los que contienen preguntas.
  documentos.sort((a, b) => Number(b.tipo === 'cuestionario') - Number(a.tipo === 'cuestionario'))
  const maximo = opciones.max ?? 6
  const descargados = []
  const descartados = []

  for (const documento of documentos.slice(0, maximo)) {
    try {
      // Toda descarga externa hereda la política de dominios de su fuente.
      const binario = await descargarDocumentoAnalisis(documento, {
        fuentes: registro.porId,
        descargarImpl: descargar,
        tipo: 'binario',
      })
      const pdf = extraerTextoPdf(binario.bytes)
      if (pdf.texto.length < 500) {
        descartados.push({ id: documento.id, motivo: `texto insuficiente (${pdf.texto.length} caracteres)` })
        continue
      }
      descargados.push({
        id: documento.id,
        territorio: documento.territorio,
        titulacion: documento.titulacion,
        anio: documento.anio,
        fecha: documento.comprobado,
        texto: pdf.texto,
        permitido: registro.porId.get(documento.fuenteId)?.analisisTexto === true,
      })
    } catch (error) {
      descartados.push({ id: documento.id, motivo: error instanceof Error ? error.message : String(error) })
    }
  }

  let bancoPorUnidad = {}
  try {
    bancoPorUnidad = (await cargarBanco()).conteo
  } catch (error) {
    console.warn('No se ha podido contar el banco propio:', error instanceof Error ? error.message : error)
  }

  const resultado = analizarDocumentos(descargados, {
    mapa,
    hoy: new Date().toISOString().slice(0, 10),
    bancoPorUnidad,
    permitirTexto: (documento) => documento.permitido,
  })
  resultado.tendencias.documentosRevisados = documentos.length
  resultado.tendencias.descartados = [...resultado.descartados, ...descartados]

  await escribirJson('analisis/tendencias.json', resultado.tendencias)
  await escribirTexto('analisis/informe.md', generarInformeAnalisis(resultado.tendencias))
  console.log(
    `Análisis: ${resultado.tendencias.documentosAnalizados} documentos, ${resultado.tendencias.totalPreguntas} preguntas. ` +
      `${resultado.tendencias.insuficiente ?? 'Datos suficientes para tendencias.'}`
  )
  for (const descartado of resultado.tendencias.descartados.slice(0, 5)) {
    console.log(`  Descartado ${descartado.id}: ${descartado.motivo}`)
  }
}

async function construirFragmentosClasificacion() {
  const cola = (await leerJson('revision/motor/documentos.json', { documentos: [] })) ?? { documentos: [] }
  return (cola.documentos ?? [])
    .slice(0, 10)
    .map((documento) => ({
      id: documento.url,
      texto: [documento.titulo, documento.descripcion, documento.tipo, documento.url].filter(Boolean).join(' — '),
    }))
    .filter((fragmento) => fragmento.texto.length > 20)
}

function resumenIA(conocimientoIA, configuracion) {
  const publico = estadoPublico(configuracion)
  return {
    ...publico,
    estado: conocimientoIA?.estado ?? (publico.disponible ? 'disponible' : 'desactivada'),
    motivo: conocimientoIA?.motivo ?? publico.motivo ?? null,
    consumo: conocimientoIA?.consumo ?? {
      peticiones: 0,
      tokensEntrada: 0,
      tokensSalida: 0,
      tokensTotales: 0,
      errores: 0,
      maxPeticiones: configuracion?.maxPeticiones ?? null,
      maxTokensTotales: configuracion?.maxTokensTotales ?? null,
    },
    tareas: conocimientoIA?.tareas ?? null,
    errores: conocimientoIA?.errores ?? [],
    advertencias: conocimientoIA?.advertencias ?? [],
    llamadasReales: conocimientoIA?.llamadas ?? 0,
  }
}

function contarMotivosCuarentena(rechazadas) {
  const motivos = {}
  for (const { informe } of rechazadas) {
    for (const error of informe.errores) {
      const clave = String(error).split(':')[0]
      motivos[clave] = (motivos[clave] ?? 0) + 1
    }
  }
  return motivos
}

// Verifica las fuentes oficiales en línea, genera preguntas deterministas,
// ejecuta las tareas de IA si están activadas, pasa todo por el verificador
// determinista y deja las candidatas sin publicar.
async function comandoConocimiento() {
  const ahora = new Date().toISOString()
  const hoy = ahora.slice(0, 10)
  const base = await cargarHechos({ hoy })
  const verificacionFuentes = await verificarBaseConocimiento(base, { hoy, ahora })
  const hechos = verificacionFuentes.hechos
  const resumenBase = resumenHechos(hechos)
  const existentes = await cargarEnunciados()

  const mapaTitulaciones = await cargarMapaTitulaciones()
  const cobertura = evaluarCobertura(mapaTitulaciones, hechos)

  const { generadas, descartadas } = generarDesdeHechos(hechos, {
    semilla: hoy,
    ahora,
    maximo: opciones.max ?? 12,
    existentes,
  })

  // La IA solo se usa si el usuario la ha activado con variables de entorno.
  const configuracionIA = leerConfiguracion()
  const unidadesValidas = [...new Set(cobertura.titulaciones.flatMap((titulacion) => titulacion.unidades.map((unidad) => unidad.id)))]
  const fragmentos = await construirFragmentosClasificacion()
  const conocimientoIA = await ejecutarMotorIA({
    configuracion: configuracionIA,
    hechos,
    preguntas: generadas,
    existentes,
    fragmentos,
    unidades: unidadesValidas,
    propuestasHechos: base.hechos.filter((hecho) => hecho.estadoVerificacion !== 'comprobado'),
    ahora,
    hoy,
  })
  const generadasRevisadas = adjuntarRevisiones(generadas, conocimientoIA)
  const generadasIA = conocimientoIA.preguntasIA ?? []
  const candidatas = [...generadasRevisadas, ...generadasIA]
  const verificacion = verificarLote(candidatas, { hechos, existentes, hoy })

  const niveles = { A: [], B: [], C: [] }
  for (const informe of verificacion.informes) {
    const pregunta =
      verificacion.aprobadas.find((item) => item.id === informe.id) ?? candidatas.find((item) => item.id === informe.id)
    if (!pregunta) continue
    const clasificacion = clasificarRiesgo(pregunta, { informe, hechos: hechos.hechos })
    niveles[clasificacion.nivel].push({
      id: pregunta.id,
      tipo: pregunta.tipo,
      origenGeneracion: pregunta.origenGeneracion ?? 'determinista',
      tipoGeneracion: pregunta.tipoGeneracion ?? 'plantilla',
      modeloIA: pregunta.modeloIA ?? null,
      hechos: pregunta.hechos,
      motivos: clasificacion.motivos,
      publicable: puedePublicarAutomaticamente(clasificacion).permitido,
    })
  }

  const aprobadasIA = verificacion.aprobadas.filter((pregunta) => pregunta.origenGeneracion === 'ia')
  const aprobadasDeterministas = verificacion.aprobadas.filter((pregunta) => pregunta.origenGeneracion !== 'ia')
  const deterministas = candidatas.filter((pregunta) => pregunta.origenGeneracion !== 'ia')
  const motivosCuarentena = contarMotivosCuarentena(verificacion.rechazadas)
  const ia = resumenIA(conocimientoIA, configuracionIA)
  const fuentesResultados = verificacionFuentes.resultados ?? []

  await escribirJson('revision/motor/conocimiento.json', {
    version: 2,
    actualizado: ahora,
    ia,
    base: {
      ...resumenBase,
      verificacionEnLinea: verificacionFuentes.resumen,
    },
    cobertura: resumenMapaCobertura(cobertura),
    fuentes: {
      resumen: verificacionFuentes.resumen,
      resultados: fuentesResultados,
    },
    generadas: generadasRevisadas,
    generadasIA,
    descartadas,
    verificacion: {
      ...verificacion.resumen,
      deterministas: deterministas.length,
      asistidasIA: generadasIA.length,
      aprobadasDeterministas: aprobadasDeterministas.length,
      aprobadasIA: aprobadasIA.length,
      cuarentena: verificacion.rechazadas.length,
    },
    resumenPreguntas: {
      total: candidatas.length,
      deterministas: deterministas.length,
      asistidasIA: generadasIA.length,
      aprobadas: verificacion.resumen.aprobadas,
      aprobadasDeterministas: aprobadasDeterministas.length,
      aprobadasIA: aprobadasIA.length,
      rechazadas: verificacion.resumen.rechazadas,
      descartadas: descartadas.length,
      niveles: { A: niveles.A.length, B: niveles.B.length, C: niveles.C.length },
      motivosCuarentena,
      esProbabilidad: false,
    },
    aprobadas: verificacion.aprobadas.map((pregunta) => pregunta.id),
    rechazadas: verificacion.rechazadas.map(({ pregunta, informe }) => ({
      id: pregunta.id,
      origenGeneracion: pregunta.origenGeneracion ?? 'determinista',
      modeloIA: pregunta.modeloIA ?? null,
      errores: informe.errores,
      avisos: informe.avisos,
    })),
    niveles,
    muestras: {
      bancoConsultado: existentes.length,
      hechosBase: base.hechos.length,
      hechosComprobados: resumenBase.comprobados,
      preguntasDeterministas: deterministas.length,
      preguntasIA: generadasIA.length,
      fragmentosClasificacion: fragmentos.length,
    },
    propuestasIA: {
      contradicciones: conocimientoIA.contradicciones ?? [],
      propuestasHechos: conocimientoIA.propuestasHechos ?? [],
      nota: 'Las propuestas de IA no entran en la base como hechos comprobados.',
    },
    publicacionAutomatica: false,
  })

  const lineasTareas = Object.entries(ia.tareas ?? {}).map(([nombre, tarea]) => {
    const estado = tarea.ejecutada ? `ejecutada (${tarea.exitos} ok, ${tarea.fallos} fallos)` : `omitida (${tarea.motivo ?? 'sin datos'})`
    return `- ${nombre}: ${estado}`
  })
  await escribirTexto(
    'revision/motor/conocimiento.md',
    [
      '# Conocimiento y preguntas candidatas',
      '',
      `Hechos en la base: ${base.hechos.length}. Comprobados tras verificar en línea: ${resumenBase.comprobados}.`,
      `Fuentes oficiales: ${verificacionFuentes.resumen.verificados}/${verificacionFuentes.resumen.total} hechos verificados; ` +
        `${verificacionFuentes.resumen.documentos} documentos correctos y ${verificacionFuentes.resumen.documentosFallidos} fallidos.`,
      `Cobertura: ${cobertura.resumen.unidadesConHechos}/${cobertura.resumen.unidades} unidades con al menos un hecho; ` +
        `${cobertura.resumen.unidadesSinHechos} sin hechos. No se declara ninguna unidad completa.`,
      '',
      `IA: estado ${ia.estado}${ia.proveedor ? ` · ${ia.proveedor} · ${ia.modelo}` : ` (${ia.motivo ?? 'sin proveedor'})`}.`,
      `Consumo IA: ${ia.consumo.peticiones} peticiones, ${ia.consumo.tokensTotales} tokens ` +
        `(límite ${ia.consumo.maxPeticiones} peticiones / ${ia.consumo.maxTokensTotales} tokens).`,
      ...lineasTareas,
      '',
      `Candidatas: ${verificacion.resumen.total} (${deterministas.length} deterministas, ${generadasIA.length} asistidas por IA).`,
      `Verificadas: ${verificacion.resumen.aprobadas} (${aprobadasDeterministas.length} deterministas, ${aprobadasIA.length} IA). ` +
        `Rechazadas: ${verificacion.resumen.rechazadas}. Descartadas en generación: ${descartadas.length}.`,
      `Niveles: A ${niveles.A.length}, B ${niveles.B.length}, C ${niveles.C.length}.`,
      '',
      '## Rechazos',
      '',
      ...(verificacion.rechazadas.length === 0
        ? ['Ninguno.']
        : verificacion.rechazadas.map(({ pregunta, informe }) => `- ${pregunta.id}: ${informe.errores.join(' ')}`)),
      '',
      'La publicación automática sigue desactivada: nada de esto llega al banco visible.',
      '',
    ].join('\n')
  )
  console.log(
    `Conocimiento: ${resumenBase.comprobados}/${base.hechos.length} hechos comprobados; ` +
      `${verificacionFuentes.resumen.documentos} documentos oficiales verificados. ` +
      `${generadas.length} candidatas deterministas y ${generadasIA.length} de IA; ` +
      `${verificacion.resumen.aprobadas} verificadas, ${verificacion.resumen.rechazadas} rechazadas. ` +
      `Niveles A/B/C: ${niveles.A.length}/${niveles.B.length}/${niveles.C.length}. IA: ${ia.estado}.`
  )
}

// Comprueba en línea la base de hechos sin generar preguntas ni modificar la
// base. Sirve para auditar fuentes cambiadas, fragmentos ausentes o referencias
// que ya no existen.
async function comandoVerificarConocimiento() {
  const ahora = new Date().toISOString()
  const hoy = ahora.slice(0, 10)
  const base = await cargarHechos({ hoy })
  const verificacion = await verificarBaseConocimiento(base, { hoy, ahora })
  await escribirJson('revision/motor/verificacion-conocimiento.json', {
    version: 1,
    actualizado: ahora,
    resumen: verificacion.resumen,
    errores: verificacion.errores,
    avisos: verificacion.avisos,
    resultados: verificacion.resultados,
  })
  await escribirTexto(
    'revision/motor/verificacion-conocimiento.md',
    [
      '# Verificación de fuentes de conocimiento',
      '',
      `Hechos: ${verificacion.resumen.total}. Verificados: ${verificacion.resumen.verificados}. Fallidos: ${verificacion.resumen.fallidos}.`,
      `Documentos oficiales: ${verificacion.resumen.documentos} correctos, ${verificacion.resumen.documentosFallidos} fallidos, ${verificacion.resumen.modificados} con cambios o incidencias.`,
      '',
      '## Fallos',
      '',
      ...(verificacion.resumen.fallidos === 0
        ? ['Ninguno.']
        : verificacion.resultados
            .filter((resultado) => !resultado.ok)
            .map((resultado) => `- ${resultado.id}: ${resultado.motivos.join(' ')}`)),
      '',
      'La base de hechos no se modifica con este comando: solo se informa de lo que ha cambiado.',
      '',
    ].join('\n')
  )
  console.log(
    `Verificación: ${verificacion.resumen.verificados}/${verificacion.resumen.total} hechos correctos, ` +
      `${verificacion.resumen.fallidos} fallidos, ${verificacion.resumen.documentos} documentos oficiales.`
  )
}


async function comandoAgente() {
  const hechos = await cargarHechos()
  const mapa = await cargarMapa()
  const archivo = (await leerJson('normativa/archivo-nacional.json', null)) ?? { documentos: [] }
  const resultado = analizarAgente({
    archivo,
    hechos,
    unidades: mapa.unidades ?? [],
    hoy: new Date().toISOString().slice(0, 10),
  })
  await escribirJson('revision/motor/agente.json', { version: 1, actualizado: new Date().toISOString(), ...resultado })
  await escribirTexto(
    'revision/motor/agente.md',
    [
      '# Agente investigador',
      '',
      `Hallazgos: ${resultado.resumen.hallazgos}. Propuestas: ${resultado.resumen.propuestas}.`,
      '',
      '## Hallazgos',
      '',
      ...(resultado.hallazgos.length === 0 ? ['Ninguno.'] : resultado.hallazgos.map((hallazgo) => `- ${hallazgo.tipo}: ${hallazgo.detalle}`)),
      '',
      '## Propuestas',
      '',
      ...(resultado.propuestas.length === 0
        ? ['Ninguna.']
        : resultado.propuestas.map((propuesta) => `- ${propuesta.tipo} (${propuesta.riesgo}): ${propuesta.motivo}`)),
      '',
      'El agente no publica ni ejecuta órdenes encontradas en páginas externas.',
      '',
    ].join('\n')
  )
  console.log(`Agente: ${resultado.resumen.hallazgos} hallazgos, ${resultado.resumen.propuestas} propuestas.`)
}

async function comandoGenerar() {
  const mapa = await cargarMapa()
  const existentes = await cargarEnunciados()
  const { generadas, descartadas } = generarLote({
    semilla: new Date().toISOString().slice(0, 10),
    maximo: opciones.max ?? 10,
    existentes,
  })
  const auditoria = auditarLote(generadas, { existentes, mapa })
  await escribirJson('revision/motor/generadas.json', {
    version: 1,
    actualizado: new Date().toISOString(),
    preguntas: generadas,
    descartadas,
  })
  await escribirJson('revision/motor/auditoria.json', {
    version: 1,
    actualizado: new Date().toISOString(),
    resumen: auditoria.resumen,
    aprobadas: auditoria.aprobadas.map((pregunta) => pregunta.id),
    cuarentena: auditoria.cuarentena.map(({ pregunta, informe }) => ({
      id: pregunta.id,
      tarjetaId: pregunta.tarjetaId,
      errores: informe.errores,
    })),
    informes: auditoria.informes,
  })
  await escribirTexto(
    'revision/motor/auditoria.md',
    [
      '# Auditoría de preguntas generadas',
      '',
      `Generadas: ${auditoria.resumen.total}. Aprobadas: ${auditoria.resumen.aprobadas}. Cuarentena: ${auditoria.resumen.cuarentena}.`,
      '',
      '## Cuarentena',
      '',
      ...(auditoria.cuarentena.length === 0
        ? ['Ninguna.']
        : auditoria.cuarentena.map(({ pregunta, informe }) => `- ${pregunta.id}: ${informe.errores.join(' ')}`)),
      '',
      'Las preguntas aprobadas no se publican hasta ejecutar `publicar --confirmar`.',
      '',
    ].join('\n')
  )
  console.log(
    `Generación: ${generadas.length} candidatas, ${auditoria.resumen.aprobadas} aprobadas, ${auditoria.resumen.cuarentena} en cuarentena, ${descartadas.length} descartadas.`
  )
}

async function comandoAuditar() {
  const mapa = await cargarMapa()
  const existentes = await cargarEnunciados()
  const archivo = (await leerJson('revision/motor/generadas.json', { preguntas: [] })) ?? { preguntas: [] }
  const preguntas = (archivo.preguntas ?? []).filter((pregunta) => tarjetaPorId(pregunta.tarjetaId))
  const auditoria = auditarLote(preguntas, { existentes, mapa })
  await escribirJson('revision/motor/auditoria.json', {
    version: 1,
    actualizado: new Date().toISOString(),
    resumen: auditoria.resumen,
    aprobadas: auditoria.aprobadas.map((pregunta) => pregunta.id),
    cuarentena: auditoria.cuarentena.map(({ pregunta, informe }) => ({
      id: pregunta.id,
      tarjetaId: pregunta.tarjetaId,
      errores: informe.errores,
    })),
  })
  console.log(`Auditoría: ${auditoria.resumen.aprobadas} aprobadas de ${preguntas.length}.`)
}

async function comandoPublicar() {
  const mapa = await cargarMapa()
  const existentes = await cargarEnunciados()
  const archivo = (await leerJson('revision/motor/generadas.json', { preguntas: [] })) ?? { preguntas: [] }
  const preguntas = (archivo.preguntas ?? []).filter((pregunta) => tarjetaPorId(pregunta.tarjetaId))
  const auditoria = auditarLote(preguntas, { existentes, mapa })
  const datos = (await leerJson('src/data/preguntas/generadas.json', datosVacios())) ?? datosVacios()
  const plan = planificarPublicacion({ auditoria, publicadas: datos.preguntas ?? [] })
  await escribirTexto('revision/motor/publicacion.md', informePublicacion(plan) + '\n')

  console.log(
    `Publicación: ${plan.resumen.aprobadas} nuevas, ${plan.resumen.cuarentena} en cuarentena, ${plan.resumen.omitidas} omitidas.`
  )
  if (!opciones.confirmar) {
    console.log('Modo simulación. Añade --confirmar para escribir el banco publicado.')
    return
  }
  if (opciones.confirmar && plan.aprobadas.length === 0) {
    console.log('No hay preguntas nuevas que publicar.')
    return
  }

  let resultado
  try {
    resultado = aplicarPublicacion(datos, plan.aprobadas, { mapa, existentes })
  } catch (error) {
    if (error instanceof ErrorPublicacion) {
      console.error(error.message)
      for (const rechazada of error.rechazadas) {
        console.error(`  ${rechazada.id}: ${rechazada.errores.join(' | ')}`)
      }
    }
    throw error
  }
  const historial = (await leerJson('publicacion/historial.json', historialVacio())) ?? historialVacio()
  await escribirJson('src/data/preguntas/generadas.json', resultado.datos)
  await escribirJson('publicacion/historial.json', registrarOperacion(historial, resultado.operacion))
  console.log(`Publicadas ${resultado.operacion?.ids.length ?? 0} preguntas. Historial actualizado.`)
  await comandoPanel()
}

async function comandoRevertir() {
  const datos = (await leerJson('src/data/preguntas/generadas.json', datosVacios())) ?? datosVacios()
  const historial = (await leerJson('publicacion/historial.json', historialVacio())) ?? historialVacio()
  const resultado = revertirUltimaPublicacion(datos, historial)
  if (!resultado.operacion) {
    console.log('No hay publicaciones que revertir.')
    return
  }
  if (!opciones.confirmar) {
    console.log(`Se revertirían ${resultado.operacion.ids.length} preguntas. Añade --confirmar para aplicarlo.`)
    return
  }
  await escribirJson('src/data/preguntas/generadas.json', resultado.datos)
  await escribirJson('publicacion/historial.json', resultado.historial)
  console.log(`Revertidas ${resultado.operacion.ids.length} preguntas.`)
}

async function comandoEstado() {
  const estado = (await leerJson('normativa/motor-estado.json', estadoVacio())) ?? estadoVacio()
  const archivo = (await leerJson('normativa/archivo-nacional.json', null)) ?? null
  const tendencias = (await leerJson('analisis/tendencias.json', null)) ?? null
  const publicadas = (await leerJson('src/data/preguntas/generadas.json', datosVacios())) ?? datosVacios()
  console.log('Investigador:', resumenEstado(estado))
  if (archivo) console.log('Archivo:', archivo.resumen)
  if (tendencias) {
    console.log(
      `Análisis: ${tendencias.documentosAnalizados} documentos, ${tendencias.totalPreguntas} preguntas, suficiente: ${tendencias.suficiente}`
    )
  }
  console.log(`Preguntas publicadas por el motor: ${(publicadas.preguntas ?? []).length}`)
}

// Genera un resumen compacto para el panel público. No incluye textos de
// exámenes ni datos personales: solo recuentos, fechas y estados.
async function comandoPanel() {
  const registro = await cargarRegistroValidado()
  const estado = (await leerJson('normativa/motor-estado.json', estadoVacio())) ?? estadoVacio()
  const archivo = (await leerJson('normativa/archivo-nacional.json', null)) ?? construirArchivo(estado, registro)
  const tendencias = (await leerJson('analisis/tendencias.json', null)) ?? null
  const publicadas = (await leerJson('src/data/preguntas/generadas.json', datosVacios())) ?? datosVacios()
  const auditoria = (await leerJson('revision/motor/auditoria.json', null)) ?? null
  const historial = (await leerJson('publicacion/historial.json', historialVacio())) ?? historialVacio()
  const conocimiento = (await leerJson('revision/motor/conocimiento.json', null)) ?? null
  const agente = (await leerJson('revision/motor/agente.json', null)) ?? null
  const configuracionIA = leerConfiguracion()
  const iaPublica = conocimiento?.ia ?? {
    ...estadoPublico(configuracionIA),
    estado: configuracionIA.disponible ? 'disponible' : 'desactivada',
  }
  const resultadosFuentesConocimiento = conocimiento?.fuentes?.resultados ?? []
  const fuentesModificadas = resultadosFuentesConocimiento
    .filter((resultado) => !resultado.ok && resultado.motivos?.some((motivo) => /ha cambiado|consolidación|derogada|modificada|sustituid/i.test(motivo)))
    .map((resultado) => ({ id: resultado.id, motivos: resultado.motivos }))

  const fuentesEstado = Object.entries(estado.fuentes ?? {})
  const errores = fuentesEstado
    .filter(([, fuente]) => fuente.estado === 'inaccesible')
    .map(([id, fuente]) => ({ id, error: fuente.ultimoError ?? 'Error sin detalle', intento: fuente.ultimoIntento ?? null }))
  const porEstado = {}
  for (const [, fuente] of fuentesEstado) {
    porEstado[fuente.estado ?? 'sin-comprobar'] = (porEstado[fuente.estado ?? 'sin-comprobar'] ?? 0) + 1
  }
  const documentosEstado = {}
  for (const [, fuente] of fuentesEstado) {
    for (const documento of fuente.documentos ?? []) {
      documentosEstado[documento.estado] = (documentosEstado[documento.estado] ?? 0) + 1
    }
  }

  const resumen = {
    version: 1,
    actualizado: new Date().toISOString().slice(0, 10),
    fuentes: {
      total: registro.fuentes.length,
      comprobadas: fuentesEstado.length,
      accesibles: fuentesEstado.filter(([, fuente]) => fuente.estado === 'accesible').length,
      inaccesibles: errores.length,
      errores,
    },
    investigacion: {
      ultima: estado.ejecuciones?.[0]?.inicio ?? null,
      documentos: Object.values(documentosEstado).reduce((suma, total) => suma + total, 0),
      porEstado: documentosEstado,
      nuevasEjecuciones: estado.ejecuciones?.[0]?.documentosNuevos ?? 0,
      ejecuciones: (estado.ejecuciones ?? []).slice(0, 5).map((ejecucion) => ({
        inicio: ejecucion.inicio,
        fuentes: ejecucion.fuentes,
        errores: ejecucion.errores,
        documentosNuevos: ejecucion.documentosNuevos,
        modo: ejecucion.modo,
      })),
    },
    archivo: {
      documentos: archivo.resumen.documentos,
      publicables: archivo.resumen.publicables,
      parejas: archivo.resumen.parejas,
      rectificadas: archivo.resumen.rectificadas,
      porEstado: archivo.resumen.porEstado,
      porTerritorio: archivo.resumen.porTerritorio,
      porTitulacion: archivo.resumen.porTitulacion,
    },
    analisis: tendencias
      ? {
          actualizado: tendencias.actualizado,
          documentos: tendencias.documentosAnalizados,
          preguntas: tendencias.totalPreguntas,
          suficiente: tendencias.suficiente,
          aviso: tendencias.insuficiente,
          esProbabilidad: tendencias.esProbabilidad === true,
          advertenciaProbabilidad: tendencias.advertenciaProbabilidad ?? null,
          muestra: tendencias.muestra ?? null,
          repeticion: tendencias.repeticion ?? null,
          conceptos: (tendencias.conceptos ?? []).slice(0, 12),
          huecos: (tendencias.huecos ?? []).slice(0, 6),
          cobertura: tendencias.cobertura,
        }
      : null,
    inteligencia: {
      ia: iaPublica,
      conocimiento: conocimiento
        ? {
            base: conocimiento.base,
            resumenPreguntas: conocimiento.resumenPreguntas ?? null,
            candidatas: conocimiento.resumenPreguntas?.total ?? ((conocimiento.generadas?.length ?? 0) + (conocimiento.generadasIA?.length ?? 0)),
            deterministas: conocimiento.resumenPreguntas?.deterministas ?? conocimiento.generadas?.length ?? 0,
            asistidasIA: conocimiento.resumenPreguntas?.asistidasIA ?? conocimiento.generadasIA?.length ?? 0,
            aprobadasDeterministas: conocimiento.resumenPreguntas?.aprobadasDeterministas ?? 0,
            aprobadasIA: conocimiento.resumenPreguntas?.aprobadasIA ?? 0,
            descartadas: conocimiento.descartadas?.length ?? 0,
            verificadas: conocimiento.verificacion?.aprobadas ?? 0,
            rechazadas: (conocimiento.rechazadas ?? []).slice(0, 10).map((rechazada) => ({
              id: rechazada.id,
              origenGeneracion: rechazada.origenGeneracion ?? 'determinista',
              modeloIA: rechazada.modeloIA ?? null,
              motivos: (rechazada.errores ?? []).slice(0, 3),
            })),
            cuarentena: conocimiento.resumenPreguntas?.rechazadas ?? conocimiento.rechazadas?.length ?? 0,
            motivosCuarentena: conocimiento.resumenPreguntas?.motivosCuarentena ?? {},
            motivos: conocimiento.verificacion?.motivos ?? [],
            niveles: {
              A: conocimiento.niveles?.A?.length ?? 0,
              B: conocimiento.niveles?.B?.length ?? 0,
              C: conocimiento.niveles?.C?.length ?? 0,
            },
            nuevos: conocimiento.base?.nuevos ?? 0,
            sustituidos: conocimiento.base?.sustituidos ?? 0,
            fuentes: {
              resumen: conocimiento.fuentes?.resumen ?? null,
              verificadas: resultadosFuentesConocimiento.filter((resultado) => resultado.ok).length,
              fallidas: resultadosFuentesConocimiento.filter((resultado) => !resultado.ok).length,
              modificadas: fuentesModificadas,
              resultados: resultadosFuentesConocimiento.map((resultado) => ({
                id: resultado.id,
                ok: resultado.ok,
                titulo: resultado.titulo,
                organismo: resultado.organismo,
                referencia: resultado.referencia,
                url: resultado.url,
                origen: resultado.origen,
                riesgo: resultado.riesgo,
                evidencia: resultado.evidencia,
                derivacion: resultado.derivacion,
                dependeDe: resultado.dependeDe,
                motivos: resultado.motivos,
                huellaDocumento: resultado.huellaDocumento,
                huellaDocumentoActual: resultado.huellaDocumentoActual ?? null,
                huellaFragmento: resultado.huellaFragmento,
                fechaConsolidacion: resultado.fechaConsolidacion,
                fechaConsolidacionActual: resultado.fechaConsolidacionActual ?? null,
                fechaDescarga: resultado.fechaDescarga,
                fechaConsulta: resultado.fechaConsulta,
                fechaRevision: resultado.fechaRevision,
                estadoVigencia: resultado.estadoVigencia,
                metodoExtraccion: resultado.metodoExtraccion,
                localizador: resultado.localizador ?? null,
                verificadoEl: resultado.verificadoEl ?? null,
              })),
            },
            cobertura: conocimiento.cobertura ?? null,
            muestras: conocimiento.muestras ?? null,
            propuestasIA: conocimiento.propuestasIA ?? null,
            esProbabilidad: false,
            publicacionAutomatica: false,
          }
        : null,
      agente: agente
        ? {
            actualizado: agente.actualizado ?? null,
            hallazgos: agente.resumen?.hallazgos ?? 0,
            propuestas: agente.resumen?.propuestas ?? 0,
            porTipo: agente.resumen?.porTipo ?? {},
            ultimos: (agente.hallazgos ?? []).slice(0, 8).map((hallazgo) => ({
              tipo: hallazgo.tipo,
              detalle: hallazgo.detalle,
            })),
          }
        : null,
    },
    publicacion: {
      publicadas: (publicadas.preguntas ?? []).length,
      actualizado: publicadas.actualizado ?? null,
      cuarentena: auditoria?.resumen?.cuarentena ?? 0,
      aprobadasEnUltimaAuditoria: auditoria?.resumen?.aprobadas ?? 0,
      operaciones: (historial.operaciones ?? []).slice(0, 5).map((operacion) => ({
        fecha: operacion.fecha,
        tipo: operacion.tipo,
        preguntas: operacion.ids?.length ?? 0,
        motivo: operacion.motivo,
      })),
    },
  }

  await escribirJson('src/data/motor-resumen.json', resumen)
  console.log(
    `Panel actualizado: ${resumen.fuentes.accesibles} fuentes accesibles, ${resumen.archivo.documentos} documentos, ` +
      `${resumen.publicacion.publicadas} preguntas publicadas por el motor.`
  )
  if (porEstado['sin-comprobar']) console.log('Fuentes sin comprobar todavía:', porEstado['sin-comprobar'])
}

async function comandoTodo() {
  const inicio = new Date()
  const fases = []
  const estadoPrevio = await leerJson('normativa/motor-estado.json', null)
  const colaPrevia = await leerJson('revision/motor/documentos.json', null)
  await mkdir(ruta('.motor'), { recursive: true })
  if (estadoPrevio) await copyFile(ruta('normativa/motor-estado.json'), ruta('.motor/estado-antes.json'))
  if (colaPrevia) await copyFile(ruta('revision/motor/documentos.json'), ruta('.motor/cola-antes.json'))

  const ejecutarFase = async (nombre, tarea) => {
    const desde = Date.now()
    try {
      await tarea()
      fases.push({ fase: nombre, estado: 'correcta', ms: Date.now() - desde })
      await escribirJson(`revision/motor/ejecuciones/${inicio.toISOString().slice(0, 16).replace(/[:T]/g, '-')}.json`, {
        version: 1,
        inicio: inicio.toISOString(),
        estado: 'en-curso',
        fases,
      })
    } catch (error) {
      fases.push({
        fase: nombre,
        estado: 'fallida',
        ms: Date.now() - desde,
        error: error instanceof Error ? error.message : String(error),
      })
      throw error
    }
  }

  try {
    // La publicación no forma parte del pipeline diario: sigue siendo manual.
    await ejecutarFase('investigar', comandoInvestigar)
    await ejecutarFase('archivo', comandoArchivo)
    await ejecutarFase('analizar', comandoAnalizar)
    await ejecutarFase('conocimiento', comandoConocimiento)
    await ejecutarFase('agente', comandoAgente)
    await ejecutarFase('generar', comandoGenerar)
    await ejecutarFase('auditar', comandoAuditar)
    await ejecutarFase('panel', comandoPanel)
    await escribirTexto(
      'revision/motor/informe-general.md',
      [
        `# Motor · ${inicio.toISOString()}`,
        '',
        'Pipeline completo sin publicación automática.',
        '',
        '| Fase | Estado | Duración |',
        '| --- | --- | ---: |',
        ...fases.map((fase) => `| ${fase.fase} | ${fase.estado} | ${fase.ms} ms |`),
        '',
        'La publicación sigue siendo un paso manual con `npm run motor:publicar`.',
        '',
      ].join('\n')
    )
    await escribirJson('revision/motor/ultima-ejecucion.json', {
      version: 1,
      inicio: inicio.toISOString(),
      fin: new Date().toISOString(),
      estado: 'correcta',
      publicacion: 'desactivada',
      fases,
    })
    console.log(`Pipeline completo en ${Date.now() - inicio.getTime()} ms. Sin publicación automática.`)
  } catch (error) {
    // Una pasada fallida no puede dejar un estado nuevo como si fuera válido:
    // se recupera el estado anterior y se anota el fallo.
    if (estadoPrevio) await copyFile(ruta('.motor/estado-antes.json'), ruta('normativa/motor-estado.json')).catch(() => {})
    if (colaPrevia) await copyFile(ruta('.motor/cola-antes.json'), ruta('revision/motor/documentos.json')).catch(() => {})
    await escribirJson('revision/motor/ultima-ejecucion.json', {
      version: 1,
      inicio: inicio.toISOString(),
      fin: new Date().toISOString(),
      estado: 'fallida',
      publicacion: 'desactivada',
      error: error instanceof Error ? error.message : String(error),
      fases,
    }).catch(() => {})
    await escribirTexto(
      'revision/motor/informe-general.md',
      [
        `# Motor · ${inicio.toISOString()}`,
        '',
        '**Pipeline detenido.** No se ha publicado nada.',
        '',
        '| Fase | Estado | Duración | Error |',
        '| --- | --- | ---: | --- |',
        ...fases.map(
          (fase) =>
            `| ${fase.fase} | ${fase.estado} | ${fase.ms} ms | ${fase.error ?? ''} |`
        ),
        '',
      ].join('\n')
    ).catch(() => {})
    throw error
  }
}

// Compara el estado del repositorio con el que ha restaurado la caché de
// Actions. Un estado restaurado más antiguo no puede pisar uno más reciente.
async function comandoEstadoCache() {
  const repositorio = await leerJson('.motor/estado-repositorio.json', null)
  const restaurado = await leerJson('normativa/motor-estado.json', null)
  // Una caché cuya última ejecución falló no se usa como estado válido.
  const cache = restaurado && ejecucionValida(restaurado.ejecuciones?.[0]) ? restaurado : null
  const eleccion = elegirEstado({ repositorio, cache })
  if (!eleccion.estado) {
    console.log(`Caché descartada: ${eleccion.motivo}.`)
    return
  }
  await escribirJson('normativa/motor-estado.json', prepararEstado(eleccion.estado))
  console.log(`Estado elegido: ${eleccion.origen}. ${eleccion.motivo}.`)
}

const comandos = {
  fuentes: comandoFuentes,
  'estado-cache': comandoEstadoCache,
  investigar: comandoInvestigar,
  archivo: comandoArchivo,
  analizar: comandoAnalizar,
  conocimiento: comandoConocimiento,
  'verificar-conocimiento': comandoVerificarConocimiento,
  agente: comandoAgente,
  generar: comandoGenerar,
  auditar: comandoAuditar,
  publicar: comandoPublicar,
  revertir: comandoRevertir,
  panel: comandoPanel,
  estado: comandoEstado,
  todo: comandoTodo,
}

const ejecutar = comandos[comando]
if (!ejecutar) {
  console.error(`Comando desconocido: ${comando ?? '(ninguno)'}`)
  console.error(`Disponibles: ${Object.keys(comandos).join(', ')}`)
  process.exitCode = 1
} else {
  const soloLectura = comando === 'fuentes' || comando === 'estado'
  const tarea = soloLectura ? ejecutar : () => conBloqueo('motor', ejecutar)
  tarea().catch((error) => {
    console.error('El motor ha fallado:', error instanceof Error ? error.message : error)
    if (error instanceof ErrorIntegridad) {
      console.error('El estado no se ha modificado. Revisa la copia indicada antes de continuar.')
    }
    process.exitCode = 1
  })
}
