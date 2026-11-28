import { Link, useParams } from 'react-router-dom'
import { unidadesPer } from '../data/per'
import { contenidosPorUnidad } from '../data/unidades'
import type { UnidadContenido } from '../data/unidades/tipos'
import BarcoDiagrama from '../components/BarcoDiagrama'
import BotonLeer from '../components/BotonLeer'
import NoEncontrada from './NoEncontrada'

function textoParaLeer(contenido: UnidadContenido) {
  const partes = [contenido.titulo, contenido.introduccion]
  for (const seccion of contenido.secciones) {
    partes.push(seccion.titulo)
    for (const bloque of seccion.bloques) {
      partes.push(bloque.tipo === 'lista' ? bloque.items.join('. ') : bloque.texto)
    }
  }
  partes.push('Resumen rápido', ...contenido.resumen)
  return partes.join('. ')
}

export default function Unidad() {
  const { id } = useParams()
  const unidad = unidadesPer.find((u) => u.id === id)
  const contenido = id ? contenidosPorUnidad[id] : undefined

  if (!unidad) return <NoEncontrada />

  return (
    <>
      <p className="miga">
        <Link to="/">Inicio</Link> / <Link to="/titulacion/per">PER</Link> / Unidad {unidad.numero}
      </p>
      <h1>{unidad.nombre}</h1>

      {contenido ? (
        <>
          <p className="entrada">{contenido.introduccion}</p>

          <div className="acciones">
            <BotonLeer texto={textoParaLeer(contenido)} />
          </div>

          {unidad.id === 'nomenclatura' && <BarcoDiagrama />}

          {contenido.secciones.map((seccion) => (
            <section key={seccion.id} className="teoria">
              <h2>{seccion.titulo}</h2>
              {seccion.bloques.map((bloque, indice) => {
                if (bloque.tipo === 'texto') {
                  return <p key={indice}>{bloque.texto}</p>
                }
                if (bloque.tipo === 'lista') {
                  return (
                    <ul key={indice} className="lista-teoria">
                      {bloque.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )
                }
                return (
                  <div key={indice} className="destacado">
                    <strong>{bloque.titulo}</strong>
                    <p>{bloque.texto}</p>
                  </div>
                )
              })}
            </section>
          ))}

          <section className="resumen">
            <h2>Resumen rápido</h2>
            <ul>
              {contenido.resumen.map((linea) => (
                <li key={linea}>{linea}</li>
              ))}
            </ul>
          </section>

          <div className="acciones">
            <Link className="boton" to={`/per/unidad/${unidad.id}/test`}>
              Hacer el test de esta unidad
            </Link>
            <Link className="boton-secundario" to="/titulacion/per">
              Volver al temario
            </Link>
          </div>
        </>
      ) : (
        <>
          <p className="entrada">{unidad.resumen}</p>
          <p className="aviso">
            La teoría de esta unidad está en preparación. La referencia oficial es la unidad teórica{' '}
            {unidad.numero} del Real Decreto 875/2014.
          </p>
        </>
      )}
    </>
  )
}
