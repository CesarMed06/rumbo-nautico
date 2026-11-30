import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { preguntasPorUnidad } from '../data/preguntas'
import type { Pregunta } from '../data/preguntas/tipos'
import { unidadesPer } from '../data/per'
import { guardarResultado, leerResultado } from '../services/progreso'
import NoEncontrada from './NoEncontrada'

type Modo = 'inmediato' | 'final'

const LETRAS = ['A', 'B', 'C', 'D']

export default function Test() {
  const { id } = useParams()
  const preguntas = id ? preguntasPorUnidad[id] : undefined

  if (!id || !preguntas) return <NoEncontrada />

  return <TestUnidad unidadId={id} preguntas={preguntas} />
}

function TestUnidad({ unidadId, preguntas }: { unidadId: string; preguntas: Pregunta[] }) {
  const [activas, setActivas] = useState(preguntas)
  const [empezado, setEmpezado] = useState(false)
  const [modo, setModo] = useState<Modo>('inmediato')
  const [indice, setIndice] = useState(0)
  const [respuestas, setRespuestas] = useState<(number | null)[]>(() => preguntas.map(() => null))
  const [comprobada, setComprobada] = useState(false)
  const [terminado, setTerminado] = useState(false)
  const mejor = leerResultado(unidadId)
  const unidad = unidadesPer.find((u) => u.id === unidadId)
  const nombre = unidad?.nombre ?? 'la unidad'

  const pregunta = activas[indice]
  const respuesta = respuestas[indice]
  const aciertos = respuestas.reduce<number>(
    (total, valor, i) => (valor === activas[i].correcta ? total + 1 : total),
    0
  )
  const falladas = activas.filter((p, i) => respuestas[i] !== p.correcta)

  function empezar(lista: Pregunta[] = preguntas) {
    setActivas(lista)
    setRespuestas(lista.map(() => null))
    setIndice(0)
    setComprobada(false)
    setTerminado(false)
    setEmpezado(true)
    window.scrollTo(0, 0)
  }

  function elegir(opcion: number) {
    if (comprobada) return
    const copia = [...respuestas]
    copia[indice] = opcion
    setRespuestas(copia)
  }

  function siguiente() {
    if (indice === activas.length - 1) {
      const total = respuestas.reduce<number>(
        (suma, valor, i) => (valor === activas[i].correcta ? suma + 1 : suma),
        0
      )
      if (activas.length === preguntas.length) {
        guardarResultado(unidadId, {
          aciertos: total,
          total: activas.length,
          fecha: new Date().toISOString(),
        })
      }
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
          {preguntas.length} preguntas. Al terminar verás por qué acierta o falla cada una de las
          cuatro opciones. Sin tiempo límite y sin límite de intentos.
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
            <strong>Corregir cada pregunta</strong>
            <span>
              Ves al instante si has acertado y por qué falla cada opción. Es la forma más rápida
              de aprender.
            </span>
          </button>
          <button
            className="modo"
            aria-pressed={modo === 'final'}
            onClick={() => setModo('final')}
          >
            <strong>Corregir al final</strong>
            <span>
              Contestas todas seguidas y ves todas las explicaciones al terminar. Se parece más al
              examen.
            </span>
          </button>
        </div>

        <div className="acciones">
          <button className="boton" onClick={() => empezar()}>
            Empezar el test
          </button>
          <Link className="boton-secundario" to={`/per/unidad/${unidadId}`}>
            Volver a la teoría
          </Link>
        </div>
      </>
    )
  }

  if (terminado) {
    const porcentaje = Math.round((aciertos / activas.length) * 100)
    const mensaje =
      porcentaje === 100
        ? 'Perfecto. Dominas la unidad.'
        : porcentaje >= 70
          ? 'Buen trabajo. Revisa las falladas y repítelas hasta que salgan solas.'
          : 'Todavía no. Vuelve a la teoría sin prisa y repite el test cuando quieras.'

    return (
      <>
        <p className="miga">
          <Link to="/">Inicio</Link> / <Link to="/titulacion/per">PER</Link> /{' '}
          <Link to={`/per/unidad/${unidadId}`}>{nombre}</Link> / Test
        </p>
        <h1>Resultado del test</h1>
        <p className="resultado-grande">
          {aciertos} de {activas.length}
        </p>
        <p className="entrada">
          {mensaje} Has acertado el {porcentaje} %.
        </p>
        {activas.length < preguntas.length && (
          <p className="nota">
            Este resultado es solo del repaso de falladas y no cambia tu mejor marca de la unidad.
          </p>
        )}

        <div className="acciones">
          <button className="boton" onClick={() => empezar(preguntas)}>
            Repetir el test
          </button>
          {falladas.length > 0 && falladas.length < activas.length && (
            <button className="boton-secundario" onClick={() => empezar(falladas)}>
              Repetir solo las {falladas.length} falladas
            </button>
          )}
          <Link className="boton-secundario" to={`/per/unidad/${unidadId}`}>
            Volver a la teoría
          </Link>
        </div>

        <h2>Revisión pregunta a pregunta</h2>
        <p className="nota">
          Cada respuesta lleva su explicación y el motivo por el que las otras tres no valen.
        </p>
        <ul className="revision">
          {activas.map((p, i) => {
            const elegida = respuestas[i]
            const bien = elegida === p.correcta
            return (
              <li key={p.id} className="revision-item">
                <p className="revision-enunciado">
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
                <Explicaciones pregunta={p} elegida={elegida} />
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
        <Link to="/">Inicio</Link> / <Link to="/titulacion/per">PER</Link> /{' '}
        <Link to={`/per/unidad/${unidadId}`}>{nombre}</Link> / Test
      </p>

      <p className="nota">
        Pregunta {indice + 1} de {activas.length} ·{' '}
        {modo === 'inmediato' ? 'corrección al momento' : 'corrección al final'}
      </p>
      <div className="barra" aria-hidden="true">
        <span style={{ width: `${((indice + 1) / activas.length) * 100}%` }} />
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
              <span className="letra" aria-hidden="true">
                {LETRAS[i] ?? i + 1}
              </span>
              <span>{opcion}</span>
            </button>
          )
        })}
      </div>

      {corregida && (
        <div className="correccion" role="status">
          <h2>{esCorrecta ? '✅ Correcto' : '❌ Incorrecto'}</h2>
          {!esCorrecta && (
            <p>
              La respuesta correcta es <strong>{pregunta.opciones[pregunta.correcta]}</strong>.
            </p>
          )}
          <p>{pregunta.explicacion}</p>
          <h3>Por qué cada respuesta</h3>
          <Explicaciones pregunta={pregunta} elegida={respuesta} />
        </div>
      )}

      <div className="acciones">
        {modo === 'inmediato' && !comprobada ? (
          <button className="boton" onClick={() => setComprobada(true)} disabled={respuesta === null}>
            Comprobar respuesta
          </button>
        ) : (
          <button className="boton" onClick={siguiente} disabled={respuesta === null}>
            {indice === activas.length - 1 ? 'Ver el resultado' : 'Siguiente pregunta'}
          </button>
        )}
        <Link className="boton-secundario" to={`/per/unidad/${unidadId}`}>
          Dejar el test
        </Link>
      </div>
    </>
  )
}

function Explicaciones({ pregunta, elegida }: { pregunta: Pregunta; elegida: number | null }) {
  return (
    <>
      <ul className="explicaciones">
        {pregunta.opciones.map((opcion, i) => {
          const esCorrecta = i === pregunta.correcta
          const esTuya = i === elegida
          return (
            <li
              key={`${pregunta.id}-${i}`}
              className={`explicacion-op ${esCorrecta ? 'correcta' : 'incorrecta'}`}
            >
              <span className="letra" aria-hidden="true">
                {LETRAS[i] ?? i + 1}
              </span>
              <div>
                <p className="explicacion-titulo">
                  <strong>{opcion}</strong>
                  <span className="marca">
                    {esCorrecta ? '✅ Correcta' : '❌ Incorrecta'}
                    {esTuya ? ' · tu respuesta' : ''}
                  </span>
                </p>
                <p>{pregunta.explicaciones[i]}</p>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="fuente">Fuente: {pregunta.fuente}</p>
    </>
  )
}
