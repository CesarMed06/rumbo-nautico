import { Link, useParams } from 'react-router-dom'
import { titulaciones } from '../data/titulaciones'
import { examenDe } from '../data/examenes'
import { unidadesPer } from '../data/per'
import { leerResultado } from '../services/progreso'
import Miga from '../components/Miga'
import NoEncontrada from './NoEncontrada'

const unidadesPnb = [
  'nomenclatura',
  'amarre-fondeo',
  'seguridad',
  'legislacion',
  'balizamiento',
  'ripa',
]

export default function Titulacion() {
  const { id } = useParams()
  const titulo = titulaciones.find((t) => t.id === id)

  if (!titulo) return <NoEncontrada />

  const disponibles = unidadesPer.filter((unidad) => unidad.disponible).length
  const testsHechos = unidadesPer.filter((unidad) => leerResultado(unidad.id)).length
  const examen = examenDe(titulo.id)
  const unidadesDelTitulo =
    titulo.id === 'pnb'
      ? unidadesPer.filter((unidad) => unidadesPnb.includes(unidad.id))
      : unidadesPer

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
        </>
      ) : examen ? (
        <section id="simulacro" className="simulacro-aviso">
          <h2>Simulacro oficial del {titulo.nombre}</h2>
          <p>
            {examen.bloques.reduce((suma, bloque) => suma + bloque.preguntas, 0)} preguntas,{' '}
            {examen.minutos} minutos y {examen.aciertosMinimos} aciertos mínimos. Las preguntas de
            este simulacro salen de las unidades que comparten el PNB y el PER.
          </p>
          <Link className="boton" to={`/simulacro/${titulo.id}`}>
            Hacer un simulacro completo
          </Link>
        </section>
      ) : null}

      {examen ? (
        <>
          <section id="teoria">
            <h2>1. Teoría</h2>
            <p className="nota">
              {titulo.id === 'pnb'
                ? 'El PNB comparte estas seis unidades con el PER. La teoría es la misma y los tests también.'
                : 'Lee la unidad y, cuando la tengas clara, pasa al test. Cada una tiene su resumen.'}
            </p>
            <ol className="lista-unidades">
              {unidadesDelTitulo.map((unidad) => (
                <li key={unidad.id}>
                  <Link to={`/per/unidad/${unidad.id}`}>
                    <span className="numero">{unidad.numero}</span>
                    <span className="contenido-unidad">
                      <strong>
                        {unidad.emoji} {unidad.nombre}
                      </strong>
                      <small>{unidad.resumen}</small>
                      <span className="etiqueta">Disponible</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          <section id="tests">
            <h2>2. Tests</h2>
            <p className="nota">
              Elige el tema. Puedes corregir pregunta a pregunta o todo al final, y repetir solo
              las que falles.
            </p>
            <ul className="lista-tests">
              {unidadesDelTitulo.map((unidad) => {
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
      ) : (
        <div className="aviso">
          <p>
            <strong>Este temario todavía no está.</strong> Empezamos por el PNB y el PER, que ya
            tienen teoría y tests de todas sus unidades.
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
