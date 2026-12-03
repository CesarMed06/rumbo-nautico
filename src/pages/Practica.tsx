import { useState } from 'react'
import Quiz from '../components/Quiz'
import { totalPreguntas, todasLasPreguntas } from '../data/preguntas'
import type { Pregunta } from '../data/preguntas/tipos'
import { barajar } from '../services/tests'
import Miga from '../components/Miga'

const CANTIDADES = [10, 20, 30, 50]

export default function Practica() {
  const [cuantas, setCuantas] = useState(20)
  const [tanda, setTanda] = useState<Pregunta[] | null>(null)

  function sacar(cantidad: number) {
    return barajar(todasLasPreguntas).slice(0, Math.min(cantidad, todasLasPreguntas.length))
  }

  if (tanda) {
    return (
      <Quiz
        key={tanda.map((p) => p.id).join('-')}
        preguntas={tanda}
        nombre="todo el temario"
        emoji="🎲"
        migas={[
          { texto: 'Inicio', to: '/' },
          { texto: 'Práctica libre', to: '/practica' },
          { texto: 'Test' },
        ]}
        volverTo="/practica"
        volverTexto="Volver a la práctica"
        descripcion=""
        generar={() => sacar(cuantas)}
        conCantidad={false}
        inicioInmediato
      />
    )
  }

  return (
    <>
      <Miga pasos={[{ texto: 'Inicio', to: '/' }, { texto: 'Práctica libre' }]} />
      <h1>🎲 Práctica libre</h1>
      <p className="entrada">
        Preguntas al azar de todo el temario del PER, mezcladas y sin repetir el mismo orden. Es la
        forma de comprobar si de verdad te lo sabes: no sabes de qué unidad viene cada pregunta.
      </p>
      <p className="nota">
        Hay {totalPreguntas} preguntas en total. Cada tanda se saca al azar, así que puedes
        repetir tantas veces como quieras.
      </p>

      <div className="config">
        <div className="config-grupo">
          <span className="config-etiqueta">¿Cuántas preguntas quieres?</span>
          <div className="chips" role="group" aria-label="Número de preguntas">
            {CANTIDADES.map((n) => (
              <button
                key={n}
                className="chip"
                aria-pressed={cuantas === n}
                onClick={() => setCuantas(n)}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="nota">Sin tiempo límite. Puedes corregir al momento o al final.</p>
        </div>
      </div>

      <div className="acciones">
        <button className="boton" onClick={() => setTanda(sacar(cuantas))}>
          Empezar la práctica
        </button>
        <a className="boton-secundario" href="/titulacion/per">
          Ver el temario completo
        </a>
      </div>
    </>
  )
}
