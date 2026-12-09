import { beforeEach, describe, expect, it } from 'vitest'
import { alternarFavorito, esFavorito, leerFavoritos } from './favoritos'
import { borrarTodoProgreso, exportarHistorial } from './progreso'
import { anotarResultado, leerRepaso, pendientesHoy } from './repaso'

function memoriaLocal() {
  const almacen = new Map<string, string>()
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (clave: string) => almacen.get(clave) ?? null,
      setItem: (clave: string, valor: string) => {
        almacen.set(clave, String(valor))
      },
      removeItem: (clave: string) => {
        almacen.delete(clave)
      },
      clear: () => almacen.clear(),
      key: (indice: number) => Array.from(almacen.keys())[indice] ?? null,
      get length() {
        return almacen.size
      },
    },
  })
}

function fecha(desplazamiento: number) {
  const valor = new Date()
  valor.setDate(valor.getDate() + desplazamiento)
  const mes = String(valor.getMonth() + 1).padStart(2, '0')
  const dia = String(valor.getDate()).padStart(2, '0')
  return `${valor.getFullYear()}-${mes}-${dia}`
}

describe('favoritos', () => {
  beforeEach(() => memoriaLocal())

  it('guarda, recupera y quita una pregunta', () => {
    expect(esFavorito('per-01')).toBe(false)
    expect(alternarFavorito('per-01')).toBe(true)
    expect(leerFavoritos()).toEqual(['per-01'])
    expect(alternarFavorito('per-01')).toBe(false)
    expect(leerFavoritos()).toEqual([])
  })

  it('entra en la copia de seguridad y se borra con el progreso', () => {
    alternarFavorito('per-01')
    localStorage.setItem('nautema:plan:per', '2027-06-01')
    expect(JSON.parse(exportarHistorial()).almacen).toMatchObject({
      'nautema:favoritos:v1': '["per-01"]',
      'nautema:plan:per': '2027-06-01',
    })
    borrarTodoProgreso()
    expect(leerFavoritos()).toEqual([])
    expect(localStorage.getItem('nautema:plan:per')).toBeNull()
  })
})

describe('repaso espaciado', () => {
  beforeEach(() => memoriaLocal())

  it('programa un fallo para el día siguiente', () => {
    anotarResultado(['per-01'], [])
    const [item] = leerRepaso()
    expect(item.id).toBe('per-01')
    expect(item.fallos).toBe(1)
    expect(item.intervalo).toBe(1)
    expect(item.proximo).toBe(fecha(1))
    expect(pendientesHoy()).toEqual([])
  })

  it('devuelve las preguntas vencidas y las ordena', () => {
    localStorage.setItem(
      'nautema:repaso:v1',
      JSON.stringify([
        { id: 'per-01', fallos: 2, racha: 0, intervalo: 2, proximo: fecha(-1) },
        { id: 'per-02', fallos: 1, racha: 0, intervalo: 1, proximo: fecha(-2) },
        { id: 'per-03', fallos: 1, racha: 0, intervalo: 1, proximo: fecha(2) },
      ])
    )
    expect(pendientesHoy().map((item) => item.id)).toEqual(['per-02', 'per-01'])
  })

  it('saca la pregunta después de tres aciertos seguidos', () => {
    anotarResultado(['per-01'], [])
    anotarResultado([], ['per-01'])
    anotarResultado([], ['per-01'])
    expect(leerRepaso()).toHaveLength(1)
    anotarResultado([], ['per-01'])
    expect(leerRepaso()).toEqual([])
  })

  it('ignora un almacenamiento corrupto sin romper la app', () => {
    localStorage.setItem('nautema:repaso:v1', '{no es json')
    expect(leerRepaso()).toEqual([])
    expect(pendientesHoy()).toEqual([])
  })
})
