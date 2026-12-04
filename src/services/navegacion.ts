export type Signo = 'E' | 'W'

export function normalizarRumbo(grados: number): number {
  return ((grados % 360) + 360) % 360
}

export function correccionTotal(
  declinacion: number,
  signoDeclinacion: Signo,
  desvio: number,
  signoDesvio: Signo
): number {
  const dm = declinacion * (signoDeclinacion === 'E' ? 1 : -1)
  const dv = desvio * (signoDesvio === 'E' ? 1 : -1)
  return dm + dv
}

export function rumboVerdadero(rumboAguja: number, ct: number): number {
  return normalizarRumbo(rumboAguja + ct)
}

export function formatearCorreccion(ct: number): string {
  if (!Number.isFinite(ct)) return '—'
  if (Math.abs(ct) < 0.05) return '0°'
  const magnitud = Math.abs(ct).toLocaleString('es-ES', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  })
  return `${magnitud}° ${ct > 0 ? 'E' : 'W'}`
}

export type VariableVdt = 'distancia' | 'velocidad' | 'tiempo'

export type ResultadoVdt = { valor: number; texto: string } | { error: string }

export function calcularVdt(
  variable: VariableVdt,
  datos: { distancia: number | null; velocidad: number | null; tiempo: number | null }
): ResultadoVdt {
  const { distancia, velocidad, tiempo } = datos
  if (variable === 'distancia') {
    if (velocidad === null || tiempo === null) {
      return { error: 'Rellena la velocidad y el tiempo para calcular la distancia.' }
    }
    if (velocidad < 0 || tiempo < 0) {
      return { error: 'La velocidad y el tiempo no pueden ser negativos.' }
    }
    return { valor: velocidad * tiempo, texto: `${formatear(velocidad * tiempo)} millas náuticas` }
  }
  if (variable === 'velocidad') {
    if (distancia === null || tiempo === null) {
      return { error: 'Rellena la distancia y el tiempo para calcular la velocidad.' }
    }
    if (distancia < 0 || tiempo <= 0) {
      return { error: 'La distancia no puede ser negativa y el tiempo debe ser mayor que cero.' }
    }
    return { valor: distancia / tiempo, texto: `${formatear(distancia / tiempo)} nudos` }
  }
  if (distancia === null || velocidad === null) {
    return { error: 'Rellena la distancia y la velocidad para calcular el tiempo.' }
  }
  if (distancia < 0 || velocidad <= 0) {
    return { error: 'La distancia no puede ser negativa y la velocidad debe ser mayor que cero.' }
  }
  const horas = distancia / velocidad
  return {
    valor: horas,
    texto: `${formatear(horas)} horas (${formatear(horas * 60, 0)} minutos)`,
  }
}

function formatear(valor: number, decimales = 2) {
  return valor.toLocaleString('es-ES', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimales,
  })
}
