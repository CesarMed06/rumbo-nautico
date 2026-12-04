import { Link } from 'react-router-dom'
import { titulaciones, titulacionDisponible } from '../data/titulaciones'
import { TOTAL_PREGUNTAS } from '../data/preguntas/contador'

export default function Home() {
  return (
    <>
      <section className="portada">
        <p className="etiqueta-portada">NAUTEMA · Academia Náutica Digital</p>
        <h1>Aprende náutica. Navega con criterio.</h1>
        <p className="entrada">
          Teoría clara, {TOTAL_PREGUNTAS} preguntas con la explicación de cada respuesta, simulacros
          con formato oficial y exámenes históricos de la Junta de Andalucía. Gratis, sin cuenta y
          sin anuncios.
        </p>
        <div className="acciones">
          <a className="boton" href="#titulos">
            Elegir mi título
          </a>
          <Link className="boton-secundario" to="/practica">
            Practicar al azar
          </Link>
        </div>
      </section>

      <section id="titulos">
        <h2>¿Qué título quieres preparar?</h2>
        <p className="nota">
          El PER y el PNB están disponibles completos. Los títulos superiores se incorporarán con
          contenido verificado, no con material inventado.
        </p>
        <div className="rejilla">
          {titulaciones.map((titulo) => {
            const disponible = titulacionDisponible(titulo.id)
            return (
              <Link
                key={titulo.id}
                to={`/titulacion/${titulo.id}`}
                className={titulo.id === 'per' ? 'tarjeta destacada' : 'tarjeta'}
              >
                <div className="tarjeta-cabecera">
                  <h3>{titulo.nombre}</h3>
                  <span className={disponible ? 'estado activo' : 'estado'}>
                    {disponible ? 'Disponible' : 'En preparación'}
                  </span>
                </div>
                <p>{titulo.descripcion}</p>
                <span className="dato">{titulo.examen}</span>
                <span className="tarjeta-accion">
                  {titulo.id === 'per'
                    ? 'Empezar por el PER'
                    : disponible
                      ? `Empezar por el ${titulo.id.toUpperCase()}`
                      : 'Ver detalles'}{' '}
                  →
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      <section id="como-funciona">
        <h2>Cómo funciona</h2>
        <ol className="pasos">
          <li>
            <span className="paso-numero">1</span>
            <div>
              <strong>Elige tu título</strong>
              <p>PNB o PER. Cada uno tiene sus límites, su examen y su progreso por separado.</p>
            </div>
          </li>
          <li>
            <span className="paso-numero">2</span>
            <div>
              <strong>Estudia la teoría</strong>
              <p>Unidades cortas, con tablas, ejemplos y la opción de escucharlas en voz alta.</p>
            </div>
          </li>
          <li>
            <span className="paso-numero">3</span>
            <div>
              <strong>Haz tests sin límite</strong>
              <p>
                Elige cuántas preguntas, cómo corregirlas y evita las que ya has visto. Repite solo
                las falladas.
              </p>
            </div>
          </li>
          <li>
            <span className="paso-numero">4</span>
            <div>
              <strong>Comprueba con el simulacro</strong>
              <p>
                Mismo número de preguntas, mismo tiempo y mismos criterios que el examen oficial, y
                examen histórico para comparar.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section>
        <h2>Todo lo que puedes hacer</h2>
        <div className="rejilla">
          <Link className="tarjeta" to="/practica">
            <h3>🎲 Práctica libre</h3>
            <p>
              Tandas de preguntas al azar de todo el temario, sin decirte de qué unidad vienen.
              Configuras la cantidad, la corrección y si evitas las vistas.
            </p>
            <span className="tarjeta-accion">Empezar una tanda →</span>
          </Link>
          <Link className="tarjeta" to="/historico">
            <h3>📚 Exámenes oficiales</h3>
            <p>
              Cuestionarios y plantillas de la Junta de Andalucía, ordenados por año, convocatoria,
              titulación y modelo.
            </p>
            <span className="tarjeta-accion">Ver el archivo →</span>
          </Link>
          <Link className="tarjeta" to="/herramientas">
            <h3>🧰 Herramientas</h3>
            <p>
              Calculadora de velocidad, tiempo y distancia, conversor de unidades y corrección
              total.
            </p>
            <span className="tarjeta-accion">Abrir las calculadoras →</span>
          </Link>
          <Link className="tarjeta" to="/progreso">
            <h3>📈 Mi progreso</h3>
            <p>
              Historial de intentos, acierto medio, resultados por unidad y simulacros aprobados.
              Solo en tu dispositivo.
            </p>
            <span className="tarjeta-accion">Ver mi progreso →</span>
          </Link>
        </div>
      </section>

      <section>
        <h2>Sin letra pequeña</h2>
        <ul className="ventajas">
          <li>
            <strong>Sin límites.</strong> Haz todos los tests y simulacros que quieras.
          </li>
          <li>
            <strong>Sin cuenta.</strong> Tu progreso se queda en tu dispositivo.
          </li>
          <li>
            <strong>Sin trampas.</strong> Ni anuncios, ni contenido premium, ni exámenes inventados.
          </li>
        </ul>
      </section>
    </>
  )
}
