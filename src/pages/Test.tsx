import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { preguntasPorUnidad } from '../data/preguntas'
import type { Pregunta } from '../data/preguntas/tipos'
import { unidadesPer } from '../data/per'
import { guardarResultado, leerResultado } from '../services/progreso'
import { prepararPreguntas } from '../services/tests'
import Miga from '../components/Miga'
import NoEncontrada from './NoEncontrada'

type Modo = 'inmediato' | 'final'

const LETRAS = ['A', 'B', 'C', 'D']
const APROBADO = 70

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
  const [cuantas, setCuantas] = useState(() => (preguntas.length >= 10 ? 10 : preguntas.length))
  const [mezclar, setMezclar] = useState(true)
  const [cuenta, setCuenta] = useState(true)
  const [indice, setIndice] = useState(0)
  const [respuestas, setRespuestas] = useState<(number | null)[]>(() => preguntas.map(() => null))
  const [comprobada, setComprobada] = useState(false)
  const [terminado, setTerminado] = useState(false)
  const [confirmarFin, setConfirmarFin] = useState(false)
  const mejor = leerResultado(unidadId)
  const unidad = unidadesPer.find((u) => u.id === unidadId)
  const nombre = unidad?.nombre ?? 'la unidad'
  const emoji = unidad?.emoji ?? '⚓'

  const opcionesCantidad = Array.from(new Set([10, 15, 20, 30, preguntas.length]))
    .filter((n) => n <= preguntas.length)
    .sort((a, b) => a - b)

  const pregunta = activas[indice]
  const respuesta = respuestas[indice]
  const aciertos = respuestas.reduce<number>(
    (total, valor, i) => (valor === activas[i].correcta ? total + 1 : total),
    0
  )
  const falladas = activas.filter((p, i) => respuestas[i] !== p.correcta)

  function empezar(lista: Pregunta[], cuentaResultado = true) {
    setActivas(lista)
    setRespuestas(lista.map(() => null))
    setIndice(0)
    setComprobada(false)
    setTerminado(false)
    setEmpezado(true)
    setCuenta(cuentaResultado)
    window.scrollTo(0, 0)
  }

  function empezarNuevo() {
    empezar(prepararPreguntas(preguntas, cuantas, mezclar))
  }

  function elegir(opcion: number) {
    if (comprobada) return
    const copia = [...respuestas]
    copia[indice] = opcion
    setRespuestas(copia)
  }

  function finalizar() {
    const total = respuestas.reduce<number>(
      (suma, valor, i) => (valor === activas[i].correcta ? suma + 1 : suma),
      0
    )
    if (cuenta) {
      guardarResultado(unidadId, {
        aciertos: total,
        total: activas.length,
        fecha: new Date().toISOString(),
      })
    }
    setConfirmarFin(false)
    setTerminado(true)
    window.scrollTo(0, 0)
  }

  function siguiente() {
    if (indice === activas.length - 1) {
      if (respuestas.some((valor) => valor === null)) {
        setConfirmarFin(true)
        return
      }
      finalizar()
      return
    }
    setIndice(indice + 1)
    setComprobada(false)
    window.scrollTo(0, 0)
  }

  const miga = (
    <Miga
      pasos={[
        { texto: 'Inicio', to: '/' },
        { texto: 'PER', to: '/titulacion/per' },
        { texto: nombre, to: `/per/unidad/${unidadId}` },
        { texto: 'Test' },
      ]}
    />
  )

  if (!empezado) {
    return (
      <>
        {miga}
        <h1>
          {emoji} Test de {nombre}
        </h1>
        <p className="entrada">
          Tienes {preguntas.length} preguntas de esta unidad. Elige cuántas quieres hacer y si
          quieres que salgan en otro orden. Sin tiempo límite y sin límite de intentos.
        </p>
        {mejor && (
          <p className="nota">
            Tu mejor resultado hasta ahora: <strong>{mejor.aciertos} de {mejor.total}</strong> (
            {Math.round((mejor.aciertos / mejor.total) * 100)} %).
          </p>
        )}

        <div className="config">
          <div className="config-grupo">
            <span className="config-etiqueta">¿Cuántas preguntas?</span>
            <div className="chips" role="group" aria-label="Número de preguntas">
              {opcionesCantidad.map((n) => (
                <button
                  key={n}
                  className="chip"
                  aria-pressed={cuantas === n}
                  onClick={() => setCuantas(n)}
                >
                  {n === preguntas.length ? `Todas (${n})` : n}
                </button>
              ))}
            </div>
          </div>

          <div className="config-grupo">
            <span className="config-etiqueta">¿Barajar preguntas y respuestas?</span>
            <div className="chips">
              <button
                className="chip"
                aria-pressed={mezclar}
                onClick={() => setMezclar(!mezclar)}
              >
                {mezclar ? '🔀 Sí, cada vez distinto' : 'En el orden de la teoría'}
              </button>
            </div>
            <p className="nota">
              Barajar cambia también la posición de las respuestas, para que no memorices la letra.
            </p>
          </div>
        </div>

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
          <button className="boton" onClick={empezarNuevo}>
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
    const aprobado = porcentaje >= APROBADO
    const necesarios = Math.ceil((activas.length * APROBADO) / 100)
    const faltan = necesarios - aciertos

    return (
      <>
        {miga}
        <h1>Resultado del test</h1>
        <p className={`resultado-estado ${aprobado ? 'aprobado' : 'a-repasar'}`}>
          {aprobado ? '✅ Aprobado' : '📚 A repasar'}
        </p>
        <p className="resultado-grande">
          {aciertos} de {activas.length}
        </p>
        <p className="entrada">
          Has acertado el {porcentaje} %.{' '}
          {porcentaje === 100
            ? 'Perfecto, dominas la unidad.'
            : aprobado
              ? 'Vas bien: repite las falladas y lo dejas fino.'
              : `Te faltan ${faltan} ${faltan === 1 ? 'acierto' : 'aciertos'} para llegar al ${APROBADO} %. Vuelve a la teoría sin prisa y repite las falladas.`}
        </p>
        {!cuenta && (
          <p className="nota">
            Este repaso no cambia tu mejor marca: solo cuentan los tests completos.
          </p>
        )}

        <div className="acciones">
          <button className="boton" onClick={empezarNuevo}>
            Repetir otro test
          </button>
          {falladas.length > 0 && (
            <button
              className="boton-secundario"
              onClick={() => empezar(prepararPreguntas(falladas, falladas.length, mezclar), false)}
            >
              Repetir las {falladas.length} falladas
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
              <li key={`${p.id}-${i}`} className="revision-item">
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
      {miga}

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

      {confirmarFin && (
        <div className="dialogo-fondo" role="presentation">
          <div
            className="dialogo"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-confirmar"
          >
            <h2 id="titulo-confirmar">¿Terminar el test?</h2>
            <p>
              Tienes {respuestas.filter((valor) => valor === null).length} preguntas sin contestar
              y se contarán como fallo.
            </p>
            <div className="acciones">
              <button className="boton" onClick={finalizar}>
                Sí, ver el resultado
              </button>
              <button className="boton-secundario" onClick={() => setConfirmarFin(false)}>
                Seguir contestando
              </button>
            </div>
          </div>
        </div>
      )}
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
