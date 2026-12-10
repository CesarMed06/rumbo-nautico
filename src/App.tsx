import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import TituloRuta from './components/TituloRuta'

const Home = lazy(() => import('./pages/Home'))
const Titulacion = lazy(() => import('./pages/Titulacion'))
const Unidad = lazy(() => import('./pages/Unidad'))
const Test = lazy(() => import('./pages/Test'))
const Practica = lazy(() => import('./pages/Practica'))
const Simulacro = lazy(() => import('./pages/Simulacro'))
const Progreso = lazy(() => import('./pages/Progreso'))
const Historico = lazy(() => import('./pages/Historico'))
const Herramientas = lazy(() => import('./pages/Herramientas'))
const Atribuciones = lazy(() => import('./pages/Atribuciones'))
const Escuelas = lazy(() => import('./pages/Escuelas'))
const Glosario = lazy(() => import('./pages/Glosario'))
const Buscar = lazy(() => import('./pages/Buscar'))
const Metodologia = lazy(() => import('./pages/Metodologia'))
const Repaso = lazy(() => import('./pages/Repaso'))
const Adaptativo = lazy(() => import('./pages/Adaptativo'))
const Inteligencia = lazy(() => import('./pages/Inteligencia'))
const NoEncontrada = lazy(() => import('./pages/NoEncontrada'))

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="contenedor principal" role="status">
          Cargando…
        </div>
      }
    >
      <TituloRuta />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/titulacion/:id" element={<Titulacion />} />
          <Route path="/per/unidad/:id" element={<Unidad titulacionId="per" />} />
          <Route path="/per/unidad/:id/test" element={<Test titulacionId="per" />} />
          <Route path="/pnb/unidad/:id" element={<Unidad titulacionId="pnb" />} />
          <Route path="/pnb/unidad/:id/test" element={<Test titulacionId="pnb" />} />
          <Route path="/py/unidad/:id" element={<Unidad titulacionId="py" />} />
          <Route path="/py/unidad/:id/test" element={<Test titulacionId="py" />} />
          <Route path="/cy/unidad/:id" element={<Unidad titulacionId="cy" />} />
          <Route path="/cy/unidad/:id/test" element={<Test titulacionId="cy" />} />
          <Route path="/practica" element={<Practica />} />
          <Route path="/simulacro/:id" element={<Simulacro />} />
          <Route path="/historico" element={<Historico />} />
          <Route path="/atribuciones" element={<Atribuciones />} />
          <Route path="/escuelas" element={<Escuelas />} />
          <Route path="/glosario" element={<Glosario />} />
          <Route path="/buscar" element={<Buscar />} />
          <Route path="/metodologia" element={<Metodologia />} />
          <Route path="/herramientas" element={<Herramientas />} />
          <Route path="/progreso" element={<Progreso />} />
          <Route path="/repaso" element={<Repaso />} />
          <Route path="/adaptativo" element={<Adaptativo />} />
          <Route path="/inteligencia" element={<Inteligencia />} />
          <Route path="*" element={<NoEncontrada />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
