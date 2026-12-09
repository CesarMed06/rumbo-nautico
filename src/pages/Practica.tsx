import { useState } from 'react'
import Quiz from '../components/Quiz'
import { preguntasPorUnidad } from '../data/preguntas'
import { titulaciones, unidadesDe } from '../data/titulaciones'

type Titulacion = 'per' | 'pnb' | 'py' | 'cy'

const disponibles = titulaciones.filter((titulo) => titulo.estado !== 'guia')

export default function Practica() {
  const [titulacion, setTitulacion] = useState<Titulacion>('per')
  const preguntas = unidadesDe(titulacion).flatMap((unidad) => preguntasPorUnidad[unidad.id] ?? [])
  const total = preguntas.length
  const titulo = disponibles.find((item) => item.id === titulacion)

  return (
    <>
      <div className="config">
        <div className="config-grupo">
          <span className="config-etiqueta">¿Para qué título practicas?</span>
          <div className="chips" role="group" aria-label="Titulación de la práctica libre">
            {disponibles.map((item) => (
              <button
                key={item.id}
                className="chip"
                aria-pressed={titulacion === item.id}
                onClick={() => setTitulacion(item.id as Titulacion)}
              >
                {item.corto}
              </button>
            ))}
          </div>
          <p className="nota">
            {titulacion === 'pnb'
              ? 'Solo las seis unidades del PNB: ni maniobra, ni emergencias, ni meteorología, ni navegación.'
              : titulacion === 'per'
                ? 'Las once unidades del PER, sin decirte de qué unidad viene cada pregunta.'
                : `Las unidades de ${titulo?.nombre ?? titulacion.toUpperCase()}, sin decirte de qué unidad viene cada pregunta.`}
          </p>
        </div>
      </div>

      <Quiz
        key={titulacion}
        preguntas={preguntas}
        nombre={`todo el temario del ${titulo?.corto ?? titulacion.toUpperCase()}`}
        emoji="🎲"
        migas={[
          { texto: 'Inicio', to: '/' },
          { texto: 'Práctica libre' },
        ]}
        volverTo={`/titulacion/${titulacion}`}
        volverTexto="Ver el temario"
        descripcion={`Preguntas al azar del temario del ${titulo?.corto ?? titulacion.toUpperCase()}, sin decirte de qué unidad vienen. Elige cuántas quieres, cómo corregirlas y si prefieres evitar las que ya has visto. Hay ${total} preguntas en este banco.`}
        guardarComo={`practica-${titulacion}`}
        cantidades={[10, 20, 30, 50]}
        titulacion={titulacion}
        ambito="practica"
      />
    </>
  )
}
