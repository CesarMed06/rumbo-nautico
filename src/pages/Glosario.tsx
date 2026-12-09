import { useState } from 'react'
import { Link } from 'react-router-dom'
import Miga from '../components/Miga'
import { buscarGlosario, glosario } from '../data/glosario'
import { titulaciones } from '../data/titulaciones'

function rutaDeUnidad(unidadId: string) {
  for (const titulo of titulaciones) {
    for (const modulo of titulo.modulos) {
      if (modulo.unidades.some((unidad) => unidad.id === unidadId)) {
        return `/${titulo.id}/unidad/${unidadId}`
      }
    }
  }
  return null
}

export default function Glosario() {
  const [consulta, setConsulta] = useState('')
  const resultados = buscarGlosario(consulta)

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Glosario' }]} />
      <h1>📖 Glosario náutico</h1>
      <p className="entrada">
        Definiciones cortas de los términos que más se repiten en la teoría y en los exámenes. Cada
        entrada enlaza a la unidad donde se explica.
      </p>

      <label className="campo">
        <span>Buscar un término</span>
        <input
          type="search"
          value={consulta}
          onChange={(evento) => setConsulta(evento.target.value)}
          placeholder="Abatimiento, RIPA, sentina…"
        />
      </label>

      <p className="nota">
        {resultados.length} de {glosario.length} términos.
      </p>

      <dl className="lista-glosario">
        {resultados.map((entrada) => {
          const ruta = entrada.unidad ? rutaDeUnidad(entrada.unidad) : null
          return (
            <div key={entrada.termino} className="entrada-glosario">
              <dt>{entrada.termino}</dt>
              <dd>
                <p>{entrada.definicion}</p>
                {ruta && (
                  <Link className="enlace-unidad" to={ruta}>
                    Ver la unidad relacionada →
                  </Link>
                )}
              </dd>
            </div>
          )
        })}
      </dl>

      {resultados.length === 0 && (
        <p className="aviso">
          No hay términos con esa búsqueda. Prueba con una palabra más corta o consulta el buscador
          global.
        </p>
      )}

      <div className="acciones">
        <Link className="boton" to="/buscar">
          Buscar también en la teoría y las preguntas
        </Link>
      </div>
    </>
  )
}
