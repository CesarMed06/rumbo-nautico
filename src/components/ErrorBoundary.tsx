import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { error: Error | null }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error no controlado en NAUTEMA', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <main className="contenedor principal">
          <h1>Algo ha fallado</h1>
          <p>
            La página ha encontrado un error inesperado. Tu progreso sigue guardado en este
            dispositivo.
          </p>
          <div className="acciones">
            <button className="boton" onClick={() => window.location.assign('/')}>
              Volver al inicio
            </button>
            <button className="boton-secundario" onClick={() => window.location.reload()}>
              Recargar la página
            </button>
          </div>
        </main>
      )
    }
    return this.props.children
  }
}
