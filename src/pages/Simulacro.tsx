import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { examenDe } from '../data/examenes'
import type { ExamenOficial } from '../data/examenes'
import { corregirExamen, generarExamen } from '../services/examen'
import type { PreguntaExamen, ResultadoExamen } from '../services/examen'
import Miga from '../components/Miga'
import NoEncontrada from './NoEncontrada'

const LETRAS = ['A', 'B', 'C', 'D']

function reloj(segundos: number) {
  const m = Math.floor(segundos / 60)
  const s = segundos % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

export default function Simulacro() {
  const { id } = useParams()
  const examen = id ? examenDe(id) : undefined
  if (!examen) return <NoEncontrada />
  return <SimulacroExamen examen={examen} />
}

function SimulacroExamen({ examen }: { examen: ExamenOficial }) {
  const [estado, setEstado] = useState<'inicio' | 'examen' | 'resultado'>('inicio')
  const [preguntas, setPreguntas] = useState<PreguntaExamen[]>([])
  const [respuestas, setRespuestas] = useState<(number | null)[]>([])
  const [marcadas, setMarcadas] = useState<boolean[]>([])
  const [indice, setIndice] = useState(0)
  const [restante, setRestante] = useState(examen.minutos * 60)
  const [confirmar, setConfirmar] = useState(false)
  const [resultado, setResultado] = useState<ResultadoExamen | null>(null)

  const total = examen.bloques.reduce((suma, bloque) => suma + bloque.preguntas, 0)

  function empezar() {
    const lista = generarExamen(examen)
    setPreguntas(lista)
    setRespuestas(lista.map(() => null))
    setMarcadas(lista.map(() => false))
    setIndice(0)
    setRestante(examen.minutos * 60)
    setResultado(null)
    setConfirmar(false)
    setEstado('examen')
    window.scrollTo(0, 0)
  }

  function terminar() {
    if (estado !== 'examen') return
    setResultado(corregirExamen(examen, preguntas, respuestas))
    setEstado('resultado')
    setConfirmar(false)
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    if (estado !== 'examen') return
    const intervalo = setInterval(() => setRestante((valor) => (valor > 0 ? valor - 1 : 0)), 1000)
    return () => clearInterval(intervalo)
  }, [estado])

  useEffect(() => {
    if (estado === 'examen' && restante === 0 && preguntas.length > 0) terminar()
  }, [restante, estado])

  const miga = (
    <Miga
      pasos={[
        { texto: 'Inicio', to: '/' },
        { texto: examen.titulacionId.toUpperCase(), to: `/titulacion/${examen.titulacionId}` },
        { texto: 'Simulacro' },
      ]}
    />
  )

  if (estado === 'inicio') {
    return (
      <>
        {miga}
        <h1>📝 {examen.nombre}</h1>
        <p className="entrada">
          {total} preguntas de todo el temario, con la misma distribución y los mismos criterios
          que el examen oficial: {examen.minutos} minutos, mínimo de {examen.aciertosMinimos}{' '}
          aciertos y límite de fallos en los bloques que lo tienen.
        </p>

        <div className="panel-datos">
          <div>
            <span className="dato-etiqueta">Preguntas</span>
            <strong>{total}</strong>
          </div>
          <div>
            <span className="dato-etiqueta">Tiempo</span>
            <strong>{examen.minutos} minutos</strong>
          </div>
          <div>
            <span className="dato-etiqueta">Aciertos mínimos</span>
            <strong>{examen.aciertosMinimos}</strong>
          </div>
        </div>

        <h2>Cómo se reparten las preguntas</h2>
        <div className="tabla-scroll">
          <table className="tabla-examen">
            <thead>
              <tr>
                <th scope="col">Unidad</th>
                <th scope="col">Preguntas</th>
                <th scope="col">Máximo de fallos</th>
              </tr>
            </thead>
            <tbody>
              {examen.bloques.map((bloque) => (
                <tr key={bloque.unidadId}>
                  <th scope="row">{bloque.nombre}</th>
                  <td>{bloque.preguntas}</td>
                  <td>{bloque.maxErrores ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="destacado">
          <strong>Sin corrección hasta el final</strong>
          <p>
            Durante el examen no verás si aciertas. Puedes cambiar de pregunta, dejarlas marcadas
            para revisar y entregar cuando quieras. El tiempo corre desde que empiezas y no se
            detiene.
          </p>
        </div>

        <div className="acciones">
          <button className="boton" onClick={empezar}>
            Empezar el simulacro
          </button>
          <Link className="boton-secundario" to={`/titulacion/${examen.titulacionId}`}>
            Volver al temario
          </Link>
        </div>
      </>
    )
  }

  if (estado === 'resultado' && resultado) {
    const preguntasBien = resultado.aciertos
    return (
      <>
        {miga}
        <h1>Resultado del simulacro</h1>
        <p className={`resultado-estado ${resultado.aprobado ? 'aprobado' : 'a-repasar'}`}>
          {resultado.aprobado ? '✅ Aprobado' : '📚 No aprobado'}
        </p>
        <p className="resultado-grande">
          {preguntasBien} de {resultado.total}
        </p>
        <p className="entrada">
          {resultado.aprobado
            ? `Has superado todas las condiciones del examen oficial. ${Math.round(
                (preguntasBien / resultado.total) * 100
              )} % de aciertos.`
            : `Necesitas ${examen.aciertosMinimos} aciertos y no superar los fallos permitidos en cada bloque.`}
        </p>

        {resultado.motivos.length > 0 && (
          <div className="aviso">
            <strong>Por qué no está aprobado</strong>
            <ul>
              {resultado.motivos.map((motivo) => (
                <li key={motivo}>{motivo}</li>
              ))}
            </ul>
          </div>
        )}

        <h2>Fallos por unidad</h2>
        <div className="tabla-scroll">
          <table className="tabla-examen">
            <thead>
              <tr>
                <th scope="col">Unidad</th>
                <th scope="col">Fallos</th>
                <th scope="col">Límite</th>
                <th scope="col">Estado</th>
              </tr>
            </thead>
            <tbody>
              {resultado.bloques.map((bloque) => {
                const pasado = bloque.maxErrores === undefined || bloque.fallos <= bloque.maxErrores
                return (
                  <tr key={bloque.unidadId} className={pasado ? '' : 'fila-mal'}>
                    <th scope="row">{bloque.nombre}</th>
                    <td>
                      {bloque.fallos} de {bloque.total}
                    </td>
                    <td>{bloque.maxErrores ?? '—'}</td>
                    <td>{pasado ? 'Bien' : 'Se pasa'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="acciones">
          <button className="boton" onClick={empezar}>
            Repetir otro simulacro
          </button>
          <Link className="boton-secundario" to={`/titulacion/${examen.titulacionId}`}>
            Volver al temario
          </Link>
        </div>

        <h2>Revisión pregunta a pregunta</h2>
        <ul className="revision">
          {preguntas.map((pregunta, i) => {
            const elegida = respuestas[i]
            const bien = elegida === pregunta.correcta
            return (
              <li key={`${pregunta.id}-${i}`} className="revision-item">
                <p className="revision-enunciado">
                  <strong>
                    {i + 1}. {pregunta.enunciado}
                  </strong>
                </p>
                <p className={bien ? 'bien' : 'mal'}>
                  {bien ? '✅ Correcto' : '❌ Incorrecto'}: tu respuesta fue «
                  {elegida === null ? 'sin responder' : pregunta.opciones[elegida]}».
                </p>
                {!bien && (
                  <p>
                    Respuesta correcta: <strong>{pregunta.opciones[pregunta.correcta]}</strong>.
                  </p>
                )}
                <p className="nota">{pregunta.explicacion}</p>
                <ul className="explicaciones">
                  {pregunta.opciones.map((opcion, j) => (
                    <li
                      key={`${pregunta.id}-${j}`}
                      className={`explicacion-op ${
                        j === pregunta.correcta ? 'correcta' : 'incorrecta'
                      }`}
                    >
                      <span className="letra" aria-hidden="true">
                        {LETRAS[j] ?? j + 1}
                      </span>
                      <div>
                        <p className="explicacion-titulo">
                          <strong>{opcion}</strong>
                        </p>
                        <p>{pregunta.explicaciones[j]}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </>
    )
  }

  const pregunta = preguntas[indice]
  const sinContestar = respuestas.filter((valor) => valor === null).length
  const pendientesDeMarcar = marcadas.filter(Boolean).length

  return (
    <>
      {miga}

      <div className="barra-simulacro">
        <span className={restante <= 300 ? 'reloj reloj-apurado' : 'reloj'} aria-live="polite">
          ⏱ {reloj(restante)}
        </span>
        <span className="nota">
          Pregunta {indice + 1} de {preguntas.length} · {sinContestar} sin contestar
        </span>
      </div>

      <div className="barra" aria-hidden="true">
        <span style={{ width: `${((indice + 1) / preguntas.length) * 100}%` }} />
      </div>

      <h1 className="pregunta">{pregunta.enunciado}</h1>

      <div className="opciones">
        {pregunta.opciones.map((opcion, i) => (
          <button
            key={opcion}
            className={respuestas[indice] === i ? 'opcion elegida' : 'opcion'}
            aria-pressed={respuestas[indice] === i}
            onClick={() => {
              const copia = [...respuestas]
              copia[indice] = i
              setRespuestas(copia)
            }}
          >
            <span className="letra" aria-hidden="true">
              {LETRAS[i] ?? i + 1}
            </span>
            <span>{opcion}</span>
          </button>
        ))}
      </div>

      <div className="acciones">
        <button
          className="boton-secundario"
          onClick={() => setIndice(indice - 1)}
          disabled={indice === 0}
        >
          ← Anterior
        </button>
        <button
          className="boton-secundario"
          aria-pressed={marcadas[indice]}
          onClick={() => {
            const copia = [...marcadas]
            copia[indice] = !copia[indice]
            setMarcadas(copia)
          }}
        >
          {marcadas[indice] ? '★ Marcada para revisar' : '☆ Marcar para revisar'}
        </button>
        {indice < preguntas.length - 1 ? (
          <button className="boton" onClick={() => setIndice(indice + 1)}>
            Siguiente →
          </button>
        ) : (
          <button className="boton" onClick={() => setConfirmar(true)}>
            Entregar el examen
          </button>
        )}
      </div>

      <h2>Ir a una pregunta</h2>
      <div className="rejilla-preguntas" role="group" aria-label="Ir a una pregunta">
        {preguntas.map((_, i) => {
          const clases = ['numero-pregunta']
          if (respuestas[i] !== null) clases.push('contestada')
          if (marcadas[i]) clases.push('marcada')
          if (i === indice) clases.push('actual')
          return (
            <button
              key={i}
              className={clases.join(' ')}
              aria-current={i === indice}
              aria-label={`Pregunta ${i + 1}${respuestas[i] !== null ? ', contestada' : ''}${
                marcadas[i] ? ', marcada' : ''
              }`}
              onClick={() => {
                setIndice(i)
                window.scrollTo(0, 0)
              }}
            >
              {i + 1}
            </button>
          )
        })}
      </div>

      <div className="acciones">
        <button className="boton-secundario" onClick={() => setConfirmar(true)}>
          Entregar ahora
        </button>
      </div>

      {confirmar && (
        <div className="dialogo-fondo" role="presentation">
          <div
            className="dialogo"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-dialogo"
          >
            <h2 id="titulo-dialogo">¿Entregar el examen?</h2>
            <p>
              {sinContestar === 0
                ? 'Has contestado todas las preguntas.'
                : `Te quedan ${sinContestar} ${
                    sinContestar === 1 ? 'pregunta sin contestar' : 'preguntas sin contestar'
                  } y se contarán como fallo.`}
            </p>
            {pendientesDeMarcar > 0 && (
              <p className="nota">
                Tienes {pendientesDeMarcar} marcada{pendientesDeMarcar === 1 ? '' : 's'} para
                revisar.
              </p>
            )}
            <p className="nota">Una vez entregado no se puede continuar.</p>
            <div className="acciones">
              <button className="boton" onClick={terminar}>
                Sí, entregar
              </button>
              <button className="boton-secundario" onClick={() => setConfirmar(false)}>
                Seguir haciendo el examen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
