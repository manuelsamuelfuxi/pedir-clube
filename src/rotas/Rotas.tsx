// src/rotas/Rotas.tsx
import { Routes, Route } from 'react-router-dom'
import Inicio from '../paginas/inicio/Inicio'

export default function Rotas() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
    </Routes>
  )
}