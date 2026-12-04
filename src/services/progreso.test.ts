import { beforeEach, describe, expect, it } from 'vitest'
import {
  borrarTodoProgreso,
  exportarHistorial,
  guardarResultado,
  importarHistorial,
  leerHistorial,
  leerResultado,
  registrarIntento,
} from './progreso'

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
  return almacen
}

beforeEach(() => {
  memoriaLocal()
})

const intento = {
  titulacion: 'per',
  ambito: 'test' as const,
  nombre: 'Test de seguridad',
  unidadId: 'seguridad',
  aciertos: 8,
  total: 10,
  segundos: 120,
  preguntas: ['a', 'b'],
  respuestas: [0, 1],
}

describe('mejores marcas', () => {
  it('solo sustituye la mejor marca cuando mejora el porcentaje o el tamaño', () => {
    guardarResultado('per:seguridad', { aciertos: 8, total: 10, fecha: '2026-01-01' })
    expect(leerResultado('per:seguridad')?.aciertos).toBe(8)

    guardarResultado('per:seguridad', { aciertos: 7, total: 10, fecha: '2026-01-02' })
    expect(leerResultado('per:seguridad')?.aciertos).toBe(8)

    guardarResultado('per:seguridad', { aciertos: 9, total: 10, fecha: '2026-01-03' })
    expect(leerResultado('per:seguridad')?.aciertos).toBe(9)
  })

  it('ignora datos corruptos en vez de romper la página', () => {
    localStorage.setItem('nautema:test:per:seguridad', '{esto no es json')
    expect(leerResultado('per:seguridad')).toBeNull()
    localStorage.setItem('nautema:historial:v2', '{esto tampoco')
    expect(leerHistorial()).toEqual([])
  })
})

describe('historial', () => {
  it('guarda el repaso como repaso y no como test normal', () => {
    registrarIntento({ ...intento, ambito: 'repaso', aciertos: 2, total: 2 })
    const [guardado] = leerHistorial()
    expect(guardado.ambito).toBe('repaso')
    expect(leerResultado('per:seguridad')).toBeNull()
  })

  it('exporta e importa sin duplicar intentos', () => {
    registrarIntento(intento)
    const copia = exportarHistorial()
    borrarTodoProgreso()
    expect(leerHistorial()).toEqual([])

    const resultado = importarHistorial(copia)
    expect(resultado.total).toBe(1)
    expect(leerHistorial()).toHaveLength(1)

    importarHistorial(copia)
    expect(leerHistorial()).toHaveLength(1)
  })

  it('rechaza un archivo que no es un historial', () => {
    expect(() => importarHistorial('{"foo": 1}')).toThrow()
  })
})
