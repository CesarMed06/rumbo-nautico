import { Link, useParams } from 'react-router-dom'
import { titulaciones } from '../data/titulaciones'
import { unidadesPer } from '../data/per'
import { leerResultado } from '../services/progreso'
import NoEncontrada from './NoEncontrada'

export default function Titulacion() {
  const { id } = useParams()
  const titulo = titulaciones.find((t) => t.id === id)

  if (!titulo) return <NoEncontrada />

  return (
    <>
      <p className="miga">
        <Link to="/">Inicio</Link> / {titulo.nombre}
      </p>
      <h1>{titulo.nombre}</h1>
      <p className="entrada">{titulo.descripcion}</p>
      <p className="dato">{titulo.examen}</p>

      {titulo.id === 'per' ? (
        <section>
          <h2>Las 11 unidades del temario</h2>
          <p className="nota">Contenido basado en el Real Decreto 875/2014.</p>
          <ol className="lista-unidades">
            {unidadesPer.map((unidad) => {
              const resultado = leerResultado(unidad.id)
              return (
                <li key={unidad.id}>
                  <Link to={`/per/unidad/${unidad.id}`}>
                    <span className="numero">{unidad.numero}</span>
                    <span className="contenido-unidad">
                      <strong>{unidad.nombre}</strong>
                      <small>{unidad.resumen}</small>
                      {unidad.disponible && <span className="etiqueta">Teoría y test</span>}
                      {resultado && (
                        <span className="marcador">
                          Mejor test: {resultado.aciertos} de {resultado.total}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </section>
      ) : (
        <p className="aviso">
          Este temario está en preparación. De momento ya puedes estudiar la unidad 1 del PER.
        </p>
      )}
    </>
  )
}
