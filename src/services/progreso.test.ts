import { beforeEach, describe, expect, it } from 'vitest'
import {
  borrarTodoProgreso,
  exportarHistorial,
  guardarResultado,
  importarHistorial,
  leerArchivo,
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

  it('descarta marcas con aciertos o totales imposibles', () => {
    localStorage.setItem(
      'nautema:test:per:seguridad',
      JSON.stringify({ aciertos: 99, total: 10, fecha: '2026-01-01' })
    )
    expect(leerResultado('per:seguridad')).toBeNull()

    localStorage.setItem(
      'nautema:test:per:seguridad',
      JSON.stringify({ aciertos: 0, total: 0, fecha: '2026-01-01' })
    )
    expect(leerResultado('per:seguridad')).toBeNull()

    localStorage.setItem('nautema:test:per:seguridad', JSON.stringify({ aciertos: 8, total: 10 }))
    expect(leerResultado('per:seguridad')).toBeNull()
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

describe('copia de seguridad completa', () => {
  it('guarda y restaura el archivo antiguo, las mejores marcas y las sesiones', () => {
    localStorage.setItem(
      'nautema:historial:archivo:v1',
      JSON.stringify([{ ...intento, id: 'viejo', fecha: '2024-01-01T00:00:00.000Z' }])
    )
    guardarResultado('per:seguridad', { aciertos: 9, total: 10, fecha: '2026-01-01' })
    localStorage.setItem('nautema:sesion:practica', JSON.stringify({ activas: [], indice: 0 }))

    const copia = exportarHistorial()
    borrarTodoProgreso()
    expect(leerArchivo()).toEqual([])
    expect(leerResultado('per:seguridad')).toBeNull()
    expect(localStorage.getItem('nautema:sesion:practica')).toBeNull()

    const resultado = importarHistorial(copia)
    expect(resultado.archivados).toBe(1)
    expect(resultado.claves).toBe(2)
    expect(leerArchivo()).toHaveLength(1)
    expect(leerResultado('per:seguridad')?.aciertos).toBe(9)
    expect(localStorage.getItem('nautema:sesion:practica')).not.toBeNull()
  })

  it('rechaza una copia de un formato más nuevo en lugar de restaurarla a medias', () => {
    const copia = JSON.parse(exportarHistorial()) as { version: number }
    copia.version = 99
    expect(() => importarHistorial(JSON.stringify(copia))).toThrow(/más nuevo/)
  })

  it('rechaza una versión que no es un número entero válido', () => {
    const copia = JSON.parse(exportarHistorial()) as { version: unknown }
    copia.version = 'tres'
    expect(() => importarHistorial(JSON.stringify(copia))).toThrow(/versión de formato/)
  })

  it('completa las respuestas que falten en vez de dejar longitudes distintas', () => {
    registrarIntento({ ...intento, preguntas: ['a', 'b', 'c'], respuestas: [1] })
    expect(leerHistorial()[0].respuestas).toEqual([1, null, null])
    expect(leerHistorial()[0].preguntas).toHaveLength(3)
  })

  it('descarta intentos con fechas o totales imposibles', () => {
    localStorage.setItem(
      'nautema:historial:v2',
      JSON.stringify([
        { ...intento, id: 'malo', fecha: 'no es una fecha' },
        { ...intento, id: 'cero', total: 0, aciertos: 0 },
        { ...intento, id: 'infinito', total: Infinity },
        { ...intento, id: 'bueno', fecha: '2026-01-01T00:00:00.000Z' },
      ])
    )
    expect(leerHistorial().map((item) => item.id)).toEqual(['bueno'])
  })

  it('no pisa una marca más reciente al restaurar una copia antigua', () => {
    localStorage.setItem(
      'nautema:test:per:seguridad',
      JSON.stringify({ aciertos: 5, total: 10, fecha: '2026-01-01' })
    )
    const copia = exportarHistorial()
    localStorage.setItem(
      'nautema:test:per:seguridad',
      JSON.stringify({ aciertos: 9, total: 10, fecha: '2026-02-01' })
    )

    importarHistorial(copia)
    expect(leerResultado('per:seguridad')?.aciertos).toBe(9)
  })
})

describe('validación estricta de datos', () => {
  function guardarHistorial(lista: unknown[]) {
    localStorage.setItem('nautema:historial:v2', JSON.stringify(lista))
  }

  it('descarta respuestas fuera del rango de opciones', () => {
    guardarHistorial([
      { ...intento, id: 'rango', fecha: '2026-01-01T00:00:00.000Z', respuestas: [0, 9] },
      { ...intento, id: 'decimal', fecha: '2026-01-01T00:00:00.000Z', respuestas: [0, 1.5] },
      { ...intento, id: 'bueno', fecha: '2026-01-01T00:00:00.000Z' },
    ])
    expect(leerHistorial().map((item) => item.id)).toEqual(['bueno'])
  })

  it('descarta tiempos imposibles y aciertos incoherentes', () => {
    guardarHistorial([
      { ...intento, id: 'infinito', fecha: '2026-01-01T00:00:00.000Z', segundos: Infinity },
      { ...intento, id: 'negativo', fecha: '2026-01-01T00:00:00.000Z', segundos: -5 },
      { ...intento, id: 'dos-dias', fecha: '2026-01-01T00:00:00.000Z', segundos: 200_000 },
      { ...intento, id: 'aciertos', fecha: '2026-01-01T00:00:00.000Z', aciertos: 11 },
      { ...intento, id: 'decimal', fecha: '2026-01-01T00:00:00.000Z', aciertos: 8.5 },
      { ...intento, id: 'futuro', fecha: '2099-01-01T00:00:00.000Z' },
      { ...intento, id: 'bueno', fecha: '2026-01-01T00:00:00.000Z' },
    ])
    expect(leerHistorial().map((item) => item.id)).toEqual(['bueno'])
  })

  it('descarta un intento con más preguntas que el total declarado', () => {
    guardarHistorial([
      { ...intento, id: 'largo', fecha: '2026-01-01T00:00:00.000Z', total: 1, aciertos: 0 },
    ])
    expect(leerHistorial()).toEqual([])
  })

  it('no deja una restauración a medias si falla una escritura', () => {
    localStorage.setItem(
      'nautema:historial:v2',
      JSON.stringify([{ ...intento, id: 'previo', fecha: '2026-02-01T00:00:00.000Z' }])
    )
    const copia = JSON.stringify({
      version: 3,
      intentos: [{ ...intento, id: 'nuevo', fecha: '2026-03-01T00:00:00.000Z' }],
      archivados: [{ ...intento, id: 'antiguo', fecha: '2025-01-01T00:00:00.000Z' }],
      almacen: {},
    })

    const guardar = localStorage.setItem.bind(localStorage)
    localStorage.setItem = (clave: string, valor: string) => {
      if (clave === 'nautema:historial:archivo:v1') throw new Error('sin espacio')
      guardar(clave, valor)
    }

    expect(() => importarHistorial(copia)).toThrow(/No se pudo guardar la copia completa/)
    expect(leerHistorial().map((item) => item.id)).toEqual(['previo'])
    expect(leerArchivo()).toEqual([])
  })
})
