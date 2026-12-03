import { useParams } from 'react-router-dom'
import { preguntasPorUnidad } from '../data/preguntas'
import { unidadesPer } from '../data/per'
import Quiz from '../components/Quiz'
import NoEncontrada from './NoEncontrada'

export default function Test() {
  const { id } = useParams()
  const preguntas = id ? preguntasPorUnidad[id] : undefined

  if (!id || !preguntas) return <NoEncontrada />

  const unidad = unidadesPer.find((u) => u.id === id)
  const nombre = unidad?.nombre ?? 'la unidad'
  const emoji = unidad?.emoji ?? '⚓'

  return (
    <Quiz
      preguntas={preguntas}
      nombre={nombre}
      emoji={emoji}
      migas={[
        { texto: 'Inicio', to: '/' },
        { texto: 'PER', to: '/titulacion/per' },
        { texto: nombre, to: `/per/unidad/${id}` },
        { texto: 'Test' },
      ]}
      volverTo={`/per/unidad/${id}`}
      volverTexto="Volver a la teoría"
      guardarComo={id}
      descripcion={`Tienes ${preguntas.length} preguntas de esta unidad. Elige cuántas quieres hacer y si quieres que salgan en otro orden. Sin tiempo límite y sin límite de intentos.`}
    />
  )
}
