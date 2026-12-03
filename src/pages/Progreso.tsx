import { useState } from 'react'
import { Link } from 'react-router-dom'
import Miga from '../components/Miga'
import { borrarHistorial, leerHistorial } from '../services/progreso'
import type { Intento } from '../services/progreso'
import { unidadesPer } from '../data/per'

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

export default function Progreso() {
  const [historial, setHistorial] = useState<Intento[]>(() => leerHistorial())
  const [confirmar, setConfirmar] = useState(false)

  const intentos = historial.length
  const totalPreguntas = historial.reduce((suma, intento) => suma + intento.total, 0)
  const totalAciertos = historial.reduce((suma, intento) => suma + intento.aciertos, 0)
  const media = totalPreguntas > 0 ? Math.round((totalAciertos / totalPreguntas) * 100) : 0
  const distintas = new Set(historial.flatMap((intento) => intento.preguntas)).size
  const simulacros = historial.filter((intento) => intento.ambito === 'simulacro')
  const aprobados = simulacros.filter((intento) => intento.aprobado === true).length

  function borrar() {
    borrarHistorial()
    setHistorial([])
    setConfirmar(false)
  }

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Mi progreso' }]} />
      <h1>📈 Mi progreso</h1>
      <p className="entrada">
        Todo lo que haces se guarda solo en este dispositivo, sin cuenta y sin enviar nada a
        ninguna parte. Aquí tienes tus intentos, tus mejores marcas y las preguntas que ya has
        trabajado.
      </p>

      {intentos === 0 ? (
        <div className="aviso">
          <strong>Todavía no hay intentos guardados.</strong>
          <p>
            Haz un test de una unidad o una tanda de práctica libre y aparecerá aquí. También se
            guardan los simulacros completos.
          </p>
          <div className="acciones">
            <Link className="boton" to="/titulacion/per">
              Empezar por el PER
            </Link>
            <Link className="boton-secundario" to="/practica">
              Práctica libre
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="panel-progreso">
            <div>
              <strong>{intentos}</strong>
              <span>intentos guardados</span>
            </div>
            <div>
              <strong>{media} %</strong>
              <span>acierto medio</span>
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
          </div>

          <h2>Por unidad</h2>
          <p className="nota">
            Solo aparecen las unidades que has practicado. El porcentaje es la media de todos tus
            intentos, no solo la mejor marca.
          </p>
          <ul className="lista-progreso">
            {unidadesPer.map((unidad) => {
              const deUnidad = historial.filter((intento) => intento.unidadId === unidad.id)
              if (deUnidad.length === 0) return null
              const preguntas = deUnidad.reduce((suma, intento) => suma + intento.total, 0)
              const aciertos = deUnidad.reduce((suma, intento) => suma + intento.aciertos, 0)
              const porcentaje = Math.round((aciertos / preguntas) * 100)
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
                  <span className={porcentaje >= 70 ? 'porcentaje bien' : 'porcentaje mal'}>
                    {porcentaje} %
                  </span>
                </li>
              )
            })}
          </ul>

          <h2>Últimos intentos</h2>
          <div className="tabla-scroll">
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
                {historial.slice(0, 20).map((intento) => (
                  <tr key={intento.id}>
                    <td>{fecha(intento.fecha)}</td>
                    <th scope="row">
                      {intento.nombre}
                      <small className="etiqueta-ambito">
                        {intento.ambito === 'simulacro'
                          ? 'Simulacro'
                          : intento.ambito === 'practica'
                            ? 'Práctica libre'
                            : 'Test'}
                      </small>
                    </th>
                    <td>
                      {intento.aciertos} de {intento.total} (
                      {Math.round((intento.aciertos / intento.total) * 100)} %)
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
            {confirmar ? (
              <>
                <button className="boton-secundario" onClick={borrar}>
                  Sí, borrar todo el historial
                </button>
                <button className="boton-secundario" onClick={() => setConfirmar(false)}>
                  Cancelar
                </button>
              </>
            ) : (
              <button className="boton-secundario" onClick={() => setConfirmar(true)}>
                Borrar el historial
              </button>
            )}
          </div>
          <p className="nota">
            Borrar el historial no borra tus mejores marcas por unidad. Esos datos siguen en este
            dispositivo hasta que borres los datos del navegador.
          </p>
        </>
      )}
    </>
  )
}
