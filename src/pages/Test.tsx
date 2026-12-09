import { useParams } from 'react-router-dom'
import { preguntasPorUnidad } from '../data/preguntas'
import { unidadesDe, tituloDe } from '../data/titulaciones'
import Quiz from '../components/Quiz'
import NoEncontrada from './NoEncontrada'

export default function Test({ titulacionId = 'per' }: { titulacionId?: string }) {
  const { id } = useParams()
  const preguntas = id ? preguntasPorUnidad[id] : undefined
  const unidad = unidadesDe(titulacionId).find((u) => u.id === id)

  if (!id || !preguntas || !unidad) return <NoEncontrada />

  const titulo = tituloDe(titulacionId)
  const corto = titulo?.corto ?? titulacionId.toUpperCase()

  return (
    <Quiz
      key={id}
      preguntas={preguntas}
      nombre={unidad.nombre}
      emoji={unidad.emoji}
      migas={[
        { texto: 'Inicio', to: '/' },
        { texto: corto, to: `/titulacion/${titulacionId}` },
        { texto: unidad.nombre, to: `/${titulacionId}/unidad/${id}` },
        { texto: 'Test' },
      ]}
      volverTo={`/${titulacionId}/unidad/${id}`}
      volverTexto="Volver a la teoría"
      guardarComo={`${titulacionId}:${id}`}
      titulacion={titulacionId}
      ambito="test"
      unidadId={id}
      descripcion={`Tienes ${preguntas.length} preguntas de esta unidad${
        titulo ? ` del ${corto}` : ''
      }. Elige cuántas quieres hacer y si quieres que salgan en otro orden. Sin tiempo límite y sin límite de intentos.`}
    />
  )
}
