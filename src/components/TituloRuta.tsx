import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { unidadesPer } from '../data/per'

const BASE = 'NAUTEMA — Academia Náutica Digital'

const fijos: Record<string, string> = {
  '/': BASE,
  '/practica': `Práctica libre · ${BASE}`,
  '/progreso': `Mi progreso · ${BASE}`,
  '/herramientas': `Herramientas de navegación · ${BASE}`,
  '/historico': `Exámenes oficiales · ${BASE}`,
  '/titulacion/per': `Temario del PER · ${BASE}`,
  '/titulacion/pnb': `Temario del PNB · ${BASE}`,
}

function tituloDe(ruta: string) {
  if (fijos[ruta]) return fijos[ruta]
  const unidad = ruta.match(/^\/(per|pnb)\/unidad\/([^/]+)(\/test)?$/)
  if (unidad) {
    const datos = unidadesPer.find((elemento) => elemento.id === unidad[2])
    if (datos) {
      return `${datos.nombre}${unidad[3] ? ' · Test' : ''} · ${unidad[1].toUpperCase()} · NAUTEMA`
    }
  }
  const simulacro = ruta.match(/^\/simulacro\/([^/]+)$/)
  if (simulacro) return `Simulacro · ${BASE}`
  return BASE
}

export default function TituloRuta() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = tituloDe(pathname)
  }, [pathname])

  return null
}
