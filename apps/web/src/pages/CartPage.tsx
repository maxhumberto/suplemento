import { Link } from 'react-router-dom'
import { Trash2, Minus, Plus, ArrowRight } from 'lucide-react'
import { useCartStore } from '../store/cartStore'

const FREE_SHIPPING_THRESHOLD = 199

function formatPrice(price: number) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, savings } = useCartStore()
  const sub = subtotal()
  const saved = savings()
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - sub)
  const progressPct = Math.min(100, (sub / FREE_SHIPPING_THRESHOLD) * 100)

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Seu carrinho está vazio</h2>
        <p className="text-gray-500 mb-8">Adicione produtos para continuar suas compras.</p>
        <Link to="/produtos" className="btn-primary">Ver produtos</Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Seu carrinho</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {/* Free shipping bar */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            {remaining > 0 ? (
              <>
                <p className="text-sm text-green-800 font-medium mb-2">
                  🚚 Falta <strong>{formatPrice(remaining)}</strong> para ganhar frete grátis
                </p>
                <div className="bg-green-100 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </>
            ) : (
              <p className="text-sm text-green-800 font-semibold">🎉 Você ganhou frete grátis!</p>
            )}
          </div>

          {items.map((item) => (
            <div key={item.id} className="card p-4 flex gap-4">
              <div className="bg-gray-50 rounded-lg w-20 h-20 flex items-center justify-center text-3xl flex-shrink-0">
                {item.image}
              </div>
              <div className="flex-1">
                <Link to={`/produtos/${item.slug}`} className="font-semibold text-gray-900 hover:text-green-700">
                  {item.name}
                </Link>
                <p className="text-sm text-gray-500 mt-0.5">{formatPrice(item.price)} cada</p>
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center gap-1 border border-gray-300 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1.5 hover:bg-gray-100 rounded-l-lg"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1.5 hover:bg-gray-100 rounded-r-lg"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div>
          <div className="card p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Resumo</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{formatPrice(sub)}</span>
              </div>
              {saved > 0 && (
                <div className="flex justify-between text-green-700">
                  <span>Economia</span>
                  <span className="font-semibold">- {formatPrice(saved)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Frete</span>
                <span className={remaining === 0 ? 'text-green-700 font-semibold' : 'text-gray-500'}>
                  {remaining === 0 ? 'Grátis' : 'Calcular no checkout'}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between">
                <span className="font-bold text-gray-900">Total</span>
                <span className="font-bold text-xl text-gray-900">{formatPrice(sub)}</span>
              </div>
            </div>

            {saved > 0 && (
              <div className="bg-green-50 text-green-800 text-sm rounded-lg p-3 mt-4 font-medium">
                💰 Você economizou {formatPrice(saved)} nessa compra!
              </div>
            )}

            <Link to="/checkout" className="btn-primary w-full mt-4 flex items-center justify-center gap-2">
              Ir para o checkout <ArrowRight size={18} />
            </Link>
            <Link to="/produtos" className="block text-center text-sm text-gray-500 hover:text-green-700 mt-3">
              Continuar comprando
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
