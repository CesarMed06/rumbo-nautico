import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { unidadesDe } from '../data/titulaciones'

const BASE = 'NAUTEMA — Academia Náutica Digital'

const fijos: Record<string, string> = {
  '/': BASE,
  '/practica': `Práctica libre · ${BASE}`,
  '/progreso': `Mi progreso · ${BASE}`,
  '/repaso': `Repaso y favoritas · ${BASE}`,
  '/herramientas': `Herramientas de navegación · ${BASE}`,
  '/historico': `Exámenes oficiales · ${BASE}`,
  '/atribuciones': `Atribuciones y formación adicional · ${BASE}`,
  '/escuelas': `Centros y prácticas · ${BASE}`,
  '/glosario': `Glosario náutico · ${BASE}`,
  '/buscar': `Buscar · ${BASE}`,
  '/metodologia': `Metodología, fuentes y privacidad · ${BASE}`,
  '/titulacion/licencia': `Licencia de Navegación · ${BASE}`,
  '/titulacion/pnb': `Temario del PNB · ${BASE}`,
  '/titulacion/per': `Temario del PER · ${BASE}`,
  '/titulacion/py': `Temario del Patrón de Yate · ${BASE}`,
  '/titulacion/cy': `Temario de Capitán de Yate · ${BASE}`,
}

function tituloDe(ruta: string) {
  if (fijos[ruta]) return fijos[ruta]
  const unidad = ruta.match(/^\/(per|pnb|py|cy)\/unidad\/([^/]+)(\/test)?$/)
  if (unidad) {
    const datos = unidadesDe(unidad[1]).find((elemento) => elemento.id === unidad[2])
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
