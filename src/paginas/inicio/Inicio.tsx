// src/paginas/inicio/Inicio.tsx
import { useEffect, useState } from 'react'
import Topbar from '../../componentes/Topbar'
import Rodape from '../../componentes/Rodape'
import { slides, beneficios, passos, perguntas } from './dadosInicio'
import '../../estilos/inicio/Inicio.css'

export default function Inicio() {
  const [indice, setIndice] = useState(0)
  const [pausado, setPausado] = useState(false)

  // Avança o carrossel a cada 5 segundos, excepto com o rato por cima
  useEffect(() => {
    if (pausado) return
    const temporizador = setInterval(() => setIndice((i) => (i + 1) % slides.length), 5000)
    return () => clearInterval(temporizador)
  }, [pausado])

  // O resto da divisão faz o carrossel dar a volta nas duas direcções
  const mudarSlide = (passo: number) =>
    setIndice((i) => (i + passo + slides.length) % slides.length)

  return (
    <>
      <Topbar />

      <main className="inicio">
        <section
          className="carrossel"
          aria-roledescription="carrossel"
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
        >
          <div className="carrossel__faixa" style={{ transform: `translateX(-${indice * 100}%)` }}>
            {slides.map((slide) => (
              <article
                key={slide.id}
                className="carrossel__slide"
                style={{
                  backgroundImage: `linear-gradient(rgb(0 0 0 / 0.55), rgb(0 0 0 / 0.55)), url(${slide.imagem})`,
                }}
              >
                <h1 className="carrossel__titulo">{slide.titulo}</h1>
                <p className="carrossel__texto">{slide.texto}</p>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="carrossel__seta carrossel__seta--anterior"
            aria-label="Anterior"
            onClick={() => mudarSlide(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="carrossel__seta carrossel__seta--seguinte"
            aria-label="Seguinte"
            onClick={() => mudarSlide(1)}
          >
            ›
          </button>

          <div className="carrossel__pontos">
            {slides.map((slide, i) => (
              <button
                type="button"
                key={slide.id}
                aria-label={`Ir para o slide ${i + 1}`}
                className={`carrossel__ponto ${i === indice ? 'carrossel__ponto--activo' : ''}`}
                onClick={() => setIndice(i)}
              />
            ))}
          </div>
        </section>

        <section id="sobre" className="secao">
          <div className="secao__conteudo">
            <h2 className="secao__titulo">O que é o Pedir Clube?</h2>
            <p className="secao__subtitulo">
              A plataforma que organiza o que hoje se faz por contactos e grupos de WhatsApp.
            </p>

            <div className="inicio__cartoes">
              {beneficios.map((beneficio) => (
                <article key={beneficio.titulo} className="inicio__cartao">
                  <span className="inicio__icone">{beneficio.icone}</span>
                  <h3 className="inicio__cartao-titulo">{beneficio.titulo}</h3>
                  <p className="inicio__cartao-texto">{beneficio.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="como-funciona" className="secao">
          <div className="secao__conteudo">
            <h2 className="secao__titulo">Como funciona</h2>
            <p className="secao__subtitulo">Em quatro passos, do registo ao apito inicial.</p>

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
          </div>
        </section>

        <section id="faq" className="secao">
          <div className="secao__conteudo">
            <h2 className="secao__titulo">Perguntas frequentes</h2>

            <div className="faq">
              {perguntas.map((item) => (
                <details key={item.pergunta} className="faq__item">
                  <summary className="faq__pergunta">{item.pergunta}</summary>
                  <p className="faq__resposta">{item.resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Rodape />
    </>
  )
}