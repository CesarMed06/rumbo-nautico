import { Link } from 'react-router-dom'

export default function NoEncontrada() {
  return (
    <>
      <h1>Esta página no existe</h1>
      <p className="entrada">Puede que el enlace esté mal o que todavía no hayamos llegado.</p>
      <Link className="boton" to="/">
        Volver al inicio
      </Link>
    </>
  )
}
