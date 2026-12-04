// src/componentes/Secao.tsx
import type { ReactNode } from 'react'
import '../estilos/componentes/Secao.css'

interface PropriedadesSecao {
  id: string
  titulo: string
  subtitulo?: string
  children: ReactNode
}

export default function Secao({ id, titulo, subtitulo, children }: PropriedadesSecao) {
  return (
    <section id={id} className="secao">
      <div className="secao__conteudo">
        <h2 className="secao__titulo">{titulo}</h2>
        {subtitulo && <p className="secao__subtitulo">{subtitulo}</p>}
        {children}
      </div>
    </section>
  )
}