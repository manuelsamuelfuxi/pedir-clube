// src/componentes/Topbar.tsx
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ligacoesPrincipais } from '../rotas/ligacoes'
import '../estilos/componentes/Topbar.css'
import logotipo from '../assets/imagens/logotipo.png'

export default function Topbar() {
  const [aberto, setAberto] = useState(false)
  const navegar = useNavigate()

  return (
    <header className="topbar">
      <div className="topbar__conteudo">
        <Link to="/" className="topbar__logotipo">
  <img src={logotipo} alt="Pedir Clube" className="topbar__imagem" />
</Link>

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
          
  <button type="button" className="botao botao--secundario" onClick={() => navegar('/entrar')}>
    Entrar
  </button>
  <button type="button" className="botao botao--primario" onClick={() => navegar('/registo')}>
    Criar conta
  </button>
          </div>
        </nav>
      </div>
    </header>
  )
}