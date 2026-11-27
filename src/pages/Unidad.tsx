import { Link, useParams } from 'react-router-dom'
import { unidadesPer } from '../data/per'
import NoEncontrada from './NoEncontrada'

export default function Unidad() {
  const { id } = useParams()
  const unidad = unidadesPer.find((u) => u.id === id)

  if (!unidad) return <NoEncontrada />

  return (
    <>
      <p className="miga">
        <Link to="/">Inicio</Link> / <Link to="/titulacion/per">PER</Link> / Unidad {unidad.numero}
      </p>
      <h1>{unidad.nombre}</h1>
      <p className="entrada">{unidad.resumen}</p>
      <p className="aviso">
        La teoría de esta unidad está en preparación. La referencia oficial es la unidad teórica{' '}
        {unidad.numero} del Real Decreto 875/2014.
      </p>
    </>
  )
}
