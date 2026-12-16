// Verificador semántico.
//
// Comprueba lo que el auditor antiguo no podía comprobar: que la respuesta
// coincide con el hecho citado, que la explicación no se contradice con la
// opción marcada, que no hay ambigüedad ni duplicados semánticos y que la
// fuente existe en la base de conocimiento. Para los hechos derivados no se
// exige una cita literal: se comprueban sus dependencias.
//
// No se apoya en el generador para recalcular: repite los cálculos por su
// cuenta. La revisión de IA es solo un aviso adicional; nunca aprueba sola.
import {
  esHechoDerivado,
  hechoPorId,
  huellaEvidencia,
  urlOficialPermitida,
} from './conocimiento-verificado.mjs'

const ABSOLUTOS = /\b(siempre|nunca|solamente|únicamente|en todos los casos)\b/i
const COPIA = /https?:\/\/|\bexamen oficial\b|modelo [a-d]\b/i
const NUMERO = /\d/

function normalizar(texto) {
  return String(texto ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function terminos(texto) {
  return new Set(normalizar(texto).split(' ').filter((palabra) => palabra.length > 3))
}

function jaccard(a, b) {
  const primero = terminos(a)
  const segundo = terminos(b)
  if (primero.size === 0 || segundo.size === 0) return 0
  let comunes = 0
  for (const palabra of primero) if (segundo.has(palabra)) comunes += 1
  return comunes / (primero.size + segundo.size - comunes)
}

function valorNumerico(texto) {
  const encontrados = String(texto).match(/-?\d+(?:[.,]\d+)?/g)
  if (!encontrados || encontrados.length !== 1) return null
  return Number(encontrados[0].replace(',', '.'))
}

function numerosDe(texto) {
  return (String(texto).match(/-?\d+(?:[.,]\d+)?/g) ?? []).map((valor) => Number(valor.replace(',', '.')))
}

/**
 * Cálculo independiente por tipo de hecho. No reutiliza las tablas ni las
 * plantillas del generador: repite aquí las reglas oficiales. Si no se puede
 * comprobar, devuelve `null` y la pregunta va a cuarentena.
 */
export function calcularEsperado(pregunta) {
  const hechoId = pregunta.hechos?.[0]
  const valores = numerosDe(pregunta.enunciado)
  const texto = normalizar(pregunta.enunciado)
  if (hechoId === 'milla-nautica-metros' && valores.length >= 1) return valores[0] * 1852
  if (hechoId === 'nudo-milla-por-hora' && valores.length >= 1) return valores[0] * 1852
  if (hechoId === 'distancia-velocidad-tiempo' && valores.length >= 2) return valores[0] * valores[1]
  if (hechoId === 'tiempo-distancia-velocidad' && valores.length >= 2) {
    // «a X nudos ... Y millas» → minutos
    return (valores[1] / valores[0]) * 60
  }
  if (hechoId === 'velocidad-media' && valores.length >= 2) return valores[0] / valores[1]
  if (hechoId === 'conversion-horas-minutos' && valores.length >= 1) return valores[0] * 60
  if (hechoId === 'fondeo-longitud-linea' && valores.length >= 1) return valores[0] * 5
  if (hechoId === 'fondeo-cadena' && valores.length >= 1) return valores[0]
  if (hechoId === 'seguridad-bengalas' && valores.length >= 1) {
    const zona = valores[0]
    const tabla = { 1: 6, 2: 6, 3: 6, 4: 3, 5: 3, 6: 3 }
    return tabla[zona] ?? null
  }
  if (hechoId === 'seguridad-extintores' && valores.length >= 1) {
    const eslora = valores[0]
    if (eslora < 10) return 1
    if (eslora < 15) return 1
    if (eslora < 20) return 2
    if (eslora <= 24) return 3
    return null
  }
  if (hechoId === 'zonas-navegacion' && valores.length >= 1) {
    const zona = valores[0]
    if (texto.includes('abrigo') || texto.includes('playa')) {
      return { 5: 5, 6: 2 }[zona] ?? null
    }
    return { 2: 60, 3: 25, 4: 12 }[zona] ?? null
  }
  if (hechoId === 'examen-pnb') return 17
  if (hechoId === 'radio-vhf-salvamento') return 16
  return null
}

function comprobarCalculo(pregunta, errores, avisos) {
  if (pregunta.tipo !== 'calculo') return true
  const esperado = calcularEsperado(pregunta)
  if (esperado === null) {
    errores.push('calculo: no se ha podido comprobar la cifra de la pregunta.')
    return false
  }
  const marcada = valorNumerico(pregunta.opciones?.[pregunta.correcta] ?? '')
  if (marcada === null) {
    errores.push('calculo: la opción correcta no contiene una única cifra.')
    return false
  }
  if (Math.abs(marcada - esperado) > 0.01) {
    errores.push(`calculo: la opción marcada es ${marcada} y el cálculo independiente da ${esperado}.`)
    return false
  }
  const distractores = pregunta.opciones.filter((_, indice) => indice !== pregunta.correcta)
  if (distractores.some((opcion) => Math.abs((valorNumerico(opcion) ?? Infinity) - esperado) < 0.01)) {
    errores.push('calculo: hay un distractor con el mismo valor que la respuesta.')
    return false
  }
  return true
}

function comprobarEstructura(pregunta, errores) {
  const opciones = pregunta.opciones ?? []
  if (!Array.isArray(opciones) || opciones.length !== 4) {
    errores.push('estructura: se esperaban cuatro opciones.')
    return false
  }
  if (new Set(opciones.map((opcion) => normalizar(opcion))).size !== 4) {
    errores.push('estructura: hay opciones repetidas.')
  }
  if (!Number.isInteger(pregunta.correcta) || pregunta.correcta < 0 || pregunta.correcta > 3) {
    errores.push('estructura: el índice de la respuesta no es válido.')
  }
  const explicaciones = pregunta.explicaciones ?? []
  if (!Array.isArray(explicaciones) || explicaciones.length !== 4) {
    errores.push('estructura: falta una explicación por opción.')
  }
  return errores.length === 0
}

function comprobarCoherencia(pregunta, errores, avisos) {
  const explicaciones = pregunta.explicaciones ?? []
  const correctas = explicaciones.filter((texto) => /^\s*correcto\b/i.test(texto))
  if (correctas.length !== 1) {
    errores.push(`explicaciones: hay ${correctas.length} marcadas como correctas.`)
    return
  }
  if (!/^\s*correcto\b/i.test(explicaciones[pregunta.correcta] ?? '')) {
    errores.push('explicaciones: la opción marcada como correcta no lo explica.')
  }
  const incorrectas = explicaciones.filter((_, indice) => indice !== pregunta.correcta)
  if (incorrectas.some((texto) => /^\s*correcto\b/i.test(texto))) {
    errores.push('explicaciones: una opción incorrecta se explica como correcta.')
  }
  if (incorrectas.filter((texto) => /^\s*no es correcto\b/i.test(texto)).length < 3) {
    avisos.push('explicaciones: alguna opción incorrecta no razona el error.')
  }
  if (explicaciones.some((texto) => normalizar(texto).length < 10)) {
    avisos.push('explicaciones: hay una explicación demasiado corta.')
  }
}

function comprobarFuente(pregunta, hechos, errores, avisos) {
  const usados = (pregunta.hechos ?? []).map((id) => hechoPorId(hechos, id)).filter(Boolean)
  if (usados.length === 0) {
    errores.push('fuente: la pregunta no cita ningún hecho de la base.')
    return false
  }
  if (usados.some((hecho) => hecho.estadoVerificacion !== 'comprobado')) {
    errores.push('fuente: algún hecho citado no está comprobado.')
  }
  if (usados.some((hecho) => hecho.estadoVerificacion === 'sustituido')) {
    errores.push('fuente: algún hecho citado está sustituido por normativa posterior.')
  }
  if (usados.some((hecho) => hecho.estadoVerificacion === 'contradictorio')) {
    errores.push('fuente: hay una contradicción entre fuentes.')
  }
  for (const hecho of usados) {
    if (!hecho.fuente?.url || !urlOficialPermitida(hecho.fuente.url)) {
      errores.push('fuente: la URL del hecho no pertenece a una fuente oficial autorizada.')
    }
    if (hecho.estadoVigencia && hecho.estadoVigencia !== 'vigente') {
      errores.push('fuente: el hecho citado no está vigente.')
    }
    if (esHechoDerivado(hecho)) {
      const dependencias = Array.isArray(hecho.dependeDe) ? hecho.dependeDe : []
      if (dependencias.length === 0) {
        errores.push('fuente: el hecho derivado no declara sus dependencias.')
      }
      for (const id of dependencias) {
        const dependencia = hechoPorId(hechos, id)
        if (!dependencia) {
          errores.push(`fuente: la dependencia ${id} no existe en la base.`)
        } else if (dependencia.estadoVerificacion !== 'comprobado') {
          errores.push(`fuente: la dependencia ${id} no está comprobada.`)
        }
      }
      if (String(hecho.derivacion ?? '').trim().length < 10) {
        errores.push('fuente: el hecho derivado no explica su derivación.')
      }
      if (String(hecho.evidencia ?? '').trim().length > 0 && !hecho.huellaFragmento) {
        // Una fórmula derivada no debe llevar una cita literal sin huella.
        avisos.push('fuente: el hecho derivado incluye texto de evidencia; no es una cita literal.')
      }
    } else {
      if (huellaEvidencia(hecho.evidencia) !== hecho.huellaFragmento) {
        errores.push('fuente: la evidencia del hecho no coincide con su huella.')
      }
      if (!hecho.huellaDocumento || !/^[0-9a-f]{64}$/.test(hecho.huellaDocumento)) {
        errores.push('fuente: falta la huella del documento oficial.')
      }
      if (hecho.metodoExtraccion === 'manual') {
        errores.push('fuente: un hecho comprobado no puede tener extracción manual.')
      }
    }
  }
  const urls = new Set(usados.map((hecho) => hecho.fuente?.url).filter(Boolean))
  if (!urls.has(pregunta.fuenteUrl)) {
    errores.push('fuente: la URL no coincide con la fuente del hecho citado.')
  }
  if (usados.every((hecho) => normalizar(pregunta.referencia) !== normalizar(hecho.fuente?.referencia))) {
    avisos.push('fuente: la referencia no coincide literalmente con la del hecho.')
  }
  return true
}

function comprobarVigencia(pregunta, hechos, errores, avisos, hoy) {
  const usados = (pregunta.hechos ?? []).map((id) => hechoPorId(hechos, id)).filter(Boolean)
  for (const hecho of usados) {
    if (hecho.vigenciaDesde && new Date(`${hecho.vigenciaDesde}T00:00:00Z`) > new Date(`${hoy}T12:00:00Z`)) {
      errores.push('vigencia: el hecho todavía no está en vigor.')
    }
    if (hecho.estadoVerificacion === 'historico') {
      errores.push('vigencia: el hecho citado es histórico.')
    }
    if (hecho.estadoVigencia && hecho.estadoVigencia !== 'vigente') {
      errores.push('vigencia: el hecho citado no está vigente.')
    }
    if (hecho.fechaRevision) {
      const meses = (new Date(hoy).getTime() - new Date(`${hecho.fechaRevision}T00:00:00Z`).getTime()) / (30.44 * 86_400_000)
      if (meses > 24) avisos.push(`vigencia: la revisión del hecho tiene ${Math.round(meses)} meses.`)
    }
  }
}

function comprobarDistractores(pregunta, errores, avisos) {
  const opciones = pregunta.opciones ?? []
  const absurdas = opciones.filter((opcion) => /todas las anteriores|ninguna de las anteriores|^0$|ninguno$/i.test(String(opcion).trim()))
  if (absurdas.length > 0) {
    errores.push('distractor: una opción es una trampa o un valor vacío.')
  }
  const conAbsolutos = opciones.filter((opcion) => ABSOLUTOS.test(String(opcion)))
  if (conAbsolutos.length >= 3) avisos.push('ambigüedad: tres opciones usan absolutos.')
  if (opciones.some((opcion) => String(opcion).trim().length < 2)) {
    errores.push('distractor: hay una opción demasiado corta.')
  }
}

function comprobarAmbiguedad(pregunta, avisos, errores) {
  if (/todas? (las|de las) anteriores|ninguna (de las )?anteriores/i.test(pregunta.enunciado ?? '')) {
    errores.push('ambigüedad: el enunciado usa «todas las anteriores».')
  }
  if (!/[?.]$/.test(String(pregunta.enunciado ?? '').trim())) {
    avisos.push('ambigüedad: el enunciado no termina en pregunta.')
  }
  if (COPIA.test(pregunta.enunciado ?? '')) {
    errores.push('originalidad: el enunciado cita un examen o una URL.')
  }
}

function comprobarIA(pregunta, errores, avisos) {
  const esIA = pregunta.origenGeneracion === 'ia'
  if (pregunta.revisionIA && pregunta.revisionIA.coincide === false) {
    errores.push('revision-ia: el revisor semántico discrepa de la pregunta; va a cuarentena.')
  }
  if (pregunta.originalidadIA && pregunta.originalidadIA.original === false) {
    errores.push('originalidad-ia: el revisor considera que no es original; va a cuarentena.')
  }
  if (!esIA) return
  if ((pregunta.origenGeneracion === 'ia') && !pregunta.modeloIA) {
    avisos.push('ia: la pregunta no registra el modelo utilizado.')
  }
  const opciones = pregunta.opciones ?? []
  if (opciones.some((opcion) => COPIA.test(String(opcion)))) {
    errores.push('originalidad: una opción asistida por IA cita una URL o un examen.')
  }
  if (pregunta.tipo !== 'calculo' && opciones.some((opcion) => NUMERO.test(String(opcion)))) {
    errores.push('ia: una pregunta asistida por IA con opciones numéricas no se puede recalcular; va a cuarentena.')
  }
}

function comprobarDuplicados(pregunta, existentes, errores, avisos) {
  for (const existente of existentes) {
    if (existente.id === pregunta.id) continue
    const parecido = jaccard(pregunta.enunciado, existente.enunciado)
    if (parecido >= 0.9) {
      errores.push(`duplicado: se parece demasiado a ${existente.id} (${parecido.toFixed(2)}).`)
      continue
    }
    // Misma estructura numérica y mismas opciones: es la misma pregunta con
    // otros números, no una pregunta nueva.
    const mismosNumeros =
      JSON.stringify(numerosDe(pregunta.enunciado)) === JSON.stringify(numerosDe(existente.enunciado)) &&
      JSON.stringify([...(pregunta.opciones ?? [])].sort()) === JSON.stringify([...(existente.opciones ?? [])].sort())
    if (parecido >= 0.7 && mismosNumeros) {
      errores.push(`duplicado: misma pregunta que ${existente.id} con otros números.`)
    } else if (parecido >= 0.7) {
      avisos.push(`parecido: comparte estructura con ${existente.id} (${parecido.toFixed(2)}).`)
    }
  }
}

export function verificarPregunta(pregunta, { hechos, existentes = [], hoy = new Date().toISOString().slice(0, 10) } = {}) {
  const errores = []
  const avisos = []
  const base = hechos ?? { hechos: [] }

  const estructuraOk = comprobarEstructura(pregunta, errores)
  if (estructuraOk) {
    comprobarCoherencia(pregunta, errores, avisos)
    comprobarCalculo(pregunta, errores, avisos)
  }
  comprobarIA(pregunta, errores, avisos)
  comprobarFuente(pregunta, base, errores, avisos)
  comprobarVigencia(pregunta, base, errores, avisos, hoy)
  comprobarDistractores(pregunta, errores, avisos)
  comprobarAmbiguedad(pregunta, avisos, errores)
  comprobarDuplicados(pregunta, existentes, errores, avisos)

  return {
    id: pregunta.id,
    aprobada: errores.length === 0,
    errores,
    avisos,
    comprobaciones: {
      estructura: !errores.some((error) => /^(estructura|explicaciones):/.test(error)),
      calculoIndependiente: !errores.some((error) => error.startsWith('calculo:')),
      fuenteTrazable: !errores.some((error) => error.startsWith('fuente:')),
      vigente: !errores.some((error) => error.startsWith('vigencia:')),
      distractores: !errores.some((error) => error.startsWith('distractor:')),
      sinDuplicado: !errores.some((error) => error.startsWith('duplicado:')),
      sinAlertaIA: !errores.some((error) => error.startsWith('revision-ia:') || error.startsWith('originalidad-ia:') || error.startsWith('ia:')),
    },
  }
}

export function verificarLote(preguntas, { hechos, existentes = [], hoy } = {}) {
  const aprobadas = []
  const rechazadas = []
  const informes = []
  const acumuladas = [...existentes]
  for (const pregunta of preguntas) {
    const informe = verificarPregunta(pregunta, { hechos, existentes: acumuladas, hoy })
    informes.push(informe)
    if (informe.aprobada) {
      aprobadas.push(pregunta)
      acumuladas.push(pregunta)
    } else {
      rechazadas.push({ pregunta, informe })
    }
  }
  return {
    aprobadas,
    rechazadas,
    informes,
    resumen: {
      total: preguntas.length,
      aprobadas: aprobadas.length,
      rechazadas: rechazadas.length,
      motivos: rechazadas.flatMap(({ informe }) => informe.errores.map((error) => error.split(':')[0])),
    },
  }
}
