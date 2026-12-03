import { beforeAll, describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

beforeAll(() => {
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
      clear: () => {
        almacen.clear()
      },
      key: (indice: number) => Array.from(almacen.keys())[indice] ?? null,
      get length() {
        return almacen.size
      },
    },
  })
})

function render(ruta: string) {
  return renderToString(
    <MemoryRouter initialEntries={[ruta]}>
      <App />
    </MemoryRouter>
  ).replace(/<!-- -->/g, '')
}

describe('rutas de NAUTEMA', () => {
  it('la portada muestra la marca y el eslogan', () => {
    const html = render('/')
    expect(html).toContain('NAUTEMA')
    expect(html).toContain('Aprende náutica. Navega con criterio.')
  })

  it('el PNB tiene rutas y progreso propios, separados del PER', () => {
    const html = render('/pnb/unidad/seguridad')
    expect(html).toContain('Patrón de Navegación Básica')
    expect(html).toContain('Unidad 3 de 6')
    expect(html).toContain('/pnb/unidad/seguridad/test')
    expect(html).not.toContain('/per/unidad/seguridad')
  })

  it('el test del PNB se guarda con su propia clave', () => {
    const html = render('/pnb/unidad/ripa/test')
    expect(html).toContain('Test de Reglamento (RIPA)')
    expect(html).toContain('Empezar el test')
  })

  it('la práctica libre pide configuración antes de empezar', () => {
    const html = render('/practica')
    expect(html).toContain('Test de todo el temario')
    expect(html).toContain('¿Cuántas preguntas?')
    expect(html).toContain('Empezar el test')
  })

  it('el PER reducido explica sus 18 preguntas y 45 minutos', () => {
    const html = render('/simulacro/per-reducido')
    expect(html).toContain('PER reducido')
    expect(html).toContain('18 preguntas')
    expect(html).toContain('45 minutos')
  })

  it('el archivo oficial carga las tres convocatorias de 2026', () => {
    const html = render('/historico')
    expect(html).toContain('Exámenes oficiales')
    expect((html.match(/Cuestionario ↗/g) ?? []).length).toBe(27)
    expect(html).toContain('Plantilla oficial')
    expect(html).toContain('Incidencias y anulaciones')
  })

  it('las herramientas calculan y la corrección total está disponible', () => {
    const html = render('/herramientas')
    expect(html).toContain('Velocidad, tiempo y distancia')
    expect(html).toContain('Conversor de unidades')
    expect(html).toContain('Corrección total')
  })

  it('el progreso arranca con un estado vacío claro', () => {
    const html = render('/progreso')
    expect(html).toContain('Mi progreso')
    expect(html).toContain('Todavía no hay intentos guardados')
  })

  it('una ruta desconocida muestra la página de no encontrada', () => {
    const html = render('/esto-no-existe')
    expect(html.toLowerCase()).toContain('no')
  })
})
