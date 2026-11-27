import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Titulacion from './pages/Titulacion'
import Unidad from './pages/Unidad'
import NoEncontrada from './pages/NoEncontrada'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/titulacion/:id" element={<Titulacion />} />
        <Route path="/per/unidad/:id" element={<Unidad />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
