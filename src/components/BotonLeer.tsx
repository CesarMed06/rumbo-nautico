import { useEffect, useState } from 'react'

export default function BotonLeer({ texto }: { texto: string }) {
  const [hablando, setHablando] = useState(false)
  const [aviso, setAviso] = useState('')
  const [voces, setVoces] = useState<SpeechSynthesisVoice[]>([])
  const soportado = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    if (!soportado) return
    const cargar = () => setVoces(window.speechSynthesis.getVoices())
    cargar()
    window.speechSynthesis.addEventListener('voiceschanged', cargar)
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', cargar)
      window.speechSynthesis.cancel()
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

    const voz = voces.find((v) => v.lang.toLowerCase().startsWith('es'))
    if (voz) lectura.voice = voz

    setAviso(
      voces.length > 0 && !voz
        ? 'Tu dispositivo no tiene una voz en español instalada. Puede sonar con otra voz.'
        : ''
    )

    lectura.onend = () => setHablando(false)
    lectura.onerror = () => {
      setHablando(false)
      setAviso('No se ha podido reproducir la lectura en este dispositivo.')
    }

    window.speechSynthesis.speak(lectura)
    setHablando(true)
  }

  return (
    <div className="lectura">
      <button type="button" className="boton-lectura" onClick={alternar}>
        {hablando ? '⏹ Parar la lectura' : '🔊 Leer en voz alta'}
      </button>
      {aviso && (
        <p className="nota" role="status">
          {aviso}
        </p>
      )}
    </div>
  )
}
