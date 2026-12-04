// src/componentes/Botao.tsx
import type { ButtonHTMLAttributes } from 'react'
import '../estilos/componentes/Botao.css'

type Variante = 'primario' | 'secundario'

interface PropriedadesBotao extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante
}

export default function Botao({
  variante = 'primario',
  className = '',
  ...resto
}: PropriedadesBotao) {
  return <button className={`botao botao--${variante} ${className}`} {...resto} />
}