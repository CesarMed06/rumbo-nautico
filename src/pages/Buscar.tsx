import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Miga from '../components/Miga'
import { preguntasPorUnidad } from '../data/preguntas'
import { titulaciones } from '../data/titulaciones'
import { glosario } from '../data/glosario'

type ResultadoPregunta = {
  id: string
  enunciado: string
  unidadId: string
  titulacionId: string
  unidadNombre: string
}

function normalizar(texto: string) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

const unidades = titulaciones.flatMap((titulo) =>
  titulo.modulos.flatMap((modulo) =>
    modulo.unidades.map((unidad) => ({
      ...unidad,
      titulacionId: titulo.id,
      titulacionCorto: titulo.corto,
    }))
  )
)

const preguntas: ResultadoPregunta[] = Object.entries(preguntasPorUnidad).flatMap(
  ([unidadId, lista]) => {
    const unidad = unidades.find((item) => item.id === unidadId)
    if (!unidad) return []
    return lista.map((pregunta) => ({
      id: pregunta.id,
      enunciado: pregunta.enunciado,
      unidadId,
      titulacionId: unidad.titulacionId,
      unidadNombre: unidad.nombre,
    }))
  }
)

export default function Buscar() {
  const [consulta, setConsulta] = useState('')
  const texto = normalizar(consulta.trim())

  const resultados = useMemo(() => {
    if (texto.length < 2) return { preguntas: [], unidades: [], glosario: [] }
    return {
      preguntas: preguntas
        .filter((pregunta) => normalizar(pregunta.enunciado).includes(texto))
        .slice(0, 30),
      unidades: unidades
        .filter(
          (unidad) =>
            normalizar(unidad.nombre).includes(texto) ||
            normalizar(unidad.resumen).includes(texto)
        )
        .slice(0, 20),
      glosario: glosario
        .filter(
          (entrada) =>
            normalizar(entrada.termino).includes(texto) ||
            normalizar(entrada.definicion).includes(texto)
        )
        .slice(0, 20),
    }
  }, [texto])

  const total =
    resultados.preguntas.length + resultados.unidades.length + resultados.glosario.length

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Buscar' }]} />
      <h1>🔎 Buscar en NAUTEMA</h1>
      <p className="entrada">
        Busca un concepto en los enunciados de las preguntas, en los títulos y resúmenes de las
        unidades y en el glosario. Todo se hace en tu navegador.
      </p>

      <label className="campo">
        <span>Qué quieres buscar</span>
        <input
          type="search"
          value={consulta}
          onChange={(evento) => setConsulta(evento.target.value)}
          placeholder="Corriente, balizamiento, meridiana…"
          autoFocus
        />
      </label>

      {texto.length < 2 ? (
        <p className="nota">Escribe al menos dos letras para buscar.</p>
      ) : (
        <p className="nota" role="status">
          {total} {total === 1 ? 'resultado' : 'resultados'} para «{consulta}».
        </p>
      )}

      {resultados.unidades.length > 0 && (
        <section>
          <h2>Unidades</h2>
          <ul className="lista-resultados">
            {resultados.unidades.map((unidad) => (
              <li key={`${unidad.titulacionId}-${unidad.id}`}>
                <Link to={`/${unidad.titulacionId}/unidad/${unidad.id}`}>
                  <strong>
                    {unidad.emoji} {unidad.nombre}
                  </strong>
                  <span className="etiqueta">{unidad.titulacionCorto}</span>
                  <small>{unidad.resumen}</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {resultados.preguntas.length > 0 && (
        <section>
          <h2>Preguntas</h2>
          <ul className="lista-resultados">
            {resultados.preguntas.map((pregunta) => (
              <li key={pregunta.id}>
                <Link to={`/${pregunta.titulacionId}/unidad/${pregunta.unidadId}`}>
                  <strong>{pregunta.enunciado}</strong>
                  <small>
                    {pregunta.unidadNombre} · {pregunta.id}
                  </small>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {resultados.glosario.length > 0 && (
        <section>
          <h2>Glosario</h2>
          <dl className="lista-glosario">
            {resultados.glosario.map((entrada) => (
              <div key={entrada.termino} className="entrada-glosario">
                <dt>{entrada.termino}</dt>
                <dd>{entrada.definicion}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {texto.length >= 2 && total === 0 && (
        <p className="aviso">
          No hay resultados. Prueba con otra palabra o consulta el glosario completo.
        </p>
      )}
    </>
  )
}
