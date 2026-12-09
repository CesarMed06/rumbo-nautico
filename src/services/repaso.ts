// Repaso espaciado local: cada fallo programa la pregunta para el día siguiente.
// Los aciertos seguidos alargan el intervalo y, tras tres, la pregunta sale de la cola.

export type ItemRepaso = {
  id: string
  fallos: number
  racha: number
  intervalo: number
  proximo: string
}

const CLAVE = 'nautema:repaso:v1'
const MAXIMO = 500

function fechaLocal(fecha: Date): string {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  return `${fecha.getFullYear()}-${mes}-${dia}`
}

function hoy(): string {
  return fechaLocal(new Date())
}

function sumarDias(dias: number): string {
  const fecha = new Date()
  fecha.setDate(fecha.getDate() + dias)
  return fechaLocal(fecha)
}

function esItem(valor: unknown): valor is ItemRepaso {
  if (!valor || typeof valor !== 'object') return false
  const item = valor as Record<string, unknown>
  return (
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    Number.isInteger(item.fallos) &&
    (item.fallos as number) > 0 &&
    Number.isInteger(item.racha) &&
    (item.racha as number) >= 0 &&
    Number.isInteger(item.intervalo) &&
    (item.intervalo as number) > 0 &&
    typeof item.proximo === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(item.proximo)
  )
}

export function leerRepaso(): ItemRepaso[] {
  let bruto: string | null = null
  try {
    bruto = localStorage.getItem(CLAVE)
  } catch {
    return []
  }
  if (!bruto) return []
  try {
    const lista = JSON.parse(bruto)
    if (!Array.isArray(lista)) return []
    return lista.filter(esItem).slice(0, MAXIMO)
  } catch {
    return []
  }
}

function guardar(lista: ItemRepaso[]) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(lista.slice(0, MAXIMO)))
  } catch {
    return
  }
}

export function anotarResultado(falladas: string[], acertadas: string[]) {
  const mapa = new Map(leerRepaso().map((item) => [item.id, item]))

  for (const id of new Set(falladas)) {
    const anterior = mapa.get(id)
    const fallos = (anterior?.fallos ?? 0) + 1
    const intervalo = fallos === 1 ? 1 : Math.min(Math.max((anterior?.intervalo ?? 1) * 2, 1), 30)
    mapa.set(id, { id, fallos, racha: 0, intervalo, proximo: sumarDias(intervalo) })
  }

  for (const id of new Set(acertadas)) {
    const anterior = mapa.get(id)
    if (!anterior) continue
    const racha = anterior.racha + 1
    if (racha >= 3) {
      mapa.delete(id)
      continue
    }
    const intervalo =
      racha >= 2 ? Math.min(Math.max(anterior.intervalo * 2, 1), 30) : 1
    mapa.set(id, { ...anterior, racha, intervalo, proximo: sumarDias(intervalo) })
  }

  guardar(Array.from(mapa.values()))
}

export function pendientesHoy(): ItemRepaso[] {
  const fecha = hoy()
  return leerRepaso()
    .filter((item) => item.proximo <= fecha)
    .sort((a, b) => a.proximo.localeCompare(b.proximo) || b.fallos - a.fallos)
}

export function borrarRepaso() {
  try {
    localStorage.removeItem(CLAVE)
  } catch {
    return
  }
}

export function diasHasta(fecha: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return null
  const objetivo = new Date(`${fecha}T00:00:00`)
  if (Number.isNaN(objetivo.getTime())) return null
  const inicio = new Date()
  inicio.setHours(0, 0, 0, 0)
  return Math.ceil((objetivo.getTime() - inicio.getTime()) / 86_400_000)
}
