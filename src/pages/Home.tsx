import { Link } from 'react-router-dom'
import { titulaciones } from '../data/titulaciones'

export default function Home() {
  return (
    <>
      <section className="portada">
        <h1>Aprende náutica a tu ritmo</h1>
        <p className="entrada">
          Teoría, tests y simulacros para sacarte tu título. Sin pagar, sin límites y sin anuncios.
        </p>
        <div className="acciones">
          <Link className="boton" to="/per/unidad/nomenclatura">
            Empezar por la unidad 1
          </Link>
          <Link className="boton-secundario" to="/titulacion/per">
            Ver todo el temario
          </Link>
        </div>
      </section>

      <section>
        <h2>Elige tu titulación</h2>
        <div className="rejilla">
          {titulaciones.map((titulo) => (
            <Link key={titulo.id} to={`/titulacion/${titulo.id}`} className="tarjeta">
              <h3>{titulo.nombre}</h3>
              <p>{titulo.descripcion}</p>
              <span className="dato">{titulo.examen}</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2>Así de simple</h2>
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
