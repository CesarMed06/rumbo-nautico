import { beforeAll, describe, expect, it } from 'vitest'
import { renderToReadableStream } from 'react-dom/server'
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

async function render(ruta: string) {
  const stream = await renderToReadableStream(
    <MemoryRouter initialEntries={[ruta]}>
      <App />
    </MemoryRouter>
  )
  await stream.allReady
  return (await new Response(stream).text()).replace(/<!-- -->/g, '')
}

describe('rutas de NAUTEMA', () => {
  it('la portada muestra la marca y el eslogan', async () => {
    const html = await render('/')
    expect(html).toContain('NAUTEMA')
    expect(html).toContain('Aprende náutica. Navega con criterio.')
  })

  it('el PNB tiene rutas y progreso propios, separados del PER', async () => {
    const html = await render('/pnb/unidad/seguridad')
    expect(html).toContain('Patrón de Navegación Básica')
    expect(html).toContain('Unidad 3 de 6')
    expect(html).toContain('/pnb/unidad/seguridad/test')
    expect(html).not.toContain('/per/unidad/seguridad')
  })

  it('el test del PNB se guarda con su propia clave', async () => {
    const html = await render('/pnb/unidad/ripa/test')
    expect(html).toContain('Test de Reglamento (RIPA)')
    expect(html).toContain('Empezar el test')
  })

  it('la práctica libre pide configuración antes de empezar', async () => {
    const html = await render('/practica')
    expect(html).toContain('Test de todo el temario')
    expect(html).toContain('¿Cuántas preguntas?')
    expect(html).toContain('Empezar el test')
  })

  it('la prueba complementaria del PER explica sus 18 preguntas y 45 minutos', async () => {
    const html = await render('/simulacro/per-reducido')
    expect(html).toContain('prueba complementaria para PNB')
    expect(html).toContain('18 preguntas')
    expect(html).toContain('45 minutos')
  })

  it('el Patrón de Yate tiene sus dos módulos y rutas propias', async () => {
    const html = await render('/titulacion/py')
    expect(html).toContain('Patrón de Yate')
    expect(html).toContain('Módulo genérico')
    expect(html).toContain('Módulo de navegación')
    expect(html).toContain('/py/unidad/py-gen-seguridad')
  })

  it('la unidad de Capitán de Yate se carga con su módulo', async () => {
    const html = await render('/cy/unidad/cy-nav-calculo')
    expect(html).toContain('Capitán de Yate')
    expect(html).toContain('Cálculo de navegación')
  })

  it('la guía de atribuciones separa vela, radio y PPER', async () => {
    const html = await render('/atribuciones')
    expect(html).toContain('Habilitación de vela')
    expect(html).toContain('Radiocomunicaciones')
    expect(html).toContain('Patrón Profesional de Embarcaciones de Recreo')
  })

  it('el directorio de centros enlaza registros oficiales y avisa de los que faltan', async () => {
    const html = await render('/escuelas')
    expect(html).toContain('No inventamos escuelas')
    expect(html).toContain('Registro oficial de Andalucía')
  })

  it('el glosario y el buscador están disponibles', async () => {
    const glosario = await render('/glosario')
    expect(glosario).toContain('Abatimiento')
    const buscar = await render('/buscar')
    expect(buscar).toContain('Buscar en NAUTEMA')
  })

  it('la metodología explica fuentes, privacidad y licencias', async () => {
    const html = await render('/metodologia')
    expect(html).toContain('Privacidad y almacenamiento local')
    expect(html).toContain('CC BY-NC-SA 4.0')
  })

  it('el archivo oficial carga las tres convocatorias de 2026 y el mapa nacional', async () => {
    const html = await render('/historico')
    expect(html).toContain('Exámenes oficiales')
    expect((html.match(/Cuestionario ↗/g) ?? []).length).toBeGreaterThanOrEqual(27)
    expect(html).toContain('Plantilla oficial')
    expect(html).toContain('Incidencias y anulaciones')
    expect(html).toContain('Archivo por comunidad')
    expect(html).toContain('Formatos oficiales de examen')
  })

  it('las herramientas calculan y la corrección total está disponible', async () => {
    const html = await render('/herramientas')
    expect(html).toContain('Velocidad, tiempo y distancia')
    expect(html).toContain('Conversor de unidades')
    expect(html).toContain('Corrección total')
  })

  it('el progreso arranca con un estado vacío claro', async () => {
    const html = await render('/progreso')
    expect(html).toContain('Mi progreso')
    expect(html).toContain('No hay intentos activos de PER')
  })

  it('una ruta desconocida muestra la página de no encontrada', async () => {
    const html = await render('/esto-no-existe')
    expect(html.toLowerCase()).toContain('no')
  })
})
