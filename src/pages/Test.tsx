import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { preguntasPorUnidad } from '../data/preguntas'
import type { Pregunta } from '../data/preguntas/tipos'
import { unidadesPer } from '../data/per'
import { guardarResultado, leerResultado } from '../services/progreso'
import NoEncontrada from './NoEncontrada'

type Modo = 'inmediato' | 'examen'

export default function Test() {
  const { id } = useParams()
  const preguntas = id ? preguntasPorUnidad[id] : undefined

  if (!id || !preguntas) return <NoEncontrada />

  return <TestUnidad unidadId={id} preguntas={preguntas} />
}

function TestUnidad({ unidadId, preguntas }: { unidadId: string; preguntas: Pregunta[] }) {
  const [empezado, setEmpezado] = useState(false)
  const [modo, setModo] = useState<Modo>('inmediato')
  const [indice, setIndice] = useState(0)
  const [respuestas, setRespuestas] = useState<(number | null)[]>(() => preguntas.map(() => null))
  const [comprobada, setComprobada] = useState(false)
  const [terminado, setTerminado] = useState(false)
  const mejor = leerResultado(unidadId)
  const unidad = unidadesPer.find((u) => u.id === unidadId)
  const nombre = unidad?.nombre ?? 'la unidad'

  const pregunta = preguntas[indice]
  const respuesta = respuestas[indice]
  const aciertos = respuestas.reduce<number>(
    (total, valor, i) => (valor === preguntas[i].correcta ? total + 1 : total),
    0
  )

  function empezar() {
    setEmpezado(true)
    setIndice(0)
    setRespuestas(preguntas.map(() => null))
    setComprobada(false)
    setTerminado(false)
    window.scrollTo(0, 0)
  }

  function elegir(opcion: number) {
    if (comprobada) return
    const copia = [...respuestas]
    copia[indice] = opcion
    setRespuestas(copia)
  }

  function siguiente() {
    if (indice === preguntas.length - 1) {
      const total = respuestas.reduce<number>(
        (suma, valor, i) => (valor === preguntas[i].correcta ? suma + 1 : suma),
        0
      )
      guardarResultado(unidadId, {
        aciertos: total,
        total: preguntas.length,
        fecha: new Date().toISOString(),
      })
      setTerminado(true)
      window.scrollTo(0, 0)
      return
    }
    setIndice(indice + 1)
    setComprobada(false)
    window.scrollTo(0, 0)
  }

  if (!empezado) {
    return (
      <>
        <p className="miga">
          <Link to="/">Inicio</Link> / <Link to="/titulacion/per">PER</Link> /{' '}
          <Link to={`/per/unidad/${unidadId}`}>{nombre}</Link> / Test
        </p>
        <h1>Test de {nombre}</h1>
        <p className="entrada">
          {preguntas.length} preguntas y la explicación de cada respuesta. Sin límite de intentos.
        </p>
        {mejor && (
          <p className="nota">
            Tu mejor resultado hasta ahora: {mejor.aciertos} de {mejor.total}.
          </p>
        )}

        <div className="modos" role="group" aria-label="Forma de corregir el test">
          <button
            className="modo"
            aria-pressed={modo === 'inmediato'}
            onClick={() => setModo('inmediato')}
          >
            <strong>Al momento</strong>
            <span>Ves si aciertas y la explicación después de cada pregunta.</span>
          </button>
          <button
            className="modo"
            aria-pressed={modo === 'examen'}
            onClick={() => setModo('examen')}
          >
            <strong>Al final</strong>
            <span>Contestas todo seguido y corriges al terminar, como en el examen.</span>
          </button>
        </div>

        <div className="acciones">
          <button className="boton" onClick={empezar}>
            Empezar el test
          </button>
          <Link className="boton-secundario" to={`/per/unidad/${unidadId}`}>
            Volver a la unidad
          </Link>
        </div>
      </>
    )
  }

  if (terminado) {
    const porcentaje = Math.round((aciertos / preguntas.length) * 100)
    const mensaje =
      porcentaje === 100
        ? 'Perfecto. Dominas la unidad.'
        : porcentaje >= 70
          ? 'Buen trabajo. Repasa las que has fallado y vuelve a intentarlo.'
          : 'Todavía no. Lee otra vez la unidad y repite el test sin prisa.'

    return (
      <>
        <p className="miga">
          <Link to="/">Inicio</Link> / <Link to={`/per/unidad/${unidadId}`}>{nombre}</Link> / Test
        </p>
        <h1>Resultado del test</h1>
        <p className="resultado-grande">
          {aciertos} de {preguntas.length}
        </p>
        <p className="entrada">
          {mensaje} Has acertado el {porcentaje} %.
        </p>

        <div className="acciones">
          <button className="boton" onClick={empezar}>
            Repetir el test
          </button>
          <Link className="boton-secundario" to={`/per/unidad/${unidadId}`}>
            Volver a la unidad
          </Link>
        </div>

        <h2>Revisión</h2>
        <ul className="revision">
          {preguntas.map((p, i) => {
            const elegida = respuestas[i]
            const bien = elegida === p.correcta
            return (
              <li key={p.id}>
                <p>
                  <strong>
                    {i + 1}. {p.enunciado}
                  </strong>
                </p>
                <p className={bien ? 'bien' : 'mal'}>
                  {bien ? '✅ Correcto' : '❌ Incorrecto'}: tu respuesta fue «
                  {elegida === null ? 'sin responder' : p.opciones[elegida]}».
                </p>
                {!bien && (
                  <p>
                    Respuesta correcta: <strong>{p.opciones[p.correcta]}</strong>.
                  </p>
                )}
                <p className="nota">{p.explicacion}</p>
              </li>
            )
          })}
        </ul>
      </>
    )
  }

  const corregida = modo === 'inmediato' && comprobada
  const esCorrecta = respuesta === pregunta.correcta

  return (
    <>
      <p className="miga">
        <Link to="/">Inicio</Link> / <Link to={`/per/unidad/${unidadId}`}>{nombre}</Link> / Test
      </p>

      <p className="nota">
        Pregunta {indice + 1} de {preguntas.length} ·{' '}
        {modo === 'inmediato' ? 'corrección al momento' : 'corrección al final'}
      </p>
      <div className="barra" aria-hidden="true">
        <span style={{ width: `${((indice + 1) / preguntas.length) * 100}%` }} />
      </div>

      <h1 className="pregunta">{pregunta.enunciado}</h1>

      <div className="opciones">
        {pregunta.opciones.map((opcion, i) => {
          const clases = ['opcion']
          if (respuesta === i) clases.push('elegida')
          if (corregida && i === pregunta.correcta) clases.push('correcta')
          if (corregida && respuesta === i && i !== pregunta.correcta) clases.push('incorrecta')
          return (
            <button
              key={opcion}
              className={clases.join(' ')}
              onClick={() => elegir(i)}
              aria-pressed={respuesta === i}
              disabled={corregida}
            >
              {opcion}
            </button>
          )
        })}
      </div>

      {corregida && (
        <div className="correccion" role="status">
          <p>
            <strong>{esCorrecta ? '✅ Correcto' : '❌ Incorrecto'}</strong>
          </p>
          {!esCorrecta && (
            <p>
              La respuesta correcta es: <strong>{pregunta.opciones[pregunta.correcta]}</strong>.
            </p>
          )}
          <p>{pregunta.explicacion}</p>
          <p className="fuente">Fuente: {pregunta.fuente}</p>
        </div>
      )}

      <div className="acciones">
        {modo === 'inmediato' && !comprobada ? (
          <button className="boton" onClick={() => setComprobada(true)} disabled={respuesta === null}>
            Comprobar respuesta
          </button>
        ) : (
          <button className="boton" onClick={siguiente} disabled={respuesta === null}>
            {indice === preguntas.length - 1 ? 'Ver el resultado' : 'Siguiente pregunta'}
          </button>
        )}
        <Link className="boton-secundario" to={`/per/unidad/${unidadId}`}>
          Dejar el test
        </Link>
      </div>
    </>
  )
}
