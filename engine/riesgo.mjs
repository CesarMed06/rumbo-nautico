// Niveles de riesgo para decidir qué podría publicarse sin revisión humana.
//
// En esta tanda la publicación automática está DESACTIVADA. El nivel se
// calcula y se guarda, pero ninguna pregunta llega al banco visible sin el
// paso manual de publicación. Las preguntas asistidas por IA nunca son nivel
// A: la IA no puede aprobarse a sí misma.
export const NIVELES = ['A', 'B', 'C']
export const PUBLICACION_AUTOMATICA = false

export const DESCRIPCION = {
  A: 'Cálculo o conversión verificable por código, con un hecho comprobado de riesgo bajo.',
  B: 'Contenido que necesita contrastar varias fuentes, normativa o casos prácticos.',
  C: 'Cuarentena: seguridad, contradicciones, ambigüedad o evidencia insuficiente.',
}

/**
 * Calcula el nivel con el informe del verificador y los hechos usados.
 * Un error de verificación siempre lleva a C.
 */
export function clasificarRiesgo(pregunta, { informe = null, hechos = [] } = {}) {
  const motivos = []
  if (!informe || informe.aprobada !== true) {
    return { nivel: 'C', motivos: ['La pregunta no supera el verificador.'], publicable: false }
  }
  if (pregunta.revisionIA && pregunta.revisionIA.coincide === false) {
    return { nivel: 'C', motivos: ['La revisión semántica de IA discrepa; cuarentena.'], publicable: false }
  }

  const usados = hechos.filter((hecho) => (pregunta.hechos ?? []).includes(hecho.id))
  if (usados.length === 0) {
    return { nivel: 'C', motivos: ['No hay hechos comprobados que respalden la pregunta.'], publicable: false }
  }
  if (usados.some((hecho) => hecho.riesgo === 'alto')) {
    motivos.push('Algún hecho es de riesgo alto (seguridad o normativa).')
  }
  if (usados.some((hecho) => hecho.estadoVerificacion !== 'comprobado')) {
    motivos.push('Algún hecho no está comprobado.')
  }
  if (usados.some((hecho) => hecho.estadoVerificacion === 'contradictorio' || hecho.estadoVerificacion === 'sustituido')) {
    motivos.push('Algún hecho está sustituido o en contradicción.')
  }
  if (usados.some((hecho) => hecho.estadoVigencia && hecho.estadoVigencia !== 'vigente')) {
    motivos.push('Algún hecho no está vigente.')
  }
  if ((informe.avisos ?? []).some((aviso) => /ambigüedad|distractor/.test(aviso))) {
    motivos.push('El verificador ha señalado ambigüedad o un distractor débil.')
  }
  if (usados.length > 1) motivos.push('La pregunta combina varios hechos.')

  if (motivos.length > 0) {
    return { nivel: 'C', motivos, publicable: false }
  }

  const esIA = pregunta.origenGeneracion === 'ia'
  const soloCalculo = ['calculo', 'conceptual'].includes(pregunta.tipo) && usados.length === 1
  const hechoSeguro = usados[0].riesgo === 'bajo'
  if (esIA) {
    return {
      nivel: 'B',
      motivos: ['Pregunta asistida por IA: requiere revisión humana aunque el cálculo sea correcto.'],
      publicable: PUBLICACION_AUTOMATICA,
    }
  }
  if (soloCalculo && hechoSeguro && (pregunta.dificultad ?? 3) <= 2) {
    return {
      nivel: 'A',
      motivos: ['Cálculo o concepto con un hecho comprobado de riesgo bajo.'],
      publicable: PUBLICACION_AUTOMATICA,
    }
  }

  return {
    nivel: 'B',
    motivos: ['Contenido correcto que todavía requiere revisión humana.'],
    publicable: PUBLICACION_AUTOMATICA,
  }
}

// La publicación automática real sigue apagada en esta tanda, aunque el nivel
// sea A. La función deja el motivo explícito para el informe y el panel.
export function puedePublicarAutomaticamente(clasificacion) {
  if (!PUBLICACION_AUTOMATICA) {
    return { permitido: false, motivo: 'La publicación automática está desactivada en esta tanda.' }
  }
  if (!clasificacion || clasificacion.nivel !== 'A') {
    return { permitido: false, motivo: 'La pregunta no está en el nivel A.' }
  }
  return { permitido: true, motivo: null }
}
