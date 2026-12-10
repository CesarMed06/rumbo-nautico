import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Miga from '../components/Miga'
import {
  aniosDelArchivo,
  comunidadesConArchivo,
  convocatoriasDelArchivo,
  estadosPlantillaDelArchivo,
  examenesHistoricos,
  filtrarExamenes,
  incidenciasOficiales,
  indiceOficial,
  modelosDelArchivo,
  titulacionesDelArchivo,
  ULTIMA_COMPROBACION,
} from '../data/historico'
import {
  resumenTerritorios,
  territorios,
  ULTIMA_COMPROBACION_TERRITORIOS,
} from '../data/territorios'
import type { EstadoArchivo } from '../data/territorios'
import { formatos, FUENTE_FORMATOS, rutasGlobales, VIGENCIA_FORMATOS } from '../data/formatos'

const TODAS = 'Todas'

function etiquetaDocumentoTipo(tipo?: string, estadoPlantilla?: string) {
  if (estadoPlantilla === 'rectificada') return 'Documento rectificado'
  if (estadoPlantilla === 'provisional') return 'Documento provisional'
  if (tipo === 'simulacro-nautema') return 'Simulacro propio de NAUTEMA'
  return 'Documento oficial'
}

function claseDocumentoTipo(tipo?: string, estadoPlantilla?: string) {
  if (estadoPlantilla === 'rectificada') return 'rectificado'
  if (estadoPlantilla === 'provisional') return 'provisional'
  if (tipo === 'simulacro-nautema') return 'simulacro'
  return 'oficial'
}

function etiquetaEstado(estado: EstadoArchivo) {
  if (estado === 'publicado') return 'Archivo publicado'
  if (estado === 'parcial') return 'Archivo parcial'
  if (estado === 'estatal') return 'Archivo estatal'
  return 'Sin archivo público'
}

export default function Historico() {
  const [params] = useSearchParams()
  const [comunidad, setComunidad] = useState(TODAS)
  const [anio, setAnio] = useState(TODAS)
  const [titulacion, setTitulacion] = useState(params.get('titulacion') ?? TODAS)
  const [convocatoria, setConvocatoria] = useState(TODAS)
  const [modelo, setModelo] = useState(TODAS)
  const [estadoPlantilla, setEstadoPlantilla] = useState(TODAS)
  const [texto, setTexto] = useState('')

  const anios = aniosDelArchivo(examenesHistoricos)
  const convocatorias = convocatoriasDelArchivo(examenesHistoricos)
  const modelos = modelosDelArchivo(examenesHistoricos)
  const estadosPlantilla = estadosPlantillaDelArchivo(examenesHistoricos)

  const filtrados = filtrarExamenes(examenesHistoricos, {
    comunidad,
    anio,
    titulacion,
    convocatoria,
    modelo,
    estadoPlantilla,
    texto,
  })

  const territoriosFiltrados = territorios.filter(
    (territorio) => comunidad === TODAS || territorio.nombre === comunidad
  )
  const comunidadesDetalladas = comunidadesConArchivo(examenesHistoricos)

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Exámenes oficiales' }]} />
      <h1>📚 Exámenes oficiales de España</h1>
      <p className="entrada">
        Un archivo nacional de convocatorias, cuestionarios y plantillas. Cuando una administración
        publica sus documentos, los enlazamos directamente. Cuando no los publica, lo decimos y
        dejamos su portal oficial.
      </p>

      <div className="aviso">
        <strong>Examen histórico, simulacro y pregunta propia no son lo mismo</strong>
        <p>
          Un examen histórico es el documento de una convocatoria real. Un simulacro es el que genera
          NAUTEMA con su banco y las reglas oficiales. Una pregunta propia se inspira en el temario,
          no copia el examen. Aquí solo enlazamos documentos oficiales.
        </p>
      </div>

      <div className="panel-datos">
        <div>
          <span className="dato-etiqueta">Territorios</span>
          <strong>{resumenTerritorios.total}</strong>
        </div>
        <div>
          <span className="dato-etiqueta">Con archivo publicado</span>
          <strong>{resumenTerritorios.publicados}</strong>
        </div>
        <div>
          <span className="dato-etiqueta">Archivo parcial</span>
          <strong>{resumenTerritorios.parciales}</strong>
        </div>
        <div>
          <span className="dato-etiqueta">Sin archivo público</span>
          <strong>{resumenTerritorios.sinArchivo}</strong>
        </div>
        <div>
          <span className="dato-etiqueta">Fuentes estatales</span>
          <strong>{resumenTerritorios.estatales}</strong>
        </div>
      </div>

      <div className="config">
        <div className="config-grupo">
          <label className="campo">
            <span>Buscar</span>
            <input
              type="search"
              value={texto}
              onChange={(evento) => setTexto(evento.target.value)}
              placeholder="Titulación, comunidad, modelo…"
              aria-label="Buscar en el archivo de exámenes"
            />
          </label>
        </div>
        <div className="config-grupo">
          <label className="campo">
            <span>Comunidad o territorio</span>
            <select value={comunidad} onChange={(evento) => setComunidad(evento.target.value)}>
              <option value={TODAS}>Toda España</option>
              {territorios.map((territorio) => (
                <option key={territorio.id} value={territorio.nombre}>
                  {territorio.nombre}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="config-grupo">
          <label className="campo">
            <span>Año</span>
            <select value={anio} onChange={(evento) => setAnio(evento.target.value)}>
              <option value={TODAS}>Todos</option>
              {anios.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="config-grupo">
          <label className="campo">
            <span>Modelo</span>
            <select value={modelo} onChange={(evento) => setModelo(evento.target.value)}>
              <option value={TODAS}>Todos</option>
              {modelos.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="config-grupo">
          <label className="campo">
            <span>Estado de plantilla</span>
            <select value={estadoPlantilla} onChange={(evento) => setEstadoPlantilla(evento.target.value)}>
              <option value={TODAS}>Todos</option>
              {estadosPlantilla.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="config-grupo">
          <label className="campo">
            <span>Convocatoria</span>
            <select
              value={convocatoria}
              onChange={(evento) => setConvocatoria(evento.target.value)}
            >
              <option value={TODAS}>Todas</option>
              {convocatorias.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="config-grupo">
        <span className="config-etiqueta">Titulación</span>
        <div className="chips" role="group" aria-label="Filtrar por titulación">
          {[TODAS, ...titulacionesDelArchivo(examenesHistoricos)].map((opcion) => (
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

      <h2>Documentos con cuestionario y plantilla</h2>
      <p className="nota">
        {filtrados.length} {filtrados.length === 1 ? 'examen' : 'exámenes'} con documentos
        detallados. El detalle documento a documento cubre {comunidadesDetalladas.join(', ')}. Las
        demás comunidades tienen su archivo oficial enlazado más abajo.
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
            <p className="nota">
              <span className={`estado-documento ${claseDocumentoTipo(examen.tipo, examen.estadoPlantilla)}`}>
                {etiquetaDocumentoTipo(examen.tipo, examen.estadoPlantilla)}
              </span>
              {' · '}
              {examen.comunidad}
              {examen.administracion ? ` · ${examen.administracion}` : ''}
              {examen.estadoPlantilla === 'rectificada' ? ' · Plantilla rectificada' : ''}
              {examen.estadoPlantilla === 'provisional' ? ' · Plantilla provisional' : ''}
              {examen.sede ? ` · ${examen.sede}` : ''}
              {examen.fecha ? ` · ${examen.fecha}` : ''}
              {examen.verificado === false ? ' · Sin verificar' : ''}
            </p>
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
        <p className="aviso">
          No hay documentos detallados con esos filtros. Consulta el archivo oficial de la comunidad
          en la lista siguiente.
        </p>
      )}

      <h2>Archivo por comunidad</h2>
      <p className="nota">
        Última comprobación: {ULTIMA_COMPROBACION_TERRITORIOS}. Un archivo «parcial» significa que la
        administración solo publica las últimas convocatorias o las plantillas en curso. «Sin archivo
        público» significa que no se ha localizado un archivo de exámenes, no que no haya exámenes.
      </p>
      <ul className="lista-territorios">
        {territoriosFiltrados.map((territorio) => (
          <li key={territorio.id} className="tarjeta-territorio">
            <div className="historico-cabecera">
              <strong>{territorio.nombre}</strong>
              <span className={`estado-archivo ${territorio.estado}`}>
                {etiquetaEstado(territorio.estado)}
              </span>
            </div>
            <p className="nota">{territorio.administracion}</p>
            <p>
              <strong>Cobertura:</strong> {territorio.cobertura}
            </p>
            <p className="nota">{territorio.nota}</p>
            <div className="acciones">
              {territorio.archivo && (
                <a
                  className="boton-secundario"
                  href={territorio.archivo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Archivo de exámenes ↗
                </a>
              )}
              <a
                className="boton-secundario"
                href={territorio.portal}
                target="_blank"
                rel="noreferrer"
              >
                Portal oficial ↗
              </a>
              {territorio.convocatorias && (
                <a
                  className="boton-secundario"
                  href={territorio.convocatorias}
                  target="_blank"
                  rel="noreferrer"
                >
                  Convocatorias ↗
                </a>
              )}
              {territorio.escuelas && (
                <a
                  className="boton-secundario"
                  href={territorio.escuelas}
                  target="_blank"
                  rel="noreferrer"
                >
                  Escuelas ↗
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      <h2>Formatos oficiales de examen</h2>
      <p className="nota">
        {FUENTE_FORMATOS}. {VIGENCIA_FORMATOS}. Las comunidades aplican este formato estatal; lo que
        cambia es la convocatoria, la sede y las tasas.
      </p>
      <div className="tabla-scroll" tabIndex={0}>
        <table className="tabla-examen">
          <thead>
            <tr>
              <th scope="col">Titulación y módulo</th>
              <th scope="col">Preguntas</th>
              <th scope="col">Tiempo</th>
              <th scope="col">Aciertos</th>
              <th scope="col">Bloques con límite</th>
            </tr>
          </thead>
          <tbody>
            {formatos.map((formato) => (
              <tr key={formato.id}>
                <th scope="row">{formato.nombre}</th>
                <td>{formato.preguntas}</td>
                <td>{formato.minutos} min</td>
                <td>{formato.aciertosMinimos}</td>
                <td>
                  {formato.bloques
                    .filter((bloque) => bloque.maxErrores !== undefined)
                    .map((bloque) => `${bloque.materia}: ${bloque.maxErrores} fallos`)
                    .join(' · ') || '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Ruta global de PY y CY</h3>
      <ul className="lista-teoria">
        {rutasGlobales.map((ruta) => (
          <li key={ruta.titulacionId}>
            <strong>{ruta.nombre}:</strong> {ruta.preguntas} preguntas, {ruta.minutos} minutos,{' '}
            {ruta.aciertosMinimos} aciertos y máximo {ruta.maxErrores} fallos. {ruta.nota}
          </li>
        ))}
      </ul>
      <p className="nota">
        La ruta por módulos es una alternativa a la ruta global. Un módulo aprobado vale en la misma
        administración durante las dos convocatorias siguientes en las que se examine ese título.
      </p>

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

      <h2>Índice histórico de Andalucía</h2>
      <p className="nota">
        El archivo detallado de NAUTEMA usa la Junta de Andalucía. Su índice conserva cuestionarios y
        plantillas desde 2015. Última comprobación: {ULTIMA_COMPROBACION}.
      </p>
      <ul className="lista-enlaces">
        <li>
          <a href={indiceOficial} target="_blank" rel="noreferrer">
            Índice oficial de cuestionarios y plantillas (2015–2026) ↗
          </a>
        </li>
      </ul>

      <p className="nota">
        Los documentos pertenecen a sus administraciones. NAUTEMA solo los enlaza; no los copia ni los
        presenta como propios. Si un enlace falla, la comprobación automática abrirá una incidencia.
      </p>
    </>
  )
}
