import { Fragment } from 'react'
import { Link } from 'react-router-dom'

type Paso = { texto: string; to?: string }

export default function Miga({ pasos }: { pasos: Paso[] }) {
  const anterior = [...pasos].reverse().find((paso) => paso.to)

  return (
    <nav className="miga" aria-label="Dónde estás">
      {anterior && (
        <Link className="miga-volver" to={anterior.to ?? '/'}>
          <span aria-hidden="true">←</span> Volver a {anterior.texto}
        </Link>
      )}
      <span className="miga-ruta">
        {pasos.map((paso, i) => (
          <Fragment key={`${paso.texto}-${i}`}>
            {i > 0 && <span aria-hidden="true">/</span>}
            {paso.to ? <Link to={paso.to}>{paso.texto}</Link> : <span>{paso.texto}</span>}
          </Fragment>
        ))}
      </span>
    </nav>
  )
}
