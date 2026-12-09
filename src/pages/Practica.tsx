import { useState } from 'react'
import Quiz from '../components/Quiz'
import { totalPreguntas, todasLasPreguntas, preguntasPorUnidad } from '../data/preguntas'
import { unidadesPnb } from '../data/titulaciones'

type Titulacion = 'per' | 'pnb'

const preguntasPnb = unidadesPnb.flatMap((id) => preguntasPorUnidad[id] ?? [])

export default function Practica() {
  const [titulacion, setTitulacion] = useState<Titulacion>('per')
  const preguntas = titulacion === 'pnb' ? preguntasPnb : todasLasPreguntas
  const total = titulacion === 'pnb' ? preguntasPnb.length : totalPreguntas

  return (
    <>
      <div className="config">
        <div className="config-grupo">
          <span className="config-etiqueta">¿Para qué título practicas?</span>
          <div className="chips" role="group" aria-label="Titulación de la práctica libre">
            <button
              className="chip"
              aria-pressed={titulacion === 'per'}
              onClick={() => setTitulacion('per')}
            >
              PER
            </button>
            <button
              className="chip"
              aria-pressed={titulacion === 'pnb'}
              onClick={() => setTitulacion('pnb')}
            >
              PNB
            </button>
          </div>
          <p className="nota">
            {titulacion === 'pnb'
              ? 'Solo las seis unidades del PNB: ni maniobra, ni emergencias, ni meteorología, ni navegación.'
              : 'Las once unidades del PER, sin decirte de qué unidad viene cada pregunta.'}
          </p>
        </div>
      </div>

      <Quiz
        key={titulacion}
        preguntas={preguntas}
        nombre={titulacion === 'pnb' ? 'todo el temario del PNB' : 'todo el temario del PER'}
        emoji="🎲"
        migas={[
          { texto: 'Inicio', to: '/' },
          { texto: 'Práctica libre' },
        ]}
        volverTo={`/titulacion/${titulacion}`}
        volverTexto="Ver el temario"
        descripcion={`Preguntas al azar del temario del ${titulacion.toUpperCase()}, sin decirte de qué unidad vienen. Elige cuántas quieres, cómo corregirlas y si prefieres evitar las que ya has visto. Hay ${total} preguntas en este banco.`}
        guardarComo={`practica-${titulacion}`}
        cantidades={[10, 20, 30, 50]}
        titulacion={titulacion}
        ambito="practica"
      />
    </>
  )
}
