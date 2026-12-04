// src/componentes/Carrossel.tsx
import { useEffect, useState } from 'react'
import '../estilos/componentes/Carrossel.css'

export interface Slide {
  id: number
  titulo: string
  texto: string
}

interface PropriedadesCarrossel {
  slides: Slide[]
  intervaloMs?: number
}

export default function Carrossel({ slides, intervaloMs = 5000 }: PropriedadesCarrossel) {
  const [indice, setIndice] = useState(0)
  const [pausado, setPausado] = useState(false)

  useEffect(() => {
    const temporizador = pausado
      ? undefined
      : setInterval(() => setIndice((i) => (i + 1) % slides.length), intervaloMs)
    return () => clearInterval(temporizador)
  }, [pausado, slides.length, intervaloMs])

  const anterior = () => setIndice((indice - 1 + slides.length) % slides.length)
  const seguinte = () => setIndice((indice + 1) % slides.length)

  return (
    <section
      className="carrossel"
      aria-roledescription="carrossel"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      <div
        className="carrossel__faixa"
        style={{ transform: `translateX(-${indice * 100}%)` }}
      >
        {slides.map((slide) => (
          <article key={slide.id} className="carrossel__slide">
            <h1 className="carrossel__titulo">{slide.titulo}</h1>
            <p className="carrossel__texto">{slide.texto}</p>
          </article>
        ))}
      </div>

      <button className="carrossel__seta carrossel__seta--anterior" aria-label="Anterior" onClick={anterior}>
        ‹
      </button>
      <button className="carrossel__seta carrossel__seta--seguinte" aria-label="Seguinte" onClick={seguinte}>
        ›
      </button>

      <div className="carrossel__pontos">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            aria-label={`Ir para o slide ${i + 1}`}
            className={`carrossel__ponto ${i === indice ? 'carrossel__ponto--activo' : ''}`}
            onClick={() => setIndice(i)}
          />
        ))}
      </div>
    </section>
  )
}