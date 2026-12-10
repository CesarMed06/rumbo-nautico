// Azar reproducible: la misma semilla produce siempre la misma pregunta.
// Así el auditor puede regenerarla y comparar la respuesta.

export function semillaDe(texto) {
  let hash = 2166136261
  for (let i = 0; i < texto.length; i += 1) {
    hash ^= texto.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

export function generadorAleatorio(semilla) {
  let estado = semilla >>> 0
  return function rng() {
    estado += 0x6d2b79f5
    let t = estado
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function entero(rng, minimo, maximo) {
  return minimo + Math.floor(rng() * (maximo - minimo + 1))
}

export function elegir(rng, lista) {
  return lista[Math.floor(rng() * lista.length)]
}

export function barajar(rng, lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}
