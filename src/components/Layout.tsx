import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

type Tamano = 'normal' | 'grande' | 'maximo'
type Tema = 'claro' | 'oscuro'

const tamanos: { id: Tamano; nombre: string }[] = [
  { id: 'normal', nombre: 'Normal' },
  { id: 'grande', nombre: 'Grande' },
  { id: 'maximo', nombre: 'Máximo' },
]

const secciones = [
  { to: '/titulacion/per', texto: 'Aprender' },
  { to: '/practica', texto: 'Practicar' },
  { to: '/historico', texto: 'Exámenes oficiales' },
  { to: '/herramientas', texto: 'Herramientas' },
  { to: '/progreso', texto: 'Mi progreso' },
]

export default function Layout() {
  const [tamano, setTamano] = useState<Tamano>(() => {
    const guardado = localStorage.getItem('tamano')
    if (guardado === 'grande') return 'grande'
    if (guardado === 'muy-grande' || guardado === 'maximo') return 'maximo'
    return 'normal'
  })
  const [tema, setTema] = useState<Tema>(() =>
    localStorage.getItem('tema') === 'oscuro' ? 'oscuro' : 'claro'
  )

  useEffect(() => {
    document.documentElement.dataset.tamano = tamano
    localStorage.setItem('tamano', tamano)
  }, [tamano])

  useEffect(() => {
    document.documentElement.dataset.tema = tema
    localStorage.setItem('tema', tema)
  }, [tema])

  return (
    <>
      <a className="salto" href="#contenido">
        Ir al contenido
      </a>

      <header className="cabecera">
        <div className="contenedor fila-cabecera">
          <Link to="/" className="marca">
            <span aria-hidden="true">⚓</span>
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

      <main id="contenido" className="contenedor principal">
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
        </div>
      </footer>
    </>
  )
}
