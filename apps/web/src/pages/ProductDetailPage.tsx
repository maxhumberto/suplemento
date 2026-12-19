import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, Zap, Minus, Plus, Star } from 'lucide-react'
import { useCartStore } from '../store/cartStore'

const PRODUCT_DB: Record<string, {
  id: string; slug: string; name: string; price: number; originalPrice: number | null;
  rating: number; reviews: number; image: string; category: string;
  description: string; composition: string; howToUse: string; warnings: string;
}> = {
  'articvitta-premium': {
    id: '1', slug: 'articvitta-premium', name: 'ArticVitta Premium',
    price: 499.97, originalPrice: 699.97, rating: 4.8, reviews: 127,
    image: '💊', category: 'Saúde articular',
    description: 'Fórmula avançada com ingredientes que contribuem para a saúde das articulações. Composição desenvolvida com ingredientes de alta qualidade e procedência.',
    composition: 'Colágeno Tipo II não desnaturado (UC-II®), Extrato de Boswellia serrata, Extrato de Cúrcuma longa, Piperina.',
    howToUse: 'Consumir 1 cápsula ao dia, preferencialmente em jejum, com um copo de água.',
    warnings: 'Não é um medicamento. Não substitui tratamento médico. Consulte um profissional de saúde antes de usar. Manter fora do alcance de crianças.',
  },
  'omega3-ultra': {
    id: '2', slug: 'omega3-ultra', name: 'Ômega 3 Ultra',
    price: 149.90, originalPrice: 199.90, rating: 4.9, reviews: 203,
    image: '🐟', category: 'Ômega 3',
    description: 'Óleo de peixe de alta pureza com elevada concentração de EPA e DHA. Livre de metais pesados.',
    composition: 'Óleo de peixe concentrado (EPA 180mg, DHA 120mg por cápsula), Vitamina E (antioxidante).',
    howToUse: 'Consumir 2 cápsulas ao dia, às refeições, com água.',
    warnings: 'Não é um medicamento. Consulte um profissional de saúde antes de usar em caso de uso de anticoagulantes.',
  },
}

const TABS = ['Descrição', 'Composição', 'Como consumir', 'Advertências', 'Avaliações', 'Entrega']

function formatPrice(price: number) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? PRODUCT_DB[slug] : null
  const addItem = useCartStore((s) => s.addItem)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('Descrição')
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-2xl text-gray-400 mb-4">Produto não encontrado</p>
        <Link to="/produtos" className="btn-primary">Ver todos os produtos</Link>
      </div>
    )
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product!.id,
        slug: product!.slug,
        name: product!.name,
        price: product!.price,
        originalPrice: product!.originalPrice ?? undefined,
        image: product!.image,
      })
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-green-700">Início</Link>
        {' / '}
        <Link to="/produtos" className="hover:text-green-700">Produtos</Link>
        {' / '}
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image */}
        <div className="bg-gray-50 rounded-2xl flex items-center justify-center h-80 lg:h-auto text-8xl">
          {product.image}
        </div>

        {/* Info */}
        <div>
          <span className="text-sm text-green-700 font-medium">{product.category}</span>
          <h1 className="text-3xl font-bold text-gray-900 mt-1 mb-3">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={18}
                className={i < Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
              />
            ))}
            <span className="text-sm text-gray-600">{product.rating} ({product.reviews} avaliações)</span>
          </div>

          <div className="flex items-end gap-3 mb-6">
            <span className="text-3xl font-bold text-gray-900">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-gray-400 line-through mb-0.5">{formatPrice(product.originalPrice)}</span>
                <span className="badge bg-red-100 text-red-700 text-sm font-bold mb-0.5">{discount}% OFF</span>
              </>
            )}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-gray-700">Quantidade:</span>
            <div className="flex items-center gap-2 border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 hover:bg-gray-100 rounded-l-lg transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 hover:bg-gray-100 rounded-r-lg transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button onClick={handleAddToCart} className="btn-secondary flex items-center justify-center gap-2 flex-1">
              <ShoppingCart size={18} />
              {added ? 'Adicionado! ✓' : 'Adicionar ao carrinho'}
            </button>
            <Link to="/checkout" className="btn-primary flex items-center justify-center gap-2 flex-1">
              <Zap size={18} />
              Comprar agora
            </Link>
          </div>

          <div className="flex gap-6 text-sm text-gray-500">
            <span>🚚 Frete a calcular no checkout</span>
            <span>🔒 Pagamento seguro</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12">
        <div className="flex gap-1 border-b border-gray-200 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-green-600 text-green-700'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="py-6 text-gray-700 leading-relaxed">
          {activeTab === 'Descrição' && <p>{product.description}</p>}
          {activeTab === 'Composição' && <p>{product.composition}</p>}
          {activeTab === 'Como consumir' && <p>{product.howToUse}</p>}
          {activeTab === 'Advertências' && (
            <div>
              <p className="text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-4">
                ⚠️ {product.warnings}
              </p>
              <p className="mt-4 text-sm text-gray-500">
                Este produto é um suplemento alimentar. Suplementos alimentares não são medicamentos e não substituem
                uma alimentação equilibrada e hábitos de vida saudáveis. Consulte sempre um médico ou nutricionista.
                Alegações em conformidade com a RDC 243/2018 — ANVISA.
              </p>
            </div>
          )}
          {activeTab === 'Avaliações' && (
            <p className="text-gray-500 italic">Carregando avaliações...</p>
          )}
          {activeTab === 'Entrega' && (
            <p>Informe seu CEP no checkout para calcular o prazo e valor do frete. Frete grátis em compras acima de R$ 199.</p>
          )}
        </div>
      </div>
    </div>
  )
}
