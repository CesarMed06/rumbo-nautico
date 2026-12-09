import { Link, useParams } from 'react-router-dom'
import { estadoTitulacion, tituloDe, unidadesDe } from '../data/titulaciones'
import { examenDe } from '../data/examenes'
import { leerResultado } from '../services/progreso'
import Miga from '../components/Miga'
import NoEncontrada from './NoEncontrada'

export default function Titulacion() {
  const { id } = useParams()
  const titulo = tituloDe(id)

  if (!titulo) return <NoEncontrada />

  if (titulo.id === 'licencia') return <GuiaLicencia />

  const unidades = unidadesDe(titulo.id)
  const testsHechos = unidades.filter((unidad) => leerResultado(`${titulo.id}:${unidad.id}`)).length
  const simulacroReducido = examenDe('per-reducido')

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: titulo.nombre }]} />
      <p className="contexto">
        Estás preparando <strong>{titulo.nombre}</strong>
      </p>
      <h1>{titulo.nombre}</h1>
      <p className="entrada">{titulo.descripcion}</p>

      <div className="panel-datos">
        <div>
          <span className="dato-etiqueta">Examen teórico</span>
          <strong>{titulo.examen}</strong>
        </div>
        <div>
          <span className="dato-etiqueta">Estado</span>
          <strong>{estadoTitulacion(titulo.id)}</strong>
        </div>
        <p className="nota">
          El temario es el mismo en toda España (RD 875/2014). Lo que cambia según tu comunidad
          autónoma son las convocatorias, las tasas y las prácticas.
        </p>
      </div>

      {titulo.nota && (
        <div className="aviso">
          <strong>Contenido real, banco en crecimiento</strong>
          <p>{titulo.nota}</p>
        </div>
      )}

      <div className="panel-progreso">
        <div>
          <strong>
            {unidades.length} de {unidades.length}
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

      <div className="acciones">
        <Link className="boton-secundario" to={`/historico?titulacion=${titulo.corto}`}>
          Exámenes oficiales de {titulo.corto}
        </Link>
        <Link className="boton-secundario" to={`/atribuciones#${titulo.id}`}>
          Atribuciones y ampliaciones
        </Link>
      </div>

      {titulo.modulos.map((modulo, indiceModulo) => {
        const examen = modulo.examenId ? examenDe(modulo.examenId) : undefined
        return (
          <section key={modulo.id} id={modulo.id} className="modulo-titulo">
            <h2>
              {titulo.modulos.length > 1 ? `Módulo ${indiceModulo + 1}: ` : ''}
              {modulo.nombre}
            </h2>
            <p className="nota">{modulo.descripcion}</p>

            {examen && (
              <div className="simulacro-aviso">
                <h3>📝 {examen.nombre}</h3>
                <p>
                  {examen.bloques.reduce((suma, bloque) => suma + bloque.preguntas, 0)} preguntas,{' '}
                  {examen.minutos} minutos, {examen.aciertosMinimos} aciertos mínimos y límite de
                  fallos en las materias que lo tienen. Las preguntas se generan al azar de nuestro
                  banco: es un simulacro con el formato oficial, no un examen histórico.
                </p>
                <div className="acciones">
                  <Link className="boton" to={`/simulacro/${examen.id}`}>
                    Hacer el simulacro
                  </Link>
                  {titulo.id === 'per' && simulacroReducido && (
                    <Link className="boton-secundario" to={`/simulacro/${simulacroReducido.id}`}>
                      Prueba complementaria para PNB
                    </Link>
                  )}
                </div>
              </div>
            )}

            <h3>Teoría</h3>
            <ol className="lista-unidades">
              {modulo.unidades.map((unidad, indice) => (
                <li key={unidad.id}>
                  <Link to={`/${titulo.id}/unidad/${unidad.id}`}>
                    <span className="numero">{indice + 1}</span>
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

            <h3>Tests</h3>
            <ul className="lista-tests">
              {modulo.unidades.map((unidad) => {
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
        )
      })}
    </>
  )
}

function GuiaLicencia() {
  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Licencia de Navegación' }]} />
      <h1>Licencia de Navegación</h1>
      <p className="entrada">
        La puerta de entrada a la náutica de recreo. No tiene examen teórico oficial: se obtiene con
        un curso teórico-práctico en una escuela o federación autorizada.
      </p>

      <div className="aviso">
        <strong>No hay examen oficial que preparar</strong>
        <p>
          La Licencia de Navegación se expide tras la formación. NAUTEMA no inventa un examen que no
          existe: te explica el curso, las atribuciones y las diferencias con el PNB.
        </p>
      </div>

      <section className="teoria">
        <h2>Qué te permite hacer</h2>
        <ul className="lista-teoria">
          <li>Gobernar embarcaciones de recreo de hasta 6 metros de eslora.</li>
          <li>Navegar de día, sin alejarte más de 2 millas de un puerto, marina o abrigo.</li>
          <li>Gobernar motos náuticas dentro de sus límites.</li>
          <li>Usar una embarcación con la potencia adecuada según su fabricante.</li>
        </ul>
        <p>
          No permite navegar de noche, ni superar los 6 metros, ni alejarte más de 2 millas. Para
          ampliar esos límites necesitas el PNB.
        </p>
      </section>

      <section className="teoria">
        <h2>Cómo se obtiene</h2>
        <ol className="lista-teoria">
          <li>Formación teórica de 2 horas: navegación, balizamiento, RIPA, VHF y normas de playa.</li>
          <li>Prácticas de seguridad y navegación de 4 horas en una escuela o federación autorizada.</li>
          <li>Solicitud de la licencia al centro o a la administración competente.</li>
        </ol>
        <p className="nota">
          El curso incluye nociones básicas de VHF: canal 16, comunicaciones de rutina y contacto con
          Salvamento Marítimo (112 y 900 202 202).
        </p>
      </section>

      <section className="teoria">
        <h2>Diferencias con el PNB</h2>
        <div className="tabla-scroll" tabIndex={0}>
          <table className="tabla-examen">
            <thead>
              <tr>
                <th scope="col">Aspecto</th>
                <th scope="col">Licencia</th>
                <th scope="col">PNB</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Eslora</th>
                <td>Hasta 6 m</td>
                <td>Hasta 8 m</td>
              </tr>
              <tr>
                <th scope="row">Distancia</th>
                <td>2 millas</td>
                <td>5 millas</td>
              </tr>
              <tr>
                <th scope="row">Horario</th>
                <td>Solo de día</td>
                <td>Día y noche</td>
              </tr>
              <tr>
                <th scope="row">Examen</th>
                <td>No hay examen oficial</td>
                <td>27 preguntas, 45 minutos</td>
              </tr>
              <tr>
                <th scope="row">Formación</th>
                <td>2 h teoría + 4 h prácticas</td>
                <td>Examen + 8 h prácticas + radio</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="teoria">
        <h2>Dónde hacerlo</h2>
        <p>
          Las escuelas náuticas de recreo y las federaciones de vela y motonáutica autorizadas pueden
          expedir la licencia. Consulta el registro oficial de tu comunidad en el directorio de
          centros.
        </p>
        <div className="acciones">
          <Link className="boton" to="/escuelas">
            Ver centros y registros oficiales
          </Link>
          <Link className="boton-secundario" to="/titulacion/pnb">
            Comparar con el PNB
          </Link>
          <Link className="boton-secundario" to="/atribuciones#licencia">
            Ver atribuciones
          </Link>
        </div>
      </section>
    </>
  )
}
