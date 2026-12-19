import { useState } from 'react'
import { CheckCircle } from 'lucide-react'
import { useCartStore } from '../store/cartStore'

const STEPS = ['Identificação', 'Endereço', 'Entrega', 'Pagamento', 'Revisão']

function formatPrice(price: number) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function CheckoutPage() {
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const { items, subtotal, clearCart } = useCartStore()
  const sub = subtotal()

  function next() {
    if (step < STEPS.length - 1) setStep(step + 1)
    else {
      clearCart()
      setDone(true)
    }
  }

  if (done) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <CheckCircle size={64} className="text-green-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Pedido realizado!</h2>
        <p className="text-gray-500 mb-6">Você receberá um e-mail de confirmação em breve.</p>
        <a href="/" className="btn-primary">Voltar para a loja</a>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-10 overflow-x-auto">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-shrink-0">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                i < step ? 'bg-green-600 text-white' :
                i === step ? 'bg-green-700 text-white ring-2 ring-green-300' :
                'bg-gray-200 text-gray-500'
              }`}
            >
              {i < step ? '✓' : i + 1}
            </div>
            <span className={`text-sm font-medium ${i === step ? 'text-green-700' : 'text-gray-500'}`}>{s}</span>
            {i < STEPS.length - 1 && <div className="w-6 h-px bg-gray-300" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form area */}
        <div className="lg:col-span-2 card p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">{STEPS[step]}</h2>

          {step === 0 && (
            <div className="space-y-4">
              <input className="input" placeholder="CPF" />
              <input className="input" placeholder="Nome completo" />
              <input className="input" type="email" placeholder="E-mail" />
              <input className="input" type="tel" placeholder="Telefone" />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <input className="input" placeholder="CEP" maxLength={9} />
              <input className="input" placeholder="Rua" />
              <div className="grid grid-cols-2 gap-4">
                <input className="input" placeholder="Número" />
                <input className="input" placeholder="Complemento" />
              </div>
              <input className="input" placeholder="Bairro" />
              <div className="grid grid-cols-2 gap-4">
                <input className="input" placeholder="Cidade" />
                <input className="input" placeholder="Estado" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              {[
                { label: 'Correios PAC', desc: '5–8 dias úteis', price: 'R$ 18,90' },
                { label: 'Correios SEDEX', desc: '1–3 dias úteis', price: 'R$ 32,50' },
                { label: 'Transportadora', desc: '3–5 dias úteis', price: 'R$ 22,00' },
                sub >= 199 ? { label: 'Frete grátis', desc: 'Sua compra se qualifica!', price: 'Grátis' } : null,
              ].filter(Boolean).map((opt) => (
                <label key={opt!.label} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-green-500 transition-colors">
                  <input type="radio" name="frete" className="accent-green-600" defaultChecked={opt!.price === 'Grátis'} />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{opt!.label}</p>
                    <p className="text-sm text-gray-500">{opt!.desc}</p>
                  </div>
                  <span className={`font-semibold ${opt!.price === 'Grátis' ? 'text-green-700' : 'text-gray-900'}`}>{opt!.price}</span>
                </label>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              {[
                { label: 'PIX', emoji: '🟢', desc: '5% de desconto + aprovação imediata' },
                { label: 'Cartão de crédito', emoji: '💳', desc: 'Em até 12x sem juros' },
                { label: 'Boleto bancário', emoji: '📄', desc: 'Vence em 3 dias úteis' },
              ].map((opt) => (
                <label key={opt.label} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-green-500 transition-colors">
                  <input type="radio" name="pagamento" className="accent-green-600" defaultChecked={opt.label === 'PIX'} />
                  <span className="text-xl">{opt.emoji}</span>
                  <div>
                    <p className="font-medium text-gray-900">{opt.label}</p>
                    <p className="text-sm text-gray-500">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          )}

          {step === 4 && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Resumo do pedido</h3>
              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-700">{item.name} × {item.quantity}</span>
                    <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>{formatPrice(sub)}</span>
              </div>
            </div>
          )}

          <button onClick={next} className="btn-primary w-full mt-8 flex items-center justify-center gap-2">
            {step < STEPS.length - 1 ? 'Continuar' : '🟢 Finalizar compra'}
          </button>
        </div>

        {/* Order summary sidebar */}
        <div className="card p-5 h-fit">
          <h3 className="font-semibold text-gray-900 mb-4">Seu pedido</h3>
          <div className="space-y-3 text-sm">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span className="text-gray-600 truncate mr-2">{item.name} ×{item.quantity}</span>
                <span className="font-medium flex-shrink-0">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between font-bold">
            <span>Total</span>
            <span>{formatPrice(sub)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
