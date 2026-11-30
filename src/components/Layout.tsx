import { useEffect, useState } from 'react'
import { Link, Outlet } from 'react-router-dom'

type Tamano = 'normal' | 'grande' | 'maximo'
type Tema = 'claro' | 'oscuro'

const tamanos: { id: Tamano; nombre: string }[] = [
  { id: 'normal', nombre: 'Normal' },
  { id: 'grande', nombre: 'Grande' },
  { id: 'maximo', nombre: 'Máximo' },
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
            <span aria-hidden="true">⚓</span> Rumbo Náutico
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

      <main id="contenido" className="contenedor principal">
        <Outlet />
      </main>

      <footer className="pie">
        <div className="contenedor">
          <p>Proyecto gratuito y sin ánimo de lucro para estudiar titulaciones náuticas.</p>
          <p>Material de estudio no oficial. Prevalece siempre la normativa vigente.</p>
        </div>
      </footer>
    </>
  )
}
