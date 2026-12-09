import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { unidadesDe, tituloDe } from '../data/titulaciones'
import { cargadoresUnidad } from '../data/unidades'
import type { UnidadContenido } from '../data/unidades/tipos'
import BarcoDiagrama from '../components/BarcoDiagrama'
import BotonLeer from '../components/BotonLeer'
import Miga from '../components/Miga'
import { leerResultado } from '../services/progreso'
import NoEncontrada from './NoEncontrada'

function textoParaLeer(contenido: UnidadContenido) {
  const partes = [contenido.titulo, contenido.introduccion]
  for (const seccion of contenido.secciones) {
    partes.push(seccion.titulo)
    for (const bloque of seccion.bloques) {
      if (bloque.tipo === 'lista') partes.push(bloque.items.join('. '))
      else if (bloque.tipo === 'tabla')
        partes.push(
          [bloque.cabecera.join('. '), ...bloque.filas.map((fila) => fila.join(': '))].join('. ')
        )
      else if (bloque.tipo === 'destacado') partes.push(`${bloque.titulo}. ${bloque.texto}`)
      else partes.push(bloque.texto)
    }
  }
  partes.push('Resumen rápido', ...contenido.resumen)
  return partes.join('. ')
}

export default function Unidad({ titulacionId = 'per' }: { titulacionId?: string }) {
  const { id } = useParams()
  const unidades = unidadesDe(titulacionId)
  const unidad = unidades.find((u) => u.id === id)
  const titulo = tituloDe(titulacionId)
  const corto = titulo?.corto ?? titulacionId.toUpperCase()
  const [contenido, setContenido] = useState<UnidadContenido | null>(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    let activo = true
    const cargador = id ? cargadoresUnidad[id] : undefined
    if (!cargador) {
      setContenido(null)
      setCargando(false)
      return () => {
        activo = false
      }
    }
    setCargando(true)
    cargador()
      .then((cargada) => {
        if (!activo) return
        setContenido(cargada)
        setCargando(false)
      })
      .catch(() => {
        if (!activo) return
        setContenido(null)
        setCargando(false)
      })
    return () => {
      activo = false
    }
  }, [id])

  if (!unidad) return <NoEncontrada />

  const numero = unidades.findIndex((u) => u.id === unidad.id) + 1
  const resultado = leerResultado(`${titulacionId}:${unidad.id}`)

  return (
    <>
      <Miga
        pasos={[
          { texto: 'Inicio', to: '/' },
          { texto: corto, to: `/titulacion/${titulacionId}` },
          { texto: unidad.nombre },
        ]}
      />
      <p className="contexto">
        Estás estudiando <strong>{titulo?.nombre ?? corto}</strong> · Unidad {numero} de{' '}
        {unidades.length} · {unidad.nombre}
      </p>
      <h1>
        {unidad.emoji} {unidad.nombre}
      </h1>

      {cargando ? (
        <p className="nota" role="status">
          Cargando la unidad…
        </p>
      ) : contenido ? (
        <>
          <p className="entrada">{contenido.introduccion}</p>

          <div className="acciones">
            <BotonLeer texto={textoParaLeer(contenido)} />
          </div>

          <nav className="indice" aria-label="Contenido de la unidad">
            <strong>En esta unidad</strong>
            <ol>
              {contenido.secciones.map((seccion) => (
                <li key={seccion.id}>
                  <a href={`#${seccion.id}`}>{seccion.titulo}</a>
                </li>
              ))}
              <li>
                <a href="#resumen">Resumen rápido</a>
              </li>
            </ol>
          </nav>

          {unidad.id === 'nomenclatura' && <BarcoDiagrama />}

          {contenido.secciones.map((seccion) => (
            <section key={seccion.id} id={seccion.id} className="teoria">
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
                if (bloque.tipo === 'tabla') {
                  return (
                    <figure key={indice} className="tabla-teoria">
                      {bloque.titulo && <figcaption>{bloque.titulo}</figcaption>}
                      <div className="tabla-scroll" tabIndex={0}>
                        <table>
                          <thead>
                            <tr>
                              {bloque.cabecera.map((celda) => (
                                <th key={celda} scope="col">
                                  {celda}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {bloque.filas.map((fila) => (
                              <tr key={fila.join('-')}>
                                {fila.map((celda, i) =>
                                  i === 0 ? (
                                    <th key={i} scope="row">
                                      {celda}
                                    </th>
                                  ) : (
                                    <td key={i}>{celda}</td>
                                  )
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </figure>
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

          <section id="resumen" className="resumen">
            <h2>Resumen rápido</h2>
            <ul>
              {contenido.resumen.map((linea) => (
                <li key={linea}>{linea}</li>
              ))}
            </ul>
          </section>

          {contenido.recursos && (
            <section className="recursos">
              <h2>Para ver y ampliar</h2>
              <p className="nota">Vídeos y fuentes externas. Se abren en una pestaña nueva.</p>
              <ul className="lista-recursos">
                {contenido.recursos.map((recurso) => (
                  <li key={recurso.url}>
                    <span className={recurso.tipo === 'video' ? 'recurso-tipo video' : 'recurso-tipo'}>
                      {recurso.tipo === 'video' ? '▶ Vídeo' : 'Oficial'}
                    </span>
                    <a href={recurso.url} target="_blank" rel="noreferrer">
                      {recurso.titulo}
                    </a>
                    <p>{recurso.descripcion}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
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

      <section className="cierre-unidad">
        <h2>¿Lo tienes claro?</h2>
        <p className="nota">
          Preguntas con la explicación de cada opción. Elige cuántas hacer y en qué orden. Sin
          límite de intentos.
        </p>
        {resultado && (
          <p className="nota">
            Tu mejor resultado: <strong>{resultado.aciertos} de {resultado.total}</strong>.
          </p>
        )}
        <div className="acciones">
          <Link className="boton" to={`/${titulacionId}/unidad/${unidad.id}/test`}>
            Hacer el test de esta unidad
          </Link>
          <Link className="boton-secundario" to={`/titulacion/${titulacionId}`}>
            Volver al temario
          </Link>
        </div>
      </section>
    </>
  )
}
