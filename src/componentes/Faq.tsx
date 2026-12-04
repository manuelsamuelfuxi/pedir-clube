// src/componentes/Faq.tsx
import '../estilos/componentes/Faq.css'

export interface ItemFaq {
  pergunta: string
  resposta: string
}

interface PropriedadesFaq {
  itens: ItemFaq[]
}

export default function Faq({ itens }: PropriedadesFaq) {
  return (
    <div className="faq">
      {itens.map((item) => (
        <details key={item.pergunta} className="faq__item">
          <summary className="faq__pergunta">{item.pergunta}</summary>
          <p className="faq__resposta">{item.resposta}</p>
        </details>
      ))}
    </div>
  )
}