import Quiz from '../components/Quiz'
import { totalPreguntas, todasLasPreguntas } from '../data/preguntas'

export default function Practica() {
  return (
    <Quiz
      preguntas={todasLasPreguntas}
      nombre="todo el temario"
      emoji="🎲"
      migas={[
        { texto: 'Inicio', to: '/' },
        { texto: 'Práctica libre' },
      ]}
      volverTo="/titulacion/per"
      volverTexto="Ver el temario"
      descripcion={`Preguntas al azar de todo el temario del PER, sin decirte de qué unidad vienen. Elige cuántas quieres, cómo corregirlas y si prefieres evitar las que ya has visto. Hay ${totalPreguntas} preguntas en el banco.`}
      guardarComo="practica"
      cantidades={[10, 20, 30, 50]}
      titulacion="per"
      ambito="practica"
    />
  )
}
