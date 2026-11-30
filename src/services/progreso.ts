export type Resultado = {
  aciertos: number
  total: number
  fecha: string
}

export function leerResultado(unidadId: string): Resultado | null {
  const guardado = localStorage.getItem(`rumbo:test:${unidadId}`)
  if (!guardado) return null
  try {
    return JSON.parse(guardado) as Resultado
  } catch {
    return null
  }
}

export function guardarResultado(unidadId: string, resultado: Resultado) {
  const anterior = leerResultado(unidadId)
  const nuevo = resultado.aciertos / resultado.total
  if (!anterior || nuevo > anterior.aciertos / anterior.total) {
    localStorage.setItem(`rumbo:test:${unidadId}`, JSON.stringify(resultado))
  }
}
