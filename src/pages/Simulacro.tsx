import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { examenDe } from '../data/examenes'
import type { ExamenOficial } from '../data/examenes'
import { preguntasPorUnidad } from '../data/preguntas'
import { corregirExamen, generarExamen } from '../services/examen'
import type { PreguntaExamen } from '../services/examen'
import { registrarIntento } from '../services/progreso'
import { esPreguntaValida } from '../services/tests'
import Miga from '../components/Miga'
import NoEncontrada from './NoEncontrada'

const LETRAS = ['A', 'B', 'C', 'D']

type Guardado = {
  preguntas: PreguntaExamen[]
  respuestas: (number | null)[]
  marcadas: boolean[]
  indice: number
  deadlineAt: number
}

function claveGuardado(id: string) {
  return `nautema:simulacro:${id}`
}

function leerGuardado(examen: ExamenOficial): Guardado | null {
  let bruto: string | null = null
  try {
    bruto = localStorage.getItem(claveGuardado(examen.id))
  } catch {
    return null
  }
  if (!bruto) return null
  try {
    const datos = JSON.parse(bruto) as Guardado & { restante?: number }
    if (
      !datos ||
      !Array.isArray(datos.preguntas) ||
      datos.preguntas.length === 0 ||
      !Array.isArray(datos.respuestas) ||
      !Array.isArray(datos.marcadas)
    ) {
      return null
    }
    // Una sesión antigua o manipulada no debe romper el examen: se descarta
    // entera si las preguntas o las longitudes no encajan.
    if (!datos.preguntas.every(esPreguntaValida)) return null
    const preguntas = datos.preguntas
    if (new Set(preguntas.map((pregunta) => `${pregunta.unidadId}:${pregunta.id}`)).size !== preguntas.length) {
      return null
    }
    if (
      datos.respuestas.length !== preguntas.length ||
      datos.marcadas.length !== preguntas.length
    ) {
      return null
    }
    const totalEsperado = examen.bloques.reduce((suma, bloque) => suma + bloque.preguntas, 0)
    if (preguntas.length !== totalEsperado) return null
    const validas = new Set(
      examen.bloques.flatMap((bloque) =>
        (preguntasPorUnidad[bloque.unidadId] ?? []).map(
          (pregunta) => `${bloque.unidadId}:${pregunta.id}`
        )
      )
    )
    const contadas = new Map<string, number>()
    for (const pregunta of preguntas) {
      if (!validas.has(`${pregunta.unidadId}:${pregunta.id}`)) return null
      contadas.set(pregunta.unidadId, (contadas.get(pregunta.unidadId) ?? 0) + 1)
    }
    for (const bloque of examen.bloques) {
      if (contadas.get(bloque.unidadId) !== bloque.preguntas) return null
    }
    const respuestas = datos.respuestas.map((valor, i) =>
      typeof valor === 'number' &&
      Number.isInteger(valor) &&
      valor >= 0 &&
      valor < preguntas[i].opciones.length
        ? valor
        : null
    )
    const marcadas = datos.marcadas.map((valor) => valor === true)
    const indice =
      typeof datos.indice === 'number' &&
      Number.isInteger(datos.indice) &&
      datos.indice >= 0 &&
      datos.indice < preguntas.length
        ? datos.indice
        : 0
    const deadlineAt =
      typeof datos.deadlineAt === 'number'
        ? datos.deadlineAt
        : Date.now() + (typeof datos.restante === 'number' ? datos.restante * 1000 : 0)
    const deadlineMaximo = Date.now() + examen.minutos * 60 * 1000 + 60_000
    if (!Number.isFinite(deadlineAt) || deadlineAt <= 0 || deadlineAt > deadlineMaximo) return null
    return {
      preguntas,
      respuestas,
      marcadas,
      indice,
      deadlineAt,
    }
  } catch {
    return null
  }
}

function guardarEnCurso(id: string, datos: Guardado) {
  try {
    localStorage.setItem(claveGuardado(id), JSON.stringify(datos))
  } catch {
    return
  }
}

function borrarGuardado(id: string) {
  try {
    localStorage.removeItem(claveGuardado(id))
  } catch {
    return
  }
}

function reloj(segundos: number) {
  const m = Math.floor(segundos / 60)
  const s = segundos % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

function duracion(segundos: number) {
  const minutos = Math.floor(segundos / 60)
  const resto = segundos % 60
  return resto === 0 ? `${minutos} min` : `${minutos} min ${resto} s`
}

export default function Simulacro() {
  const { id } = useParams()
  const examen = id ? examenDe(id) : undefined
  if (!examen) return <NoEncontrada />
  return <SimulacroExamen key={examen.id} examen={examen} />
}

function SimulacroExamen({ examen }: { examen: ExamenOficial }) {
  const [estado, setEstado] = useState<'inicio' | 'examen' | 'resultado'>('inicio')
  const [preguntas, setPreguntas] = useState<PreguntaExamen[]>([])
  const [respuestas, setRespuestas] = useState<(number | null)[]>([])
  const [marcadas, setMarcadas] = useState<boolean[]>([])
  const [indice, setIndice] = useState(0)
  const [deadlineAt, setDeadlineAt] = useState(0)
  const [restante, setRestante] = useState(examen.minutos * 60)
  const [confirmar, setConfirmar] = useState(false)
  const [resultado, setResultado] = useState<ReturnType<typeof corregirExamen> | null>(null)
  const [guardado, setGuardado] = useState<Guardado | null>(() => leerGuardado(examen))
  const terminado = useRef(false)
  const disparadorDialogo = useRef<HTMLElement | null>(null)
  const destino = examen.titulacionId === 'per-reducido' ? 'per' : examen.titulacionId

  const total = examen.bloques.reduce((suma, bloque) => suma + bloque.preguntas, 0)
  const miga = (
    <Miga
      pasos={[
        { texto: 'Inicio', to: '/' },
        { texto: destino.toUpperCase(), to: `/titulacion/${destino}` },
        { texto: 'Simulacro' },
      ]}
    />
  )

  function abrirConfirmacion() {
    disparadorDialogo.current = document.activeElement as HTMLElement | null
    setConfirmar(true)
  }

  function cerrarConfirmacion() {
    setConfirmar(false)
    requestAnimationFrame(() => disparadorDialogo.current?.focus())
  }

  function empezar() {
    const lista = generarExamen(examen)
    setPreguntas(lista)
    setRespuestas(lista.map(() => null))
    setMarcadas(lista.map(() => false))
    setIndice(0)
    const limite = Date.now() + examen.minutos * 60 * 1000
    setDeadlineAt(limite)
    setRestante(examen.minutos * 60)
    setResultado(null)
    setConfirmar(false)
    setGuardado(null)
    borrarGuardado(examen.id)
    terminado.current = false
    setEstado('examen')
    window.scrollTo(0, 0)
  }

  function continuar() {
    if (!guardado) return
    setPreguntas(guardado.preguntas)
    setRespuestas(guardado.respuestas)
    setMarcadas(guardado.marcadas)
    setIndice(Math.min(guardado.indice, guardado.preguntas.length - 1))
    setDeadlineAt(guardado.deadlineAt)
    setRestante(Math.max(0, Math.ceil((guardado.deadlineAt - Date.now()) / 1000)))
    setResultado(null)
    setConfirmar(false)
    setGuardado(null)
    terminado.current = false
    setEstado('examen')
    window.scrollTo(0, 0)
  }

  function terminar() {
    if (estado !== 'examen' || preguntas.length === 0 || terminado.current) return
    // El botón y el vencimiento del reloj pueden coincidir: solo se registra una vez.
    terminado.current = true
    const corregido = corregirExamen(examen, preguntas, respuestas)
    setResultado(corregido)
    registrarIntento({
      titulacion: destino,
      ambito: 'simulacro',
      nombre: examen.nombre,
      aciertos: corregido.aciertos,
      total: corregido.total,
      segundos: examen.minutos * 60 - restante,
      aprobado: corregido.aprobado,
      preguntas: preguntas.map((p) => p.id),
      respuestas: [...respuestas],
      condiciones: {
        minutos: examen.minutos,
        aciertosMinimos: examen.aciertosMinimos,
        bloques: examen.bloques.map((bloque) => ({
          unidadId: bloque.unidadId,
          maxErrores: bloque.maxErrores,
        })),
      },
    })
    borrarGuardado(examen.id)
    setEstado('resultado')
    setConfirmar(false)
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    if (!confirmar) return
    const dialogo = document.querySelector<HTMLElement>('.dialogo')
    if (!dialogo) return
    const enfocables = Array.from(
      dialogo.querySelectorAll<HTMLElement>('button:not(:disabled), [href], input, select, textarea')
    )
    const primero = enfocables[0]
    const ultimo = enfocables[enfocables.length - 1]
    const manejar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        cerrarConfirmacion()
        return
      }
      if (evento.key !== 'Tab' || !primero || !ultimo) return
      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault()
        ultimo.focus()
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault()
        primero.focus()
      }
    }
    document.addEventListener('keydown', manejar)
    return () => document.removeEventListener('keydown', manejar)
  }, [confirmar])

  useEffect(() => {
    if (estado !== 'examen' || deadlineAt === 0) return
    const actualizar = () => {
      const segundosRestantes = Math.max(0, Math.ceil((deadlineAt - Date.now()) / 1000))
      setRestante(segundosRestantes)
    }
    actualizar()
    const intervalo = setInterval(actualizar, 1000)
    return () => clearInterval(intervalo)
  }, [estado, deadlineAt])

  useEffect(() => {
    if (estado === 'examen' && restante === 0 && preguntas.length > 0) terminar()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restante, estado])

  useEffect(() => {
    if (
      estado !== 'examen' ||
      terminado.current ||
      preguntas.length === 0 ||
      deadlineAt === 0
    ) {
      return
    }
    guardarEnCurso(examen.id, { preguntas, respuestas, marcadas, indice, deadlineAt })
    // Se guarda una fecha límite absoluta: el tiempo no se puede "pausar" cerrando la pestaña.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estado, preguntas, respuestas, marcadas, indice, deadlineAt, examen.id])

  if (estado === 'inicio') {
    return (
      <>
        {miga}
        <p className="contexto">
          Simulacro con <strong>formato oficial</strong>, generado con nuestro banco de preguntas
        </p>
        <h1>📝 {examen.nombre}</h1>
        <p className="entrada">
          {total} preguntas, {examen.minutos} minutos, mínimo de {examen.aciertosMinimos} aciertos y
          límite de fallos en los bloques que lo tienen. No es un examen histórico de una
          convocatoria: las preguntas se eligen al azar de nuestro banco, con la distribución y los
          criterios oficiales.
        </p>

        {guardado && (
          <div className="aviso">
            <strong>Tienes un simulacro sin terminar</strong>
            <p>
              Lo dejaste en la pregunta {guardado.indice + 1} de {guardado.preguntas.length}, con{' '}
              {reloj(Math.max(0, Math.ceil((guardado.deadlineAt - Date.now()) / 1000)))} de tiempo
              restante. El reloj sigue corriendo aunque cierres la pestaña.
            </p>
            <div className="acciones">
              <button className="boton" onClick={continuar}>
                Continuar donde lo dejé
              </button>
              <button className="boton-secundario" onClick={empezar}>
                Empezar uno nuevo
              </button>
            </div>
          </div>
        )}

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
        <div className="tabla-scroll" tabIndex={0}>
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
            detiene. Si cierras la pestaña, podrás continuar donde lo dejaste.
          </p>
        </div>

        <div className="acciones">
          <button className="boton" onClick={empezar}>
            Empezar el simulacro
          </button>
          {examen.id === 'per-reducido' ? (
            <Link className="boton-secundario" to="/titulacion/per">
              Volver al PER
            </Link>
          ) : (
            <Link className="boton-secundario" to={`/titulacion/${examen.titulacionId}`}>
              Volver al temario
            </Link>
          )}
        </div>
      </>
    )
  }

  if (estado === 'resultado' && resultado) {
    const empleado = examen.minutos * 60 - restante
    const porcentaje = Math.round((resultado.aciertos / resultado.total) * 100)
    const sinContestar = respuestas.filter((valor) => valor === null).length
    const marcadasTotal = marcadas.filter(Boolean).length
    return (
      <>
        {miga}
        <h1>Resultado del simulacro</h1>
        <p className={`resultado-estado ${resultado.aprobado ? 'aprobado' : 'a-repasar'}`}>
          {resultado.aprobado ? '✅ Aprobado según criterios oficiales' : '📚 No aprobado'}
        </p>
        <p className="resultado-grande">
          {resultado.aciertos} de {resultado.total}
        </p>
        <p className="entrada">
          {resultado.aprobado
            ? `Has superado todas las condiciones del examen. ${porcentaje} % de aciertos en ${duracion(empleado)}.`
            : `Necesitas ${examen.aciertosMinimos} aciertos y no superar los fallos permitidos en cada bloque. Tiempo empleado: ${duracion(empleado)}.`}
        </p>
        <p className="nota">
          {porcentaje} % de aciertos · Tiempo empleado: {duracion(empleado)} · Media:{' '}
          {resultado.total > 0 ? duracion(Math.round(empleado / resultado.total)) : '—'} por
          pregunta · {sinContestar} sin contestar · {marcadasTotal} marcadas para revisar.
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
        <div className="tabla-scroll" tabIndex={0}>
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
          <Link className="boton-secundario" to={`/titulacion/${destino}`}>
            Volver al temario
          </Link>
          <Link className="boton-secundario" to="/progreso">
            Ver mi progreso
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
                <p className="fuente">Fuente: {pregunta.fuente}</p>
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
        <span
          className={restante <= 300 ? 'reloj reloj-apurado' : 'reloj'}
          role="timer"
          aria-label={`Tiempo restante: ${reloj(restante)}`}
        >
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
            key={i}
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
          <button className="boton" onClick={abrirConfirmacion}>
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
        <button className="boton-secundario" onClick={abrirConfirmacion}>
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
              <button
                className="boton-secundario"
                autoFocus
                onClick={cerrarConfirmacion}
              >
                Seguir haciendo el examen
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
