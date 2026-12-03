import { Link, useParams } from 'react-router-dom'
import { titulaciones } from '../data/titulaciones'
import { examenDe } from '../data/examenes'
import { unidadesPer } from '../data/per'
import { leerResultado } from '../services/progreso'
import Miga from '../components/Miga'
import NoEncontrada from './NoEncontrada'

export default function Titulacion() {
  const { id } = useParams()
  const titulo = titulaciones.find((t) => t.id === id)

  if (!titulo) return <NoEncontrada />

  const disponibles = unidadesPer.filter((unidad) => unidad.disponible).length
  const testsHechos = unidadesPer.filter((unidad) => leerResultado(unidad.id)).length

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: titulo.nombre }]} />
      <h1>{titulo.nombre}</h1>
      <p className="entrada">{titulo.descripcion}</p>

      <div className="panel-datos">
        <div>
          <span className="dato-etiqueta">
            {titulo.id === 'licencia' ? 'Formación' : 'Examen teórico'}
          </span>
          <strong>{titulo.examen}</strong>
        </div>
        <p className="nota">
          El temario es el mismo en toda España (RD 875/2014). Lo que cambia según tu comunidad
          autónoma son las convocatorias, las tasas y las prácticas.
        </p>
      </div>

      {titulo.id === 'per' ? (
        <>
          <div className="panel-progreso">
            <div>
              <strong>
                {disponibles} de {unidadesPer.length}
              </strong>
              <span>unidades con teoría</span>
            </div>
            <div>
              <strong>
                {testsHechos} de {unidadesPer.length}
              </strong>
              <span>tests hechos</span>
            </div>
          </div>

          <section id="simulacro" className="simulacro-aviso">
            <h2>Simulacro oficial del PER</h2>
            <p>
              45 preguntas con la distribución oficial, 90 minutos y los mismos criterios de
              corrección: 32 aciertos y un máximo de fallos en RIPA, balizamiento y carta.
            </p>
            <Link className="boton" to="/simulacro/per">
              Hacer un simulacro completo
            </Link>
          </section>

          <section id="teoria">
            <h2>1. Teoría</h2>
            <p className="nota">
              Lee la unidad y, cuando la tengas clara, pasa al test. Cada una tiene su resumen.
            </p>
            <ol className="lista-unidades">
              {unidadesPer.map((unidad) => {
                const contenido = (
                  <>
                    <span className="numero">{unidad.numero}</span>
                    <span className="contenido-unidad">
                      <strong>
                        {unidad.emoji} {unidad.nombre}
                      </strong>
                      <small>{unidad.resumen}</small>
                      {unidad.disponible ? (
                        <span className="etiqueta">Disponible</span>
                      ) : (
                        <span className="etiqueta apagada">En preparación</span>
                      )}
                    </span>
                  </>
                )
                return (
                  <li key={unidad.id}>
                    {unidad.disponible ? (
                      <Link to={`/per/unidad/${unidad.id}`}>{contenido}</Link>
                    ) : (
                      <div className="fila-unidad">{contenido}</div>
                    )}
                  </li>
                )
              })}
            </ol>
          </section>

          <section id="tests">
            <h2>2. Tests</h2>
            <p className="nota">
              Elige el tema. Puedes corregir pregunta a pregunta o todo al final, y repetir solo
              las que falles.
            </p>
            <ul className="lista-tests">
              {unidadesPer.map((unidad) => {
                const resultado = leerResultado(unidad.id)
                return (
                  <li key={unidad.id}>
                    <div>
                      <strong>
                        {unidad.emoji} {unidad.nombre}
                      </strong>
                      <small>
                        Unidad {unidad.numero} ·{' '}
                        {resultado
                          ? `Mejor resultado: ${resultado.aciertos} de ${resultado.total}`
                          : 'Todavía sin hacer'}
                        {!unidad.disponible && ' · Teoría en preparación'}
                      </small>
                    </div>
                    <Link className="boton-test" to={`/per/unidad/${unidad.id}/test`}>
                      Hacer test
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        </>
      ) : examenDe(titulo.id) ? (
        <>
          <section className="simulacro-aviso">
            <h2>Simulacro oficial del {titulo.nombre}</h2>
            <p>
              {examenDe(titulo.id)?.bloques.reduce((suma, bloque) => suma + bloque.preguntas, 0)}{' '}
              preguntas, {examenDe(titulo.id)?.minutos} minutos y{' '}
              {examenDe(titulo.id)?.aciertosMinimos} aciertos mínimos. Las preguntas de este
              simulacro salen de las unidades que comparten el PNB y el PER.
            </p>
            <Link className="boton" to={`/simulacro/${titulo.id}`}>
              Hacer un simulacro completo
            </Link>
          </section>
          <div className="aviso">
            <p>
              <strong>La teoría de este temario todavía no está.</strong> El simulacro ya
              funciona con el banco de preguntas del PER.
            </p>
            <Link className="boton-secundario" to="/titulacion/per">
              Ver el PER
            </Link>
          </div>
        </>
      ) : (
        <div className="aviso">
          <p>
            <strong>Este temario todavía no está.</strong> Empezamos por el PER, que ya tiene
            teoría y tests de todas las unidades.
          </p>
          <p className="nota">
            Cuando esté, tendrá la misma estructura: teoría por unidades y tests con la
            explicación de cada respuesta.
          </p>
          <Link className="boton-secundario" to="/titulacion/per">
            Ver el PER disponible
          </Link>
        </div>
      )}
    </>
  )
}
