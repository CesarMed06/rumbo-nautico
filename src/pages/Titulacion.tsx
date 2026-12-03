import { Link, useParams } from 'react-router-dom'
import { tituloDe, unidadesDe } from '../data/titulaciones'
import { examenDe } from '../data/examenes'
import { leerResultado } from '../services/progreso'
import Miga from '../components/Miga'
import NoEncontrada from './NoEncontrada'

export default function Titulacion() {
  const { id } = useParams()
  const titulo = tituloDe(id)
  const examen = id ? examenDe(id) : undefined

  if (!titulo) return <NoEncontrada />

  const unidades = unidadesDe(titulo.id)
  const disponibles = unidades.filter((unidad) => unidad.disponible).length
  const testsHechos = unidades.filter((unidad) => leerResultado(`${titulo.id}:${unidad.id}`)).length
  const simulacroReducido = examenDe('per-reducido')

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: titulo.nombre }]} />
      {examen && (
        <p className="contexto">
          Estás preparando <strong>{titulo.nombre}</strong>
        </p>
      )}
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

      {examen ? (
        <>
          <div className="panel-progreso">
            <div>
              <strong>
                {disponibles} de {unidades.length}
              </strong>
              <span>unidades con teoría</span>
            </div>
            <div>
              <strong>
                {testsHechos} de {unidades.length}
              </strong>
              <span>unidades con test hecho</span>
            </div>
          </div>

          <section id="simulacro" className="simulacro-aviso">
            <h2>📝 {examen.nombre}</h2>
            <p>
              {examen.bloques.reduce((suma, bloque) => suma + bloque.preguntas, 0)} preguntas,{' '}
              {examen.minutos} minutos, {examen.aciertosMinimos} aciertos mínimos y límite de fallos
              en las materias que lo tienen. Las preguntas se generan al azar de nuestro banco: es un
              simulacro con el formato oficial, no un examen histórico de una convocatoria.
            </p>
            <div className="acciones">
              <Link className="boton" to={`/simulacro/${examen.id}`}>
                Hacer el simulacro
              </Link>
              {titulo.id === 'per' && simulacroReducido && (
                <Link className="boton-secundario" to={`/simulacro/${simulacroReducido.id}`}>
                  PER reducido (si ya tienes el PNB)
                </Link>
              )}
            </div>
          </section>

          <section id="teoria">
            <h2>1. Teoría</h2>
            <p className="nota">
              {titulo.id === 'pnb'
                ? 'El PNB comparte estas seis unidades con el PER: la teoría es la misma, pero tu progreso y tus tests van por separado.'
                : 'Lee la unidad y, cuando la tengas clara, pasa al test. Cada una tiene su resumen.'}
            </p>
            <ol className="lista-unidades">
              {unidades.map((unidad) => (
                <li key={unidad.id}>
                  <Link to={`/${titulo.id}/unidad/${unidad.id}`}>
                    <span className="numero">
                      {unidades.findIndex((u) => u.id === unidad.id) + 1}
                    </span>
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
              Elige el tema. Puedes corregir pregunta a pregunta o todo al final, y repetir solo las
              que falles.
            </p>
            <ul className="lista-tests">
              {unidades.map((unidad) => {
                const resultado = leerResultado(`${titulo.id}:${unidad.id}`)
                return (
                  <li key={unidad.id}>
                    <div>
                      <strong>
                        {unidad.emoji} {unidad.nombre}
                      </strong>
                      <small>
                        {resultado
                          ? `Mejor resultado: ${resultado.aciertos} de ${resultado.total}`
                          : 'Todavía sin hacer'}
                      </small>
                    </div>
                    <Link className="boton-test" to={`/${titulo.id}/unidad/${unidad.id}/test`}>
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
            <strong>Este temario todavía no está.</strong> El PER y el PNB ya tienen teoría y tests
            de todas sus unidades; los demás títulos se irán incorporando con contenido verificado,
            no con material inventado.
          </p>
          <p className="nota">
            Mientras tanto puedes preparar el PER, que es la base de los títulos superiores, o
            consultar el archivo de exámenes oficiales.
          </p>
          <div className="acciones">
            <Link className="boton" to="/titulacion/per">
              Ver el PER disponible
            </Link>
            <Link className="boton-secundario" to="/historico">
              Exámenes oficiales
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
