import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import ErrorBoundary from './components/ErrorBoundary'
import './styles.css'
import './styles-extra.css'

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    try {
      const registro = await navigator.serviceWorker.register('/sw.js')

      // Solo se recarga cuando la persona pide actualizar. En la primera visita el
      // service worker toma el control con clients.claim() y no debe recargar la página.
      let recargando = false

      const mostrarAviso = (trabajador: ServiceWorker) => {
        if (document.getElementById('aviso-actualizacion')) return
        const aviso = document.createElement('div')
        aviso.id = 'aviso-actualizacion'
        aviso.className = 'aviso-actualizacion'
        aviso.setAttribute('role', 'status')
        const texto = document.createElement('span')
        texto.textContent = 'Hay una versión nueva de NAUTEMA.'
        const boton = document.createElement('button')
        boton.type = 'button'
        boton.className = 'boton-lectura'
        boton.textContent = 'Actualizar ahora'
        boton.addEventListener('click', () => {
          boton.disabled = true
          boton.textContent = 'Actualizando…'
          recargando = true
          trabajador.postMessage({ type: 'SKIP_WAITING' })
        })
        const cerrar = document.createElement('button')
        cerrar.type = 'button'
        cerrar.className = 'boton-lectura'
        cerrar.textContent = 'Ahora no'
        cerrar.setAttribute('aria-label', 'Cerrar el aviso de actualización')
        cerrar.addEventListener('click', () => aviso.remove())
        const acciones = document.createElement('div')
        acciones.className = 'acciones-aviso'
        acciones.append(boton, cerrar)
        aviso.append(texto, acciones)
        document.body.appendChild(aviso)
      }

      const vigilar = (trabajador: ServiceWorker | null) => {
        if (!trabajador) return
        const avisar = () => {
          if (trabajador.state === 'installed' && navigator.serviceWorker.controller) {
            mostrarAviso(trabajador)
          }
        }
        avisar()
        trabajador.addEventListener('statechange', avisar)
      }

      const comprobarEspera = () => {
        if (registro.waiting && navigator.serviceWorker.controller) mostrarAviso(registro.waiting)
      }

      vigilar(registro.installing)
      vigilar(registro.waiting)
      registro.addEventListener('updatefound', () => vigilar(registro.installing))
      setTimeout(comprobarEspera, 2500)
      setTimeout(comprobarEspera, 6000)

      const comprobarActualizacion = () => {
        if (document.visibilityState !== 'visible') return
        registro
          .update()
          .then(() => {
            vigilar(registro.installing)
            vigilar(registro.waiting)
          })
          .catch(() => {})
      }
      document.addEventListener('visibilitychange', comprobarActualizacion)

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!recargando) return
        recargando = false
        window.location.reload()
      })
    } catch {
      // Sin service worker la web sigue funcionando; el modo offline es una mejora.
    }
  })
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
)
