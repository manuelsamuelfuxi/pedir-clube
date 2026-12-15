// src/componentes/Rodape.tsx
import { Link } from 'react-router-dom'
import { ligacoesPrincipais } from '../rotas/ligacoes'
import '../estilos/componentes/Rodape.css'

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="rodape__conteudo">
        <Link to="/" className="rodape__logotipo">Pedir Clube</Link>
        <nav className="rodape__ligacoes">
          {ligacoesPrincipais.map((ligacao) => (
            <a key={ligacao.destino} href={ligacao.destino} className="rodape__ligacao">
              {ligacao.rotulo}
            </a>
          ))}
        </nav>
        <p className="rodape__direitos">
          © {new Date().getFullYear()} Pedir Clube. Encontra adversários. Marca o jogo. Entra em campo.
        </p>
      </div>
    </footer>
  )
}