// src/componentes/Topbar.tsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logotipo from './Logotipo'
import Botao from './Botao'
import { ligacoesPrincipais } from '../rotas/ligacoes'
import '../estilos/componentes/Topbar.css'

export default function Topbar() {
  const [aberto, setAberto] = useState(false)
  const navegar = useNavigate()

  return (
    <header className="topbar">
      <div className="topbar__conteudo">
        <Logotipo />

        <button
          className="topbar__hamburguer"
          aria-label="Abrir menu"
          aria-expanded={aberto}
          onClick={() => setAberto(!aberto)}
        >
          ☰
        </button>

        <nav className={`topbar__menu ${aberto ? 'topbar__menu--aberto' : ''}`}>
          {ligacoesPrincipais.map((ligacao) => (
            <a
              key={ligacao.destino}
              href={ligacao.destino}
              className="topbar__ligacao"
              onClick={() => setAberto(false)}
            >
              {ligacao.rotulo}
            </a>
          ))}
          <div className="topbar__accoes">
            <Botao variante="secundario" onClick={() => navegar('/entrar')}>
              Entrar
            </Botao>
            <Botao onClick={() => navegar('/registo')}>Criar conta</Botao>
          </div>
        </nav>
      </div>
    </header>
  )
}