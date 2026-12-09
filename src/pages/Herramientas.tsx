import { useState } from 'react'
import Miga from '../components/Miga'
import {
  calcularVdt,
  correccionTotal,
  formatearCorreccion,
  normalizarRumbo,
  rumboVerdadero,
} from '../services/navegacion'
import type { Signo, VariableVdt } from '../services/navegacion'

function numero(valor: string) {
  const limpio = valor.replace(',', '.').trim()
  const n = Number(limpio)
  return limpio === '' || !Number.isFinite(n) ? null : n
}

function redondear(valor: number, decimales = 2) {
  return valor.toLocaleString('es-ES', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimales,
  })
}

function grados(valor: number) {
  return `${redondear(normalizarRumbo(valor), 1)}°`
}

export default function Herramientas() {
  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Herramientas' }]} />
      <h1>🧰 Herramientas de navegación</h1>
      <p className="entrada">
        Calculadoras para los ejercicios de teoría y de carta. Funcionan sin conexión y no guardan
        nada: los números se quedan en tu pantalla.
      </p>

      <CalculadoraVdt />
      <Conversor />
      <CorreccionTotal />

      <div className="aviso">
        <strong>Para estudiar, no para navegar a ciegas</strong>
        <p>
          Son ayudas de cálculo con las fórmulas del temario. A bordo, la seguridad depende de la
          carta actualizada, los avisos y los instrumentos del barco, no de una calculadora web.
        </p>
      </div>
    </>
  )
}

function CalculadoraVdt() {
  const [variable, setVariable] = useState<VariableVdt>('distancia')
  const [distancia, setDistancia] = useState('')
  const [velocidad, setVelocidad] = useState('')
  const [tiempo, setTiempo] = useState('')

  const d = numero(distancia)
  const v = numero(velocidad)
  const t = numero(tiempo)
  const resultado = calcularVdt(variable, { distancia: d, velocidad: v, tiempo: t })

  return (
    <section className="herramienta">
      <h2>Velocidad, tiempo y distancia</h2>
      <p className="nota">
        Distancia en millas náuticas, velocidad en nudos y tiempo en horas. 1 nudo = 1 milla
        náutica por hora. Elige primero qué variable quieres calcular: así no hay dudas si rellenas
        las tres casillas.
      </p>
      <label className="campo">
        <span>¿Qué quieres calcular?</span>
        <select
          value={variable}
          onChange={(evento) => setVariable(evento.target.value as VariableVdt)}
        >
          <option value="distancia">Distancia (D = V × T)</option>
          <option value="velocidad">Velocidad (V = D ÷ T)</option>
          <option value="tiempo">Tiempo (T = D ÷ V)</option>
        </select>
      </label>
      <div className="campos">
        <label className="campo">
          <span>Distancia (millas)</span>
          <input
            inputMode="decimal"
            value={distancia}
            onChange={(evento) => setDistancia(evento.target.value)}
            placeholder="12"
          />
        </label>
        <label className="campo">
          <span>Velocidad (nudos)</span>
          <input
            inputMode="decimal"
            value={velocidad}
            onChange={(evento) => setVelocidad(evento.target.value)}
            placeholder="6"
          />
        </label>
        <label className="campo">
          <span>Tiempo (horas)</span>
          <input
            inputMode="decimal"
            value={tiempo}
            onChange={(evento) => setTiempo(evento.target.value)}
            placeholder="2"
          />
        </label>
      </div>
      <p className="resultado-herramienta" aria-live="polite">
        {'error' in resultado ? resultado.error : resultado.texto}
      </p>
    </section>
  )
}

function Conversor() {
  const [millas, setMillas] = useState('')
  const [nudos, setNudos] = useState('')

  const m = numero(millas)
  const n = numero(nudos)

  return (
    <section className="herramienta">
      <h2>Conversor de unidades</h2>
      <div className="campos">
        <label className="campo">
          <span>Millas náuticas</span>
          <input
            inputMode="decimal"
            value={millas}
            onChange={(evento) => setMillas(evento.target.value)}
            placeholder="10"
          />
          <small>
            {m === null
              ? 'Escribe una distancia'
              : m < 0
                ? 'La distancia no puede ser negativa'
                : `${redondear(m * 1.852)} km · ${redondear(m * 1852, 0)} m`}
          </small>
        </label>
        <label className="campo">
          <span>Nudos</span>
          <input
            inputMode="decimal"
            value={nudos}
            onChange={(evento) => setNudos(evento.target.value)}
            placeholder="6"
          />
          <small>
            {n === null
              ? 'Escribe una velocidad'
              : n < 0
                ? 'La velocidad no puede ser negativa'
                : `${redondear(n * 1.852)} km/h`}
          </small>
        </label>
      </div>
      <p className="nota">
        Una milla náutica son 1.852 metros, y un nudo es una milla náutica por hora. No es lo mismo
        que una milla terrestre (1.609 metros).
      </p>
    </section>
  )
}

function CorreccionTotal() {
  const [declinacion, setDeclinacion] = useState('')
  const [signoDeclinacion, setSignoDeclinacion] = useState<Signo>('W')
  const [desvio, setDesvio] = useState('')
  const [signoDesvio, setSignoDesvio] = useState<Signo>('E')
  const [rumboAguja, setRumboAguja] = useState('')

  const dm = numero(declinacion)
  const dv = numero(desvio)
  const ra = numero(rumboAguja)
  const error =
    dm !== null && dm < 0
      ? 'Escribe la declinación en positivo y elige E u O (W) en el desplegable.'
      : dv !== null && dv < 0
        ? 'Escribe el desvío en positivo y elige E u O (W) en el desplegable.'
        : ra !== null && ra < 0
          ? 'El rumbo de aguja no puede ser negativo.'
          : ''

  const ct =
    dm === null || dv === null || error
      ? null
      : correccionTotal(dm, signoDeclinacion, dv, signoDesvio)
  const rv = ct === null || ra === null ? null : rumboVerdadero(ra, ct)

  return (
    <section className="herramienta">
      <h2>Corrección total y rumbo verdadero</h2>
      <p className="nota">
        La corrección total es la suma de la declinación magnética y el desvío de la aguja. Se
        suman con su signo: Este positivo, Oeste (W) negativo. La corrección se muestra con su
        magnitud y dirección; solo el rumbo final se normaliza entre 0° y 360°.
      </p>
      <div className="campos">
        <label className="campo">
          <span>Declinación magnética (°)</span>
          <div className="campo-fila">
            <input
              inputMode="decimal"
              value={declinacion}
              onChange={(evento) => setDeclinacion(evento.target.value)}
              placeholder="3"
            />
            <select
              aria-label="Signo de la declinación"
              value={signoDeclinacion}
              onChange={(evento) => setSignoDeclinacion(evento.target.value as Signo)}
            >
              <option value="E">E</option>
              <option value="W">W</option>
            </select>
          </div>
        </label>
        <label className="campo">
          <span>Desvío de la aguja (°)</span>
          <div className="campo-fila">
            <input
              inputMode="decimal"
              value={desvio}
              onChange={(evento) => setDesvio(evento.target.value)}
              placeholder="1"
            />
            <select
              aria-label="Signo del desvío"
              value={signoDesvio}
              onChange={(evento) => setSignoDesvio(evento.target.value as Signo)}
            >
              <option value="E">E</option>
              <option value="W">W</option>
            </select>
          </div>
        </label>
        <label className="campo">
          <span>Rumbo de aguja (°)</span>
          <input
            inputMode="decimal"
            value={rumboAguja}
            onChange={(evento) => setRumboAguja(evento.target.value)}
            placeholder="045"
          />
        </label>
      </div>
      <p className="resultado-herramienta" aria-live="polite">
        {error ? (
          error
        ) : ct === null ? (
          'Rellena declinación y desvío para calcular la corrección total.'
        ) : (
          <>
            Corrección total: <strong>{formatearCorreccion(ct)}</strong>
            {rv !== null && (
              <>
                {' '}
                · Rumbo verdadero: <strong>{grados(rv)}</strong>
              </>
            )}
          </>
        )}
      </p>
      <p className="nota">
        Rv = Ra + Ct. Ejemplo: declinación 3° W y desvío 1° W dan una corrección total de 4° W. Si
        el rumbo de aguja es 045°, el rumbo verdadero es 041°. Con 350° y una corrección de 15° E,
        el resultado se normaliza a 005°.
      </p>
    </section>
  )
}
