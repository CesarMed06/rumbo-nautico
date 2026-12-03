import { useState } from 'react'
import Miga from '../components/Miga'
import {
  convocatoriasOficiales,
  examenesHistoricos,
  incidenciasOficiales,
  indiceOficial,
  titulacionesHistoricas,
} from '../data/historico'

const TODAS = 'Todas'

export default function Historico() {
  const [titulacion, setTitulacion] = useState(TODAS)
  const [convocatoria, setConvocatoria] = useState(TODAS)

  const convocatorias = Array.from(
    new Set(examenesHistoricos.map((examen) => `${examen.anio} · ${examen.convocatoria}`))
  )

  const filtrados = examenesHistoricos.filter((examen) => {
    const clave = `${examen.anio} · ${examen.convocatoria}`
    return (
      (titulacion === TODAS || examen.titulacion === titulacion) &&
      (convocatoria === TODAS || clave === convocatoria)
    )
  })

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Exámenes oficiales' }]} />
      <h1>📚 Exámenes oficiales</h1>
      <p className="entrada">
        Cuestionarios y plantillas de soluciones publicados por la Junta de Andalucía. Son
        documentos oficiales, con su convocatoria, su modelo y su plantilla: aquí no inventamos ni
        reescribimos nada, enlazamos el original.
      </p>

      <div className="aviso">
        <strong>Esto no es un simulacro</strong>
        <p>
          Un examen histórico es el documento de una convocatoria real. Un simulacro con formato
          oficial es el que genera NAUTEMA con su banco de preguntas y las reglas del examen. Son
          cosas distintas y las tienes separadas a propósito.
        </p>
      </div>

      <div className="config">
        <div className="config-grupo">
          <span className="config-etiqueta">Titulación</span>
          <div className="chips" role="group" aria-label="Filtrar por titulación">
            {[TODAS, ...titulacionesHistoricas].map((opcion) => (
              <button
                key={opcion}
                className="chip"
                aria-pressed={titulacion === opcion}
                onClick={() => setTitulacion(opcion)}
              >
                {opcion}
              </button>
            ))}
          </div>
        </div>
        <div className="config-grupo">
          <span className="config-etiqueta">Convocatoria</span>
          <div className="chips" role="group" aria-label="Filtrar por convocatoria">
            {[TODAS, ...convocatorias].map((opcion) => (
              <button
                key={opcion}
                className="chip"
                aria-pressed={convocatoria === opcion}
                onClick={() => setConvocatoria(opcion)}
              >
                {opcion}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="nota">
        {filtrados.length} {filtrados.length === 1 ? 'documento' : 'documentos'} con cuestionario y
        plantilla. Se abren en la web oficial de la Junta.
      </p>

      <ul className="lista-historico">
        {filtrados.map((examen) => (
          <li key={examen.id}>
            <div className="historico-cabecera">
              <strong>
                {examen.titulacion} · {examen.modelo}
              </strong>
              <span className="etiqueta">
                {examen.anio} · {examen.convocatoria}
              </span>
            </div>
            <p className="nota">Andalucía · Documento oficial</p>
            <div className="acciones">
              {examen.documentos.map((documento) => (
                <a
                  key={documento.url}
                  className="boton-secundario"
                  href={documento.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {documento.etiqueta} ↗
                </a>
              ))}
              <a
                className="boton-secundario"
                href={examen.pagina}
                target="_blank"
                rel="noreferrer"
              >
                Ver la convocatoria ↗
              </a>
            </div>
          </li>
        ))}
      </ul>

      {filtrados.length === 0 && (
        <p className="aviso">No hay documentos con esos filtros. Prueba con otra combinación.</p>
      )}

      <h2>Incidencias y anulaciones</h2>
      {incidenciasOficiales.map((incidencia) => (
        <div key={incidencia.url} className="aviso">
          <strong>
            {incidencia.anio} · {incidencia.convocatoria}
          </strong>
          <p>{incidencia.texto}</p>
          <a href={incidencia.url} target="_blank" rel="noreferrer">
            Leer el acuerdo del tribunal ↗
          </a>
        </div>
      ))}

      <h2>Más convocatorias</h2>
      <p className="nota">
        Las convocatorias de 2025 y 2026 están enlazadas aquí. Para años anteriores, el índice
        oficial de la Junta conserva los cuestionarios desde 2015.
      </p>
      <ul className="lista-enlaces">
        {convocatoriasOficiales.map((convocatoria) => (
          <li key={convocatoria.url}>
            <a href={convocatoria.url} target="_blank" rel="noreferrer">
              {convocatoria.anio} · {convocatoria.convocatoria} convocatoria ↗
            </a>
          </li>
        ))}
        <li>
          <a href={indiceOficial} target="_blank" rel="noreferrer">
            Índice oficial de cuestionarios y plantillas (2015–2026) ↗
          </a>
        </li>
      </ul>

      <p className="nota">
        Los documentos son de la Junta de Andalucía. NAUTEMA solo los enlaza; no los copia ni los
        presenta como propios. Si detectas un enlace roto, avísanos y lo revisamos.
      </p>
    </>
  )
}
