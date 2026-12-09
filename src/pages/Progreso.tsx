import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Miga from '../components/Miga'
import {
  borrarTodoProgreso,
  exportarHistorial,
  importarHistorial,
  leerArchivo,
  leerHistorial,
} from '../services/progreso'
import type { Intento } from '../services/progreso'
import { unidadesDe } from '../data/titulaciones'

type Titulacion = 'per' | 'pnb' | 'py' | 'cy'

function fecha(iso: string) {
  return new Date(iso).toLocaleString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function duracion(segundos: number) {
  if (!segundos) return '—'
  const minutos = Math.floor(segundos / 60)
  const resto = segundos % 60
  if (minutos === 0) return `${resto} s`
  return resto === 0 ? `${minutos} min` : `${minutos} min ${resto} s`
}

function etiquetaAmbito(ambito: Intento['ambito']) {
  if (ambito === 'simulacro') return 'Simulacro'
  if (ambito === 'practica') return 'Práctica libre'
  if (ambito === 'repaso') return 'Repaso de falladas'
  if (ambito === 'historico') return 'Examen histórico'
  return 'Test'
}

function porcentaje(aciertos: number, total: number) {
  return total > 0 ? Math.round((aciertos / total) * 100) : 0
}

export default function Progreso() {
  const [historial, setHistorial] = useState<Intento[]>(() => leerHistorial())
  const [titulacion, setTitulacion] = useState<Titulacion>('per')
  const [confirmar, setConfirmar] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [archivados, setArchivados] = useState<Intento[]>(() => leerArchivo())
  const entradaArchivo = useRef<HTMLInputElement>(null)

  const deTitulacion = historial.filter((intento) => intento.titulacion === titulacion)
  const intentos = deTitulacion.length
  const totalPreguntas = deTitulacion.reduce((suma, intento) => suma + intento.total, 0)
  const totalAciertos = deTitulacion.reduce((suma, intento) => suma + intento.aciertos, 0)
  const media = porcentaje(totalAciertos, totalPreguntas)
  const distintas = new Set(deTitulacion.flatMap((intento) => intento.preguntas)).size
  const simulacros = deTitulacion.filter((intento) => intento.ambito === 'simulacro')
  const aprobados = simulacros.filter((intento) => intento.aprobado === true).length
  const repasos = deTitulacion.filter((intento) => intento.ambito === 'repaso').length
  const ultimos = deTitulacion.slice(0, 5)
  const mediaUltimos =
    ultimos.length > 0
      ? Math.round(
          ultimos.reduce(
            (suma, intento) => suma + porcentaje(intento.aciertos, intento.total),
            0
          ) / ultimos.length
        )
      : 0
  const unidades = unidadesDe(titulacion)
  const archivadosFiltrados = archivados.filter((intento) => intento.titulacion === titulacion)

  function borrar() {
    borrarTodoProgreso()
    setHistorial([])
    setArchivados([])
    setConfirmar(false)
    setMensaje('Se han borrado el historial y las marcas guardadas en este dispositivo.')
  }

  function descargar() {
    const blob = new Blob([exportarHistorial()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const enlace = document.createElement('a')
    enlace.href = url
    enlace.download = `nautema-progreso-${new Date().toISOString().slice(0, 10)}.json`
    enlace.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setMensaje(
      'Copia de seguridad descargada: historial, archivo antiguo, mejores marcas y sesiones a medias. Guárdala donde no se borre con los datos del navegador.'
    )
  }

  async function importar(evento: React.ChangeEvent<HTMLInputElement>) {
    const fichero = evento.target.files?.[0]
    if (!fichero) return
    try {
      const resultado = importarHistorial(await fichero.text())
      setHistorial(leerHistorial())
      setArchivados(leerArchivo())
      setMensaje(
        `Copia restaurada: ${resultado.importados} intentos, ${resultado.archivados} archivados y ${resultado.claves} marcas o sesiones. ${resultado.total} intentos activos en total.`
      )
    } catch (error) {
      setMensaje(error instanceof Error ? error.message : 'No se ha podido importar el archivo.')
    } finally {
      evento.target.value = ''
    }
  }

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Mi progreso' }]} />
      <h1>📈 Mi progreso</h1>
      <p className="entrada">
        Tu progreso se guarda solo en este navegador, sin cuenta y sin sincronizarse con NAUTEMA.
        Elige la titulación para no mezclar nunca los resultados del PER con los del PNB. Como en
        cualquier web, el alojamiento puede registrar metadatos técnicos de las peticiones.
      </p>

      <div className="chips" role="group" aria-label="Titulación del progreso">
        {(['per', 'pnb', 'py', 'cy'] as Titulacion[]).map((opcion) => (
          <button
            key={opcion}
            className="chip"
            aria-pressed={titulacion === opcion}
            onClick={() => setTitulacion(opcion)}
          >
            {opcion.toUpperCase()}
          </button>
        ))}
      </div>

      {mensaje && (
        <p className="aviso" role="status">
          {mensaje}
        </p>
      )}

      {intentos === 0 ? (
        <div className="aviso">
          <strong>No hay intentos activos de {titulacion.toUpperCase()}.</strong>
          <p>
            Haz un test de una unidad o una tanda de práctica libre y aparecerá aquí. Los
            simulacros y los repasos de falladas se guardan con su propia etiqueta.
          </p>
          <div className="acciones">
            <Link className="boton" to={`/titulacion/${titulacion}`}>
              Empezar por el {titulacion.toUpperCase()}
            </Link>
            <Link className="boton-secundario" to="/practica">
              Práctica libre
            </Link>
            <Link className="boton-secundario" to="/repaso">
              Repaso y favoritas
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="panel-progreso">
            <div>
              <strong>{intentos}</strong>
              <span>
                {intentos === 1 ? 'intento' : 'intentos'} de {titulacion.toUpperCase()}
              </span>
            </div>
            <div>
              <strong>{media} %</strong>
              <span>acierto sobre todas las respuestas</span>
            </div>
            <div>
              <strong>{mediaUltimos} %</strong>
              <span>media de los últimos 5 intentos</span>
            </div>
            <div>
              <strong>{distintas}</strong>
              <span>preguntas distintas</span>
            </div>
            <div>
              <strong>
                {aprobados} de {simulacros.length}
              </strong>
              <span>simulacros aprobados</span>
            </div>
            <div>
              <strong>{repasos}</strong>
              <span>repasos de falladas (no cuentan como test)</span>
            </div>
          </div>

          <p className="nota">
            El porcentaje global es el total de aciertos dividido entre todas las respuestas
            registradas. No mide por sí solo cuánto temario dominas: repetir preguntas fáciles sube
            la media. Para eso están las preguntas distintas y los simulacros completos.
          </p>

          <h2>Por unidad</h2>
          <p className="nota">
            Solo aparecen las unidades que has practicado en {titulacion.toUpperCase()}. El
            porcentaje es la media de todos tus intentos de esa unidad, no solo la mejor marca.
          </p>
          <ul className="lista-progreso">
            {unidades.map((unidad) => {
              const deUnidad = deTitulacion.filter((intento) => intento.unidadId === unidad.id)
              if (deUnidad.length === 0) return null
              const preguntas = deUnidad.reduce((suma, intento) => suma + intento.total, 0)
              const aciertos = deUnidad.reduce((suma, intento) => suma + intento.aciertos, 0)
              const nota = porcentaje(aciertos, preguntas)
              return (
                <li key={unidad.id}>
                  <div>
                    <strong>
                      {unidad.emoji} {unidad.nombre}
                    </strong>
                    <small>
                      {deUnidad.length} {deUnidad.length === 1 ? 'intento' : 'intentos'} ·{' '}
                      {aciertos} de {preguntas} aciertos
                    </small>
                  </div>
                  <span className={nota >= 70 ? 'porcentaje bien' : 'porcentaje mal'}>{nota} %</span>
                </li>
              )
            })}
          </ul>

          <h2>Últimos intentos</h2>
          <div className="tabla-scroll" tabIndex={0}>
            <table className="tabla-examen">
              <thead>
                <tr>
                  <th scope="col">Fecha</th>
                  <th scope="col">Qué hiciste</th>
                  <th scope="col">Resultado</th>
                  <th scope="col">Tiempo</th>
                </tr>
              </thead>
              <tbody>
                {deTitulacion.slice(0, 20).map((intento) => (
                  <tr key={intento.id}>
                    <td>{fecha(intento.fecha)}</td>
                    <th scope="row">
                      {intento.nombre}
                      <small className="etiqueta-ambito">{etiquetaAmbito(intento.ambito)}</small>
                    </th>
                    <td>
                      {intento.aciertos} de {intento.total} (
                      {porcentaje(intento.aciertos, intento.total)} %)
                    </td>
                    <td>{duracion(intento.segundos)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="acciones">
            <Link className="boton" to="/practica">
              Seguir practicando
            </Link>
            <Link className="boton-secundario" to="/repaso">
              Repaso y favoritas
            </Link>
          </div>
        </>
      )}

      {archivadosFiltrados.length > 0 && (
        <>
          <h2>Intentos archivados</h2>
          <p className="nota">
            Cuando el historial supera los 1.000 intentos, los más antiguos pasan a este archivo
            para no ocupar el almacenamiento del navegador. Aparecen aquí aunque no te quede ningún
            intento activo. Siguen contando como historial: se descargan con la copia de seguridad
            y se restauran al importarla. Aquí tienes los {archivadosFiltrados.length} de{' '}
            {titulacion.toUpperCase()}.
          </p>
          <div className="tabla-scroll" tabIndex={0}>
            <table className="tabla-examen">
              <thead>
                <tr>
                  <th scope="col">Fecha</th>
                  <th scope="col">Qué hiciste</th>
                  <th scope="col">Resultado</th>
                  <th scope="col">Tiempo</th>
                </tr>
              </thead>
              <tbody>
                {archivadosFiltrados.slice(0, 50).map((intento) => (
                  <tr key={intento.id}>
                    <td>{fecha(intento.fecha)}</td>
                    <th scope="row">
                      {intento.nombre}
                      <small className="etiqueta-ambito">{etiquetaAmbito(intento.ambito)}</small>
                    </th>
                    <td>
                      {intento.aciertos} de {intento.total} (
                      {porcentaje(intento.aciertos, intento.total)} %)
                    </td>
                    <td>{duracion(intento.segundos)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {archivadosFiltrados.length > 50 && (
            <p className="nota">
              Se muestran los 50 más recientes. La copia de seguridad incluye los{' '}
              {archivadosFiltrados.length}.
            </p>
          )}
        </>
      )}

      <h2>Copia de seguridad</h2>
      <p className="nota">
        Descarga un archivo con el historial, los intentos archivados, las mejores marcas y las
        sesiones a medias. Al restaurarlo en otro navegador no se borra lo que ya haya allí.
      </p>
      <div className="acciones">
        <button className="boton-secundario" onClick={descargar}>
          Descargar copia de seguridad
        </button>
        <button className="boton-secundario" onClick={() => entradaArchivo.current?.click()}>
          Restaurar una copia
        </button>
        <input
          ref={entradaArchivo}
          type="file"
          accept="application/json,.json"
          onChange={importar}
          hidden
        />
      </div>

      {(intentos > 0 || archivadosFiltrados.length > 0) && (
        <>
          <div className="acciones">
            {confirmar ? (
              <>
                <button className="boton-secundario" onClick={borrar}>
                  Sí, borrar todo el progreso
                </button>
                <button className="boton-secundario" onClick={() => setConfirmar(false)}>
                  Cancelar
                </button>
              </>
            ) : (
              <button className="boton-secundario" onClick={() => setConfirmar(true)}>
                Borrar todo el progreso
              </button>
            )}
          </div>
          <p className="nota">
            Borrar todo elimina el historial, las mejores marcas y los tests a medias de este
            dispositivo. Descarga antes una copia si quieres conservarlos: la copia incluye también
            los intentos archivados.
          </p>
        </>
      )}
    </>
  )
}
