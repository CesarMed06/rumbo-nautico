import { useState } from 'react'
import Miga from '../components/Miga'

function numero(valor: string) {
  const limpio = valor.replace(',', '.').trim()
  const n = Number(limpio)
  return limpio === '' || Number.isNaN(n) ? null : n
}

function redondear(valor: number, decimales = 2) {
  return valor.toLocaleString('es-ES', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimales,
  })
}

function rumbo(valor: number) {
  const normalizado = ((valor % 360) + 360) % 360
  return `${redondear(normalizado, 1)}°`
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
  const [distancia, setDistancia] = useState('')
  const [velocidad, setVelocidad] = useState('')
  const [tiempo, setTiempo] = useState('')

  const d = numero(distancia)
  const v = numero(velocidad)
  const t = numero(tiempo)

  let resultado = 'Rellena dos casillas y calculamos la tercera.'
  if (v !== null && t !== null) {
    resultado = `Distancia: ${redondear(v * t)} millas náuticas`
  } else if (d !== null && t !== null && t > 0) {
    resultado = `Velocidad: ${redondear(d / t)} nudos`
  } else if (d !== null && v !== null && v > 0) {
    resultado = `Tiempo: ${redondear(d / v)} horas (${redondear((d / v) * 60, 0)} minutos)`
  }

  return (
    <section className="herramienta">
      <h2>Velocidad, tiempo y distancia</h2>
      <p className="nota">
        Distancia en millas náuticas, velocidad en nudos y tiempo en horas. 1 nudo = 1 milla
        náutica por hora.
      </p>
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
        {resultado}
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
          <small>{n === null ? 'Escribe una velocidad' : `${redondear(n * 1.852)} km/h`}</small>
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
  const [signoDeclinacion, setSignoDeclinacion] = useState<'E' | 'W'>('W')
  const [desvio, setDesvio] = useState('')
  const [signoDesvio, setSignoDesvio] = useState<'E' | 'W'>('E')
  const [rumboAguja, setRumboAguja] = useState('')

  const dm = numero(declinacion)
  const dv = numero(desvio)
  const ra = numero(rumboAguja)

  const ct = dm === null || dv === null ? null : dm * (signoDeclinacion === 'E' ? 1 : -1) + dv * (signoDesvio === 'E' ? 1 : -1)
  const rv = ct === null || ra === null ? null : ra + ct

  return (
    <section className="herramienta">
      <h2>Corrección total y rumbo verdadero</h2>
      <p className="nota">
        La corrección total es la suma de la declinación magnética y el desvío de la aguja. Se suman
        con su signo: Este positivo, Oeste negativo.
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
              value={signoDeclinacion}
              onChange={(evento) => setSignoDeclinacion(evento.target.value as 'E' | 'W')}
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
              value={signoDesvio}
              onChange={(evento) => setSignoDesvio(evento.target.value as 'E' | 'W')}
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
        {ct === null
          ? 'Rellena declinación y desvío para calcular la corrección total.'
          : `Corrección total: ${rumbo(ct)}`}
        {rv !== null && ` · Rumbo verdadero: ${rumbo(rv)}`}
      </p>
      <p className="nota">Rv = Ra + Ct. Si la corrección total es Oeste, se resta.</p>
    </section>
  )
}
