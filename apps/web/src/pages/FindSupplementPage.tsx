import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowLeft } from 'lucide-react'

const STEPS = [
  {
    question: 'O que você está procurando?',
    key: 'objetivo',
    options: ['Vitaminas', 'Minerais', 'Bem-estar', 'Sono', 'Energia', 'Saúde articular', 'Complementação nutricional'],
    multiple: true,
  },
  {
    question: 'Qual sua faixa etária?',
    key: 'idade',
    options: ['18–30 anos', '31–40 anos', '41–50 anos', '51+ anos'],
    multiple: false,
  },
  {
    question: 'Qual formato você prefere?',
    key: 'formato',
    options: ['Cápsulas', 'Pó', 'Líquido', 'Sem preferência'],
    multiple: false,
  },
]

const RECOMMENDATIONS = [
  { slug: 'articvitta-premium', name: 'ArticVitta Premium', image: '💊', category: 'Saúde articular', price: 499.97 },
  { slug: 'magnesio-bisglicinato', name: 'Magnésio Bisglicinato', image: '⚡', category: 'Minerais / Sono', price: 89.90 },
  { slug: 'vitamina-d3-k2', name: 'Vitamina D3 + K2', image: '☀️', category: 'Vitaminas', price: 119.90 },
  { slug: 'omega3-ultra', name: 'Ômega 3 Ultra', image: '🐟', category: 'Bem-estar', price: 149.90 },
]

function formatPrice(price: number) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function FindSupplementPage() {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const [finished, setFinished] = useState(false)

  const step = STEPS[current]

  function toggleOption(opt: string) {
    if (step.multiple) {
      const prev = (answers[step.key] as string[]) ?? []
      const next = prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]
      setAnswers({ ...answers, [step.key]: next })
    } else {
      setAnswers({ ...answers, [step.key]: opt })
    }
  }

  function isSelected(opt: string) {
    const val = answers[step.key]
    if (Array.isArray(val)) return val.includes(opt)
    return val === opt
  }

  function canContinue() {
    const val = answers[step.key]
    if (!val) return false
    if (Array.isArray(val)) return val.length > 0
    return true
  }

  function next() {
    if (current < STEPS.length - 1) setCurrent(current + 1)
    else setFinished(true)
  }

  if (finished) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Produtos que podem ser relevantes para você</h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Baseado nas suas respostas, selecionamos alguns produtos do nosso catálogo. Esta é uma sugestão informativa — para orientação personalizada, consulte um médico ou nutricionista.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {RECOMMENDATIONS.map((p) => (
            <Link key={p.slug} to={`/produtos/${p.slug}`} className="card p-4 group text-center">
              <div className="text-5xl mb-3">{p.image}</div>
              <p className="text-xs text-gray-400 mb-1">{p.category}</p>
              <h3 className="font-semibold text-gray-900 group-hover:text-green-700 mb-2">{p.name}</h3>
              <p className="font-bold text-green-700">{formatPrice(p.price)}</p>
            </Link>
          ))}
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-800">
          ⚠️ <strong>Importante:</strong> Suplementos alimentares não são medicamentos e não substituem tratamento médico. As sugestões acima são informativas e não constituem prescrição ou diagnóstico. Consulte sempre um médico ou nutricionista. Alegações em conformidade com a RDC 243/2018 — ANVISA.
        </div>

        <div className="text-center mt-8">
          <button onClick={() => { setCurrent(0); setAnswers({}); setFinished(false) }} className="btn-secondary mr-4">
            Refazer quiz
          </button>
          <Link to="/produtos" className="btn-primary">Ver todos os produtos</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Progress */}
      <div className="flex gap-2 mb-10">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={`flex-1 h-1.5 rounded-full transition-colors ${i <= current ? 'bg-green-600' : 'bg-gray-200'}`}
          />
        ))}
      </div>

      <p className="text-sm text-gray-500 mb-2">Passo {current + 1} de {STEPS.length}</p>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{step.question}</h1>
      {step.multiple && <p className="text-sm text-gray-400 mb-4">Selecione quantas opções quiser.</p>}

      <div className="grid grid-cols-2 gap-3 mb-10">
        {step.options.map((opt) => (
          <button
            key={opt}
            onClick={() => toggleOption(opt)}
            className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${
              isSelected(opt)
                ? 'border-green-600 bg-green-50 text-green-800'
                : 'border-gray-200 text-gray-700 hover:border-green-300'
            }`}
          >
            {isSelected(opt) && '✓ '}{opt}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        {current > 0 && (
          <button onClick={() => setCurrent(current - 1)} className="btn-secondary flex items-center gap-2">
            <ArrowLeft size={16} /> Voltar
          </button>
        )}
        <button onClick={next} disabled={!canContinue()} className="btn-primary flex items-center gap-2 flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed">
          {current < STEPS.length - 1 ? 'Continuar' : 'Ver recomendações'} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
