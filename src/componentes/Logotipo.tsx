// src/componentes/Logotipo.tsx
import { Link } from 'react-router-dom'
import '../estilos/componentes/Logotipo.css'

export default function Logotipo() {
  return (
    <Link to="/" className="logotipo">
      <span className="logotipo__icone">⚽</span>
      <span className="logotipo__texto">Pedir Clube</span>
    </Link>
  )
}