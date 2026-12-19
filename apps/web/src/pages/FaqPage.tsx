import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const FAQS = [
  { q: 'Os produtos têm registro na ANVISA?', a: 'Sim. Todos os nossos suplementos são comercializados em conformidade com a legislação vigente e as normas da ANVISA (RDC 243/2018).' },
  { q: 'Suplementos substituem medicamentos?', a: 'Não. Suplementos alimentares não são medicamentos e não substituem tratamento médico. Consulte sempre um médico ou nutricionista antes de iniciar qualquer suplementação.' },
  { q: 'Qual o prazo de entrega?', a: 'PAC: 5–8 dias úteis. SEDEX: 1–3 dias úteis. Frete grátis em compras acima de R$ 199.' },
  { q: 'Posso trocar ou devolver um produto?', a: 'Sim. Você tem até 7 dias após o recebimento para solicitar troca ou devolução, conforme o Código de Defesa do Consumidor.' },
  { q: 'Como faço para acompanhar meu pedido?', a: 'Acesse "Minha conta" > "Meus pedidos" para ver o status e rastreamento do seu pedido.' },
  { q: 'Quais formas de pagamento são aceitas?', a: 'PIX (5% de desconto), cartão de crédito (até 12x sem juros) e boleto bancário.' },
  { q: 'Meus dados estão seguros?', a: 'Sim. Coletamos apenas os dados necessários para processar seu pedido e seguimos a Lei Geral de Proteção de Dados (LGPD).' },
]

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Perguntas frequentes</h1>
      <p className="text-gray-500 mb-10">Tire suas principais dúvidas sobre nossos produtos e serviços.</p>
      <div className="space-y-3">
        {FAQS.map((faq, i) => (
          <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
            >
              {faq.q}
              {open === i ? <Minus size={18} className="flex-shrink-0 text-green-600" /> : <Plus size={18} className="flex-shrink-0 text-gray-400" />}
            </button>
            {open === i && (
              <div className="px-5 pb-5 text-sm text-gray-700 leading-relaxed">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
