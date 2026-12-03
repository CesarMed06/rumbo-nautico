import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Titulacion from './pages/Titulacion'
import Unidad from './pages/Unidad'
import Test from './pages/Test'
import Practica from './pages/Practica'
import Simulacro from './pages/Simulacro'
import Progreso from './pages/Progreso'
import Historico from './pages/Historico'
import Herramientas from './pages/Herramientas'
import NoEncontrada from './pages/NoEncontrada'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/titulacion/:id" element={<Titulacion />} />
        <Route path="/per/unidad/:id" element={<Unidad titulacionId="per" />} />
        <Route path="/per/unidad/:id/test" element={<Test titulacionId="per" />} />
        <Route path="/pnb/unidad/:id" element={<Unidad titulacionId="pnb" />} />
        <Route path="/pnb/unidad/:id/test" element={<Test titulacionId="pnb" />} />
        <Route path="/practica" element={<Practica />} />
        <Route path="/simulacro/:id" element={<Simulacro />} />
        <Route path="/historico" element={<Historico />} />
        <Route path="/herramientas" element={<Herramientas />} />
        <Route path="/progreso" element={<Progreso />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
