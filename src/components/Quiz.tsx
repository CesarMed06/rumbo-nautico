import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Pregunta } from '../data/preguntas/tipos'
import { alternarFavorito, esFavorito } from '../services/favoritos'
import { guardarResultado, leerResultado, registrarIntento } from '../services/progreso'
import { anotarResultado } from '../services/repaso'
import { esPreguntaValida, leerRecientes, prepararPreguntas, recordarVistas } from '../services/tests'
import Miga from './Miga'

type Modo = 'inmediato' | 'final'
type Paso = { texto: string; to?: string }
type Ambito = 'test' | 'practica' | 'repaso'

type Sesion = {
  activas: Pregunta[]
  respuestas: (number | null)[]
  comprobadas: boolean[]
  marcadas: boolean[]
  indice: number
  modo: Modo
  cuenta: boolean
  inicioMs: number
}

const LETRAS = ['A', 'B', 'C', 'D']
const OBJETIVO = 70

type Props = {
  preguntas: Pregunta[]
  nombre: string
  emoji: string
  migas: Paso[]
  volverTo: string
  volverTexto: string
  descripcion: string
  etiquetaCantidad?: string
  guardarComo?: string
  conCantidad?: boolean
  cantidades?: number[]
  titulacion?: string
  ambito?: Ambito
  unidadId?: string
  evitarRecientes?: boolean
  onSalir?: () => void
}

function duracion(segundos: number) {
  if (segundos < 60) return `${segundos} s`
  const minutos = Math.floor(segundos / 60)
  const resto = segundos % 60
  return resto === 0 ? `${minutos} min` : `${minutos} min ${resto} s`
}

function leerSesion(clave: string, banco: Pregunta[]): Sesion | null {
  try {
    const bruto = localStorage.getItem(clave)
    if (!bruto) return null
    const datos = JSON.parse(bruto) as Sesion
    if (
      !datos ||
      !Array.isArray(datos.activas) ||
      datos.activas.length === 0 ||
      !Array.isArray(datos.respuestas) ||
      !Array.isArray(datos.comprobadas) ||
      !Array.isArray(datos.marcadas)
    ) {
      return null
    }
    const total = datos.activas.length
    if (new Set(datos.activas.map((pregunta) => pregunta.id)).size !== total) return null
    const ids = new Set(banco.map((pregunta) => pregunta.id))
    if (!datos.activas.every((pregunta) => esPreguntaValida(pregunta) && ids.has(pregunta.id))) {
      return null
    }
    if (
      datos.respuestas.length !== total ||
      datos.comprobadas.length !== total ||
      datos.marcadas.length !== total
    ) {
      return null
    }
    if (
      !datos.respuestas.every(
        (valor) =>
          valor === null ||
          (typeof valor === 'number' && Number.isInteger(valor) && valor >= 0 && valor < 4)
      ) ||
      !datos.comprobadas.every((valor) => typeof valor === 'boolean') ||
      !datos.marcadas.every((valor) => typeof valor === 'boolean')
    ) {
      return null
    }
    if (
      !Number.isInteger(datos.indice) ||
      datos.indice < 0 ||
      datos.indice >= total ||
      (datos.modo !== 'inmediato' && datos.modo !== 'final') ||
      typeof datos.cuenta !== 'boolean' ||
      typeof datos.inicioMs !== 'number' ||
      !Number.isFinite(datos.inicioMs) ||
      datos.inicioMs <= 0
    ) {
      return null
    }
    return datos
  } catch {
    return null
  }
}

function guardarSesion(clave: string, sesion: Sesion) {
  try {
    localStorage.setItem(clave, JSON.stringify(sesion))
  } catch {
    return
  }
}

function borrarSesion(clave: string) {
  try {
    localStorage.removeItem(clave)
  } catch {
    return
  }
}

export default function Quiz({
  preguntas,
  nombre,
  emoji,
  migas,
  volverTo,
  volverTexto,
  descripcion,
  etiquetaCantidad = 'Tienes',
  guardarComo,
  conCantidad = true,
  cantidades,
  titulacion,
  ambito = 'test',
  unidadId,
  evitarRecientes = true,
  onSalir,
}: Props) {
  const [activas, setActivas] = useState(preguntas)
  const [empezado, setEmpezado] = useState(false)
  const [modo, setModo] = useState<Modo>('inmediato')
  const [cuantas, setCuantas] = useState(() =>
    conCantidad ? Math.min(10, preguntas.length) : preguntas.length
  )
  const [mezclar, setMezclar] = useState(true)
  const [evitar, setEvitar] = useState(evitarRecientes)
  const [cuenta, setCuenta] = useState(true)
  const [indice, setIndice] = useState(0)
  const [respuestas, setRespuestas] = useState<(number | null)[]>([])
  const [comprobadas, setComprobadas] = useState<boolean[]>([])
  const [marcadas, setMarcadas] = useState<boolean[]>([])
  const [terminado, setTerminado] = useState(false)
  const [confirmarFin, setConfirmarFin] = useState(false)
  const [favorita, setFavorita] = useState(false)
  const [inicioMs, setInicioMs] = useState(0)
  const [segundos, setSegundos] = useState(0)
  const [sesionGuardada, setSesionGuardada] = useState<Sesion | null>(() =>
    guardarComo ? leerSesion(`nautema:sesion:${guardarComo}`, preguntas) : null
  )
  const registrado = useRef(false)
  const disparadorDialogo = useRef<HTMLElement | null>(null)
  const mejor = guardarComo ? leerResultado(guardarComo) : null
  const claveSesion = guardarComo ? `nautema:sesion:${guardarComo}` : null

  const opcionesCantidad = Array.from(
    new Set(cantidades ?? [10, 15, 20, 30, preguntas.length])
  )
    .filter((n) => n > 0 && n <= preguntas.length)
    .sort((a, b) => a - b)

  const pregunta = activas[indice]
  const respuesta = respuestas[indice]
  const comprobada = comprobadas[indice] ?? false
  const aciertos = respuestas.reduce<number>(
    (total, valor, i) => (valor === activas[i]?.correcta ? total + 1 : total),
    0
  )
  const falladas = activas.filter((p, i) => respuestas[i] !== p.correcta)

  useEffect(() => {
    setFavorita(pregunta ? esFavorito(pregunta.id) : false)
  }, [indice, pregunta?.id])

  useEffect(() => {
    if (!confirmarFin) return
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
  }, [confirmarFin])

  useEffect(() => {
    if (!claveSesion || !empezado || terminado || activas.length === 0) return
    guardarSesion(claveSesion, {
      activas,
      respuestas,
      comprobadas,
      marcadas,
      indice,
      modo,
      cuenta,
      inicioMs,
    })
  }, [
    claveSesion,
    empezado,
    terminado,
    activas,
    respuestas,
    comprobadas,
    marcadas,
    indice,
    modo,
    cuenta,
    inicioMs,
  ])

  function empezar(lista: Pregunta[]) {
    if (claveSesion) borrarSesion(claveSesion)
    setSesionGuardada(null)
    setActivas(lista)
    setRespuestas(lista.map(() => null))
    setComprobadas(lista.map(() => false))
    setMarcadas(lista.map(() => false))
    setIndice(0)
    setTerminado(false)
    setEmpezado(true)
    setInicioMs(Date.now())
    setSegundos(0)
    registrado.current = false
    recordarVistas(lista.map((p) => p.id))
    window.scrollTo(0, 0)
  }

  function empezarNuevo() {
    setCuenta(true)
    const vistas = evitar ? new Set(leerRecientes()) : null
    const sinVer = vistas ? preguntas.filter((p) => !vistas.has(p.id)) : preguntas
    const banco = sinVer.length >= cuantas ? sinVer : preguntas
    empezar(prepararPreguntas(banco, Math.min(cuantas, banco.length), mezclar))
  }

  function continuarSesion() {
    if (!sesionGuardada) return
    setActivas(sesionGuardada.activas)
    setRespuestas(sesionGuardada.respuestas)
    setComprobadas(sesionGuardada.comprobadas)
    setMarcadas(sesionGuardada.marcadas)
    setIndice(Math.min(sesionGuardada.indice, sesionGuardada.activas.length - 1))
    setModo(sesionGuardada.modo)
    setCuenta(sesionGuardada.cuenta)
    setInicioMs(sesionGuardada.inicioMs)
    setTerminado(false)
    setEmpezado(true)
    setSesionGuardada(null)
    registrado.current = false
    window.scrollTo(0, 0)
  }

  function descartarSesion() {
    if (claveSesion) borrarSesion(claveSesion)
    setSesionGuardada(null)
  }

  function abrirConfirmacion() {
    disparadorDialogo.current = document.activeElement as HTMLElement | null
    setConfirmarFin(true)
  }

  function cerrarConfirmacion() {
    setConfirmarFin(false)
    requestAnimationFrame(() => disparadorDialogo.current?.focus())
  }

  function elegir(opcion: number) {
    if (comprobada) return
    const copia = [...respuestas]
    copia[indice] = opcion
    setRespuestas(copia)
  }

  function finalizar() {
    const total = respuestas.reduce<number>(
      (suma, valor, i) => (valor === activas[i]?.correcta ? suma + 1 : suma),
      0
    )
    const empleado = inicioMs ? Math.max(0, Math.round((Date.now() - inicioMs) / 1000)) : 0
    setSegundos(empleado)
    if (registrado.current) {
      setConfirmarFin(false)
      setTerminado(true)
      return
    }
    registrado.current = true
    if (cuenta && guardarComo) {
      guardarResultado(guardarComo, {
        aciertos: total,
        total: activas.length,
        fecha: new Date().toISOString(),
      })
    }
    registrarIntento({
      titulacion: titulacion ?? 'per',
      ambito: cuenta ? ambito : 'repaso',
      nombre,
      unidadId,
      aciertos: total,
      total: activas.length,
      segundos: empleado,
      preguntas: activas.map((p) => p.id),
      respuestas: [...respuestas],
    })
    anotarResultado(
      falladas.map((p) => p.id),
      activas.filter((p, i) => respuestas[i] === p.correcta).map((p) => p.id)
    )
    if (claveSesion) borrarSesion(claveSesion)
    setConfirmarFin(false)
    setTerminado(true)
    window.scrollTo(0, 0)
  }

  function siguiente() {
    if (indice === activas.length - 1) {
      if (respuestas.some((valor) => valor === null)) {
        abrirConfirmacion()
        return
      }
      finalizar()
      return
    }
    setIndice(indice + 1)
    window.scrollTo(0, 0)
  }

  function comprobar() {
    if (respuesta === null) return
    const copia = [...comprobadas]
    copia[indice] = true
    setComprobadas(copia)
  }

  function marcar() {
    const copia = [...marcadas]
    copia[indice] = !copia[indice]
    setMarcadas(copia)
  }

  function alternarGuardada() {
    if (!pregunta) return
    setFavorita(alternarFavorito(pregunta.id))
  }

  function irA(posicion: number) {
    setIndice(posicion)
    window.scrollTo(0, 0)
  }

  const miga = <Miga pasos={migas} />

  if (preguntas.length === 0) {
    return (
      <>
        {miga}
        <h1>
          {emoji} Test de {nombre}
        </h1>
        <div className="aviso">
          <strong>Este test todavía no tiene preguntas.</strong>
          <p>Vuelve a la teoría o elige otra unidad mientras completamos el banco.</p>
          <Link className="boton-secundario" to={volverTo}>
            {volverTexto}
          </Link>
        </div>
      </>
    )
  }

  if (!empezado) {
    return (
      <>
        {miga}
        <h1>
          {emoji} Test de {nombre}
        </h1>
        <p className="entrada">{descripcion}</p>
        {mejor && (
          <p className="nota">
            Tu mejor porcentaje hasta ahora: <strong>{mejor.aciertos} de {mejor.total}</strong> (
            {Math.round((mejor.aciertos / mejor.total) * 100)} %), sobre {mejor.total} preguntas.
          </p>
        )}

        {sesionGuardada && (
          <div className="aviso">
            <strong>Tienes un test sin terminar</strong>
            <p>
              Lo dejaste en la pregunta{' '}
              {Math.min(sesionGuardada.indice + 1, sesionGuardada.activas.length)} de{' '}
              {sesionGuardada.activas.length}. Puedes continuar con tus respuestas o empezar de
              cero.
            </p>
            <div className="acciones">
              <button className="boton" onClick={continuarSesion}>
                Continuar donde lo dejé
              </button>
              <button className="boton-secundario" onClick={descartarSesion}>
                Descartar el intento
              </button>
            </div>
          </div>
        )}

        <div className="config">
          {conCantidad && (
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
              <p className="nota">
                {etiquetaCantidad} {preguntas.length} preguntas en este banco. Sin tiempo límite.
              </p>
            </div>
          )}

          <div className="config-grupo">
            <span className="config-etiqueta">¿Cómo quieres las preguntas?</span>
            <div className="chips">
              <button
                className="chip"
                aria-pressed={mezclar}
                onClick={() => setMezclar(!mezclar)}
              >
                {mezclar ? '🔀 Mezcladas y en otro orden' : 'En el orden de la teoría'}
              </button>
              <button className="chip" aria-pressed={evitar} onClick={() => setEvitar(!evitar)}>
                {evitar ? '🙈 Evitar las que ya he visto' : 'Incluir todas, también las vistas'}
              </button>
            </div>
            <p className="nota">
              Barajar cambia también la posición de las respuestas, para que no memorices la letra.
              Si quedan pocas preguntas sin ver, se completa con las demás.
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
          <Link className="boton-secundario" to={volverTo}>
            {volverTexto}
          </Link>
        </div>
      </>
    )
  }

  if (terminado) {
    const porcentaje = Math.round((aciertos / activas.length) * 100)
    const buenResultado = porcentaje >= OBJETIVO
    const necesarios = Math.ceil((activas.length * OBJETIVO) / 100)
    const faltan = necesarios - aciertos
    const sinContestar = respuestas.filter((valor) => valor === null).length

    return (
      <>
        {miga}
        <h1>Resultado del test</h1>
        <p className={`resultado-estado ${buenResultado ? 'aprobado' : 'a-repasar'}`}>
          {buenResultado ? '✅ Buen resultado' : '📚 Necesitas repasar'}
        </p>
        <p className="resultado-grande">
          {aciertos} de {activas.length}
        </p>
        <p className="entrada">
          Has acertado el {porcentaje} % en {duracion(segundos)}
          {sinContestar > 0 ? `, con ${sinContestar} sin contestar` : ''}.{' '}
          {porcentaje === 100
            ? 'Perfecto, dominas la unidad.'
            : buenResultado
              ? 'Vas bien: repite las falladas y lo dejas fino.'
              : `Te faltan ${faltan} ${faltan === 1 ? 'acierto' : 'aciertos'} para llegar al ${OBJETIVO} %. Vuelve a la teoría sin prisa y repite las falladas.`}
        </p>
        <p className="nota">
          Esto es práctica, no un examen oficial: aquí no hay aprobado ni suspenso. El 70 % es solo
          una orientación. Para saber si aprobarías, haz un simulacro con los criterios oficiales.
        </p>
        {!cuenta && (
          <p className="nota">
            Este repaso queda en el historial como repaso, pero no cambia tu mejor marca ni cuenta
            como test completo.
          </p>
        )}

        <div className="acciones">
          <button className="boton" onClick={empezarNuevo}>
            Repetir otro test
          </button>
          {falladas.length > 0 && (
            <button
              className="boton-secundario"
              onClick={() => {
                setCuenta(false)
                empezar(prepararPreguntas(falladas, falladas.length, mezclar))
              }}
            >
              Repetir las {falladas.length} falladas
            </button>
          )}
          {titulacion && (
            <Link className="boton-secundario" to={`/simulacro/${titulacion}`}>
              Hacer un simulacro
            </Link>
          )}
          <Link className="boton-secundario" to={volverTo}>
            {volverTexto}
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

  if (!pregunta) {
    return (
      <>
        {miga}
        <div className="aviso">
          <strong>No se ha podido cargar la pregunta.</strong>
          <button className="boton-secundario" onClick={empezarNuevo}>
            Volver a empezar
          </button>
        </div>
      </>
    )
  }

  const corregida = modo === 'inmediato' && comprobada
  const esCorrecta = respuesta === pregunta.correcta
  const sinContestar = respuestas.filter((valor) => valor === null).length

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
              key={i}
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
        <button
          className="boton-secundario"
          onClick={() => irA(indice - 1)}
          disabled={indice === 0}
        >
          ← Anterior
        </button>
        {modo === 'inmediato' && !comprobada ? (
          <>
            <button className="boton" onClick={comprobar} disabled={respuesta === null}>
              Comprobar respuesta
            </button>
            <button className="boton-secundario" onClick={siguiente}>
              Saltar →
            </button>
          </>
        ) : (
          <button className="boton" onClick={siguiente}>
            {indice === activas.length - 1 ? 'Ver el resultado' : 'Siguiente →'}
          </button>
        )}
        <button className="boton-secundario" aria-pressed={marcadas[indice]} onClick={marcar}>
          {marcadas[indice] ? '★ Marcada' : '☆ Marcar para revisar'}
        </button>
        <button className="boton-secundario" aria-pressed={favorita} onClick={alternarGuardada}>
          {favorita ? '★ En favoritas' : '☆ Guardar favorita'}
        </button>
        <Link className="boton-secundario" to={volverTo} onClick={onSalir}>
          {volverTexto}
        </Link>
      </div>

      <p className="nota">
        {sinContestar} sin contestar · {marcadas.filter(Boolean).length} marcadas para revisar.
      </p>

      <h2>Ir a una pregunta</h2>
      <div className="rejilla-preguntas" role="group" aria-label="Ir a una pregunta">
        {activas.map((_, i) => {
          const clases = ['numero-pregunta']
          if (respuestas[i] !== null) clases.push('contestada')
          if (marcadas[i]) clases.push('marcada')
          if (i === indice) clases.push('actual')
          return (
            <button
              key={i}
              className={clases.join(' ')}
              aria-current={i === indice}
              aria-label={`Pregunta ${i + 1}${
                respuestas[i] !== null ? ', contestada' : ', sin contestar'
              }${marcadas[i] ? ', marcada' : ''}`}
              onClick={() => irA(i)}
            >
              {i + 1}
            </button>
          )
        })}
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
              <button
                className="boton-secundario"
                autoFocus
                onClick={cerrarConfirmacion}
              >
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
              key={i}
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
