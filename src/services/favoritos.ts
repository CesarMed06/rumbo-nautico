// Preguntas guardadas por el alumno. Viven solo en este navegador y entran en
// la copia de seguridad junto con el historial.

const CLAVE = 'nautema:favoritos:v1'
const MAXIMO = 300

export function leerFavoritos(): string[] {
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
    return Array.from(
      new Set(lista.filter((id): id is string => typeof id === 'string' && id.length > 0))
    ).slice(0, MAXIMO)
  } catch {
    return []
  }
}

function guardar(lista: string[]) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(lista.slice(0, MAXIMO)))
  } catch {
    return
  }
}

export function esFavorito(id: string): boolean {
  return leerFavoritos().includes(id)
}

export function alternarFavorito(id: string): boolean {
  const lista = leerFavoritos()
  const existe = lista.includes(id)
  guardar(existe ? lista.filter((item) => item !== id) : [id, ...lista])
  return !existe
}

export function borrarFavoritos() {
  try {
    localStorage.removeItem(CLAVE)
  } catch {
    return
  }
}
