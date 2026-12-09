import type { Pregunta } from './tipos'

export type Problema = {
  id: string
  regla: string
  detalle: string
}

export type InformeBanco = {
  total: number
  errores: Problema[]
  avisos: Problema[]
}

const MINIMO_ENUNCIADO = 12
const MINIMO_EXPLICACION = 15
const MINIMO_EXPLICACION_AVISO = 40
const MINIMO_EXPLICACION_GENERAL = 30
const MINIMO_EXPLICACION_GENERAL_AVISO = 60
const MINIMO_FUENTE = 8
const PARECIDO = 0.8

const VACIAS = new Set([
  'para',
  'como',
  'cuando',
  'donde',
  'sobre',
  'entre',
  'desde',
  'hasta',
  'este',
  'esta',
  'estos',
  'estas',
  'debe',
  'deben',
  'puede',
  'pueden',
  'sigue',
  'siguen',
  'otro',
  'otra',
  'otros',
  'otras',
  'todo',
  'toda',
  'todos',
  'todas',
  'tiene',
  'tienen',
  'hace',
  'hacen',
  'mas',
  'menos',
  'muy',
  'sin',
  'con',
  'por',
  'que',
  'los',
  'las',
  'del',
  'una',
  'unos',
  'unas',
  'barco',
  'barcos',
  'caso',
  'situacion',
])

function normalizar(texto: string) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9ñ]+/g, ' ')
    .trim()
}

function terminos(texto: string) {
  return new Set(
    normalizar(texto)
      .split(' ')
      .filter((palabra) => palabra.length > 3 && !VACIAS.has(palabra))
  )
}

function parecido(a: Set<string>, b: Set<string>) {
  if (a.size === 0 || b.size === 0) return 0
  let comunes = 0
  for (const palabra of a) if (b.has(palabra)) comunes += 1
  return comunes / (a.size + b.size - comunes)
}

function revisarPregunta(pregunta: Pregunta, errores: Problema[], avisos: Problema[]) {
  const id = typeof pregunta.id === 'string' && pregunta.id ? pregunta.id : '(sin id)'
  const error = (regla: string, detalle: string) => errores.push({ id, regla, detalle })
  const aviso = (regla: string, detalle: string) => avisos.push({ id, regla, detalle })

  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) {
    error('id', 'El identificador debe usar minúsculas, números y guiones.')
  }

  if (typeof pregunta.enunciado !== 'string' || pregunta.enunciado.trim().length < MINIMO_ENUNCIADO) {
    error('enunciado', 'El enunciado falta o es demasiado corto.')
  } else if (!/[?:.]$/.test(pregunta.enunciado.trim())) {
    aviso('enunciado', 'El enunciado no termina en pregunta.')
  }

  if (!Array.isArray(pregunta.opciones) || pregunta.opciones.length !== 4) {
    error('opciones', 'Cada pregunta debe tener exactamente cuatro opciones.')
  } else {
    const normalizadas = pregunta.opciones.map((opcion) => normalizar(String(opcion)))
    if (normalizadas.some((opcion) => opcion.length === 0)) {
      error('opciones-vacias', 'Hay una opción vacía.')
    }
    if (new Set(normalizadas).size !== normalizadas.length) {
      error('opciones-repetidas', 'Hay dos opciones con el mismo texto.')
    }
  }

  if (
    !Number.isInteger(pregunta.correcta) ||
    !Array.isArray(pregunta.opciones) ||
    pregunta.correcta < 0 ||
    pregunta.correcta >= pregunta.opciones.length
  ) {
    error('correcta', 'El índice de la respuesta correcta está fuera de rango.')
  }

  if (!Array.isArray(pregunta.explicaciones) || pregunta.explicaciones.length !== 4) {
    error('explicaciones', 'Cada pregunta debe tener cuatro explicaciones, una por opción.')
  } else {
    pregunta.explicaciones.forEach((texto, indice) => {
      const limpio = typeof texto === 'string' ? texto.trim() : ''
      if (limpio.length < MINIMO_EXPLICACION) {
        error('explicacion-corta', `La explicación de la opción ${indice + 1} falta o es demasiado corta.`)
      } else if (indice === pregunta.correcta && limpio.length < MINIMO_EXPLICACION_AVISO) {
        aviso('explicacion-breve', 'La explicación de la respuesta correcta es muy breve.')
      }
    })

    const marcadas = pregunta.explicaciones.filter(
      (texto) => typeof texto === 'string' && normalizar(texto).startsWith('correcto')
    )
    if (marcadas.length !== 1) {
      error(
        'correcto',
        `Hay ${marcadas.length} explicaciones que empiezan por «Correcto»; debe haber exactamente una.`
      )
    }
    const deLaCorrecta = pregunta.explicaciones[pregunta.correcta]
    if (typeof deLaCorrecta === 'string' && !normalizar(deLaCorrecta).startsWith('correcto')) {
      error('correcto-desplazado', 'La opción marcada como correcta no es la que explica «Correcto».')
    }
  }

  const general = typeof pregunta.explicacion === 'string' ? pregunta.explicacion.trim() : ''
  if (general.length < MINIMO_EXPLICACION_GENERAL) {
    error('explicacion-general', 'La explicación general falta o es demasiado corta.')
  } else if (general.length < MINIMO_EXPLICACION_GENERAL_AVISO) {
    aviso('explicacion-general-breve', 'La explicación general es muy breve.')
  }

  const fuente = typeof pregunta.fuente === 'string' ? pregunta.fuente.trim() : ''
  if (fuente.length < MINIMO_FUENTE) {
    error('fuente', 'La pregunta no cita una fuente.')
  } else if (!/UT\d|RIPA|RD |Real Decreto|Orden|Ley|Resoluci/i.test(fuente)) {
    aviso('fuente-sin-referencia', 'La fuente no cita una norma ni una unidad concreta.')
  }

  if (/\b(todas|ninguna) (las|de las) anteriores\b/i.test(String(pregunta.enunciado))) {
    aviso('opcion-trampa', 'Usa «todas/ninguna de las anteriores», que suele generar dudas.')
  }
}

export function validarBanco(preguntas: Pregunta[]): InformeBanco {
  const errores: Problema[] = []
  const avisos: Problema[] = []
  const ids = new Set<string>()
  const enunciados = new Map<string, Set<string>>()

  for (const pregunta of preguntas) {
    revisarPregunta(pregunta, errores, avisos)
    if (ids.has(pregunta.id)) {
      errores.push({ id: pregunta.id, regla: 'id-repetido', detalle: 'El identificador está repetido.' })
    }
    ids.add(pregunta.id)
    enunciados.set(pregunta.id, terminos(String(pregunta.enunciado)))
  }

  const lista = Array.from(enunciados.entries())
  for (let i = 0; i < lista.length; i += 1) {
    for (let j = i + 1; j < lista.length; j += 1) {
      const [idA, a] = lista[i]
      const [idB, b] = lista[j]
      if (parecido(a, b) >= PARECIDO) {
        avisos.push({
          id: idA,
          regla: 'duplicado-aproximado',
          detalle: `Se parece mucho a ${idB}. Revisa si son la misma pregunta.`,
        })
      }
    }
  }

  return { total: preguntas.length, errores, avisos }
}

export function validarCobertura(
  porUnidad: Record<string, Pregunta[]>,
  unidadesConocidas: string[],
  unidadesPnb: string[]
): Problema[] {
  const problemas: Problema[] = []

  for (const unidad of unidadesConocidas) {
    const total = porUnidad[unidad]?.length ?? 0
    if (total === 0) {
      problemas.push({ id: unidad, regla: 'unidad-vacia', detalle: 'La unidad no tiene preguntas.' })
    }
  }

  for (const unidad of Object.keys(porUnidad)) {
    if (!unidadesConocidas.includes(unidad)) {
      problemas.push({
        id: unidad,
        regla: 'unidad-desconocida',
        detalle: 'Hay preguntas de una unidad que no existe en el temario.',
      })
    }
  }

  for (const unidad of unidadesPnb) {
    if (!unidadesConocidas.includes(unidad)) {
      problemas.push({
        id: unidad,
        regla: 'pnb-desconocida',
        detalle: 'El PNB incluye una unidad que no está en el PER.',
      })
    }
  }

  return problemas
}
