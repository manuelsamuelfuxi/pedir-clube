// src/paginas/inicio/Inicio.tsx
import Topbar from '../../componentes/Topbar'
import Carrossel from '../../componentes/Carrossel'
import Secao from '../../componentes/Secao'
import Faq from '../../componentes/Faq'
import Rodape from '../../componentes/Rodape'
import { slides, beneficios, passos, perguntas } from './dadosInicio'
import '../../estilos/inicio/Inicio.css'

export default function Inicio() {
  return (
    <>
      <Topbar />

      <main className="inicio">
        <Carrossel slides={slides} />

        <Secao
          id="sobre"
          titulo="O que é o Pedir Clube?"
          subtitulo="A plataforma que organiza o que hoje se faz por contactos e grupos de WhatsApp."
        >
          <div className="inicio__cartoes">
            {beneficios.map((beneficio) => (
              <article key={beneficio.titulo} className="inicio__cartao">
                <span className="inicio__icone">{beneficio.icone}</span>
                <h3 className="inicio__cartao-titulo">{beneficio.titulo}</h3>
                <p className="inicio__cartao-texto">{beneficio.texto}</p>
              </article>
            ))}
          </div>
        </Secao>

        <Secao id="como-funciona" titulo="Como funciona" subtitulo="Em quatro passos, do registo ao apito inicial.">
          <ol className="inicio__passos">
            {passos.map((passo) => (
              <li key={passo.titulo} className="inicio__passo">
                <div>
                  <strong>{passo.titulo}</strong>
                  <p className="inicio__passo-texto">{passo.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </Secao>

        <Secao id="faq" titulo="Perguntas frequentes">
          <Faq itens={perguntas} />
        </Secao>
      </main>

      <Rodape />
    </>
  )
}