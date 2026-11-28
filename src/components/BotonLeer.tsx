import { useEffect, useState } from 'react'

export default function BotonLeer({ texto }: { texto: string }) {
  const [hablando, setHablando] = useState(false)
  const soportado = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    return () => {
      if (soportado) window.speechSynthesis.cancel()
    }
  }, [soportado])

  if (!soportado) return null

  function alternar() {
    if (hablando) {
      window.speechSynthesis.cancel()
      setHablando(false)
      return
    }
    window.speechSynthesis.cancel()
    const lectura = new SpeechSynthesisUtterance(texto)
    lectura.lang = 'es-ES'
    lectura.rate = 0.95
    lectura.onend = () => setHablando(false)
    lectura.onerror = () => setHablando(false)
    window.speechSynthesis.speak(lectura)
    setHablando(true)
  }

  return (
    <button type="button" className="boton-lectura" onClick={alternar}>
      {hablando ? '⏹ Parar la lectura' : '🔊 Leer en voz alta'}
    </button>
  )
}
