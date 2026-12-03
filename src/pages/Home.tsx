import { Link } from 'react-router-dom'
import { titulaciones } from '../data/titulaciones'
import { totalPreguntas } from '../data/preguntas'

export default function Home() {
  return (
    <>
      <section className="portada">
        <p className="etiqueta-portada">Náutica de recreo · España</p>
        <h1>Estudia tu título náutico sin pagar nada</h1>
        <p className="entrada">
          Teoría clara, {totalPreguntas} preguntas con la explicación de cada respuesta y
          simulacros oficiales. A tu ritmo, desde el móvil o el ordenador.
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
          El PER y el PNB ya están disponibles, con teoría y tests. Los demás llegarán después.
        </p>
        <div className="rejilla">
          {titulaciones.map((titulo) => {
            const disponible = titulo.id === 'per' || titulo.id === 'pnb'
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
              <p>PNB, PER, Patrón de Yate o Capitán. Cada uno tiene sus límites y su examen.</p>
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
              <p>Corrige cada pregunta o todo al final. Repite solo las que falles.</p>
            </div>
          </li>
          <li>
            <span className="paso-numero">4</span>
            <div>
              <strong>Comprueba con el simulacro</strong>
              <p>
                El mismo número de preguntas, el mismo tiempo y los mismos criterios que el examen
                oficial.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="simulacro-aviso">
        <h2>🎲 Práctica libre</h2>
        <p>
          Tandas de preguntas al azar de todo el temario, sin decirte de qué unidad vienen. Es la
          mejor forma de saber si estás listo para el examen de verdad.
        </p>
        <Link className="boton" to="/practica">
          Empezar una tanda de 20 preguntas
        </Link>
      </section>

      <section>
        <h2>Sin letra pequeña</h2>
        <ul className="ventajas">
          <li>
            <strong>Sin límites.</strong> Haz todos los tests que quieras.
          </li>
          <li>
            <strong>Sin cuenta.</strong> Tu progreso se queda en tu dispositivo.
          </li>
          <li>
            <strong>Sin trampas.</strong> Ni anuncios, ni contenido premium.
          </li>
        </ul>
      </section>
    </>
  )
}
