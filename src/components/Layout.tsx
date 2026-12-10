import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

type Tamano = 'normal' | 'grande' | 'maximo'
type Tema = 'claro' | 'oscuro'

const tamanos: { id: Tamano; nombre: string }[] = [
  { id: 'normal', nombre: 'Normal' },
  { id: 'grande', nombre: 'Grande' },
  { id: 'maximo', nombre: 'Máximo' },
]

function leerPreferencia(clave: string): string | null {
  try {
    return localStorage.getItem(clave)
  } catch {
    return null
  }
}

function guardarPreferencia(clave: string, valor: string) {
  try {
    localStorage.setItem(clave, valor)
  } catch {
    return
  }
}

const secciones = [
  { to: '/titulacion/per', texto: 'Aprender' },
  { to: '/practica', texto: 'Practicar' },
  { to: '/adaptativo', texto: 'Adaptativa' },
  { to: '/historico', texto: 'Exámenes oficiales' },
  { to: '/atribuciones', texto: 'Atribuciones' },
  { to: '/escuelas', texto: 'Centros' },
  { to: '/herramientas', texto: 'Herramientas' },
  { to: '/inteligencia', texto: 'Motor' },
  { to: '/progreso', texto: 'Mi progreso' },
]

export default function Layout() {
  const [tamano, setTamano] = useState<Tamano>(() => {
    const guardado = leerPreferencia('tamano')
    if (guardado === 'grande') return 'grande'
    if (guardado === 'muy-grande' || guardado === 'maximo') return 'maximo'
    return 'normal'
  })
  const [tema, setTema] = useState<Tema>(() =>
    leerPreferencia('tema') === 'oscuro' ? 'oscuro' : 'claro'
  )

  useEffect(() => {
    document.documentElement.dataset.tamano = tamano
    guardarPreferencia('tamano', tamano)
  }, [tamano])

  useEffect(() => {
    document.documentElement.dataset.tema = tema
    guardarPreferencia('tema', tema)
  }, [tema])

  return (
    <>
      <a className="salto" href="#contenido">
        Ir al contenido
      </a>

      <header className="cabecera">
        <div className="contenedor fila-cabecera">
          <Link to="/" className="marca">
            <svg className="marca-icono" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
              <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2" />
              <path
                d="M16 4v3M16 25v3M4 16h3M25 16h3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path d="M21 11l-4 6-6 4 4-6z" fill="currentColor" />
            </svg>
            <span className="marca-texto">
              NAUTEMA
              <small>Academia Náutica Digital</small>
            </span>
          </Link>

          <div className="controles">
            <div className="tamano" role="group" aria-label="Tamaño del texto">
              <span className="tamano-etiqueta">Texto</span>
              {tamanos.map((opcion) => (
                <button
                  key={opcion.id}
                  onClick={() => setTamano(opcion.id)}
                  aria-pressed={tamano === opcion.id}
                >
                  {opcion.nombre}
                </button>
              ))}
            </div>

            <button
              className="boton-tema"
              onClick={() => setTema(tema === 'oscuro' ? 'claro' : 'oscuro')}
              aria-pressed={tema === 'oscuro'}
            >
              <span aria-hidden="true">🌙</span> Tema oscuro
            </button>
          </div>
        </div>
      </header>

      <nav className="nav-principal" aria-label="Secciones de NAUTEMA">
        <div className="contenedor nav-fila">
          <NavLink to="/" end>
            Inicio
          </NavLink>
          {secciones.map((seccion) => (
            <NavLink key={seccion.to} to={seccion.to}>
              {seccion.texto}
            </NavLink>
          ))}
        </div>
      </nav>

      <main id="contenido" className="contenedor principal" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="pie">
        <div className="contenedor">
          <p>
            <strong>NAUTEMA</strong> · Academia Náutica Digital. Aprende náutica. Navega con
            criterio.
          </p>
          <p>Proyecto gratuito y sin ánimo de lucro para estudiar titulaciones náuticas.</p>
          <p>
            Material de estudio no oficial. Prevalece siempre la normativa vigente y el criterio de
            la Administración competente.
          </p>
          <p className="pie-enlaces">
            <Link to="/buscar">Buscar</Link> · <Link to="/glosario">Glosario</Link> ·{' '}
            <Link to="/repaso">Repaso y favoritas</Link> ·{' '}
            <Link to="/metodologia">Metodología, fuentes y privacidad</Link>
          </p>
        </div>
      </footer>
    </>
  )
}
