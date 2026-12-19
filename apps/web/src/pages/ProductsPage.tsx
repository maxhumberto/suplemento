import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'

const ALL_CATEGORIES = [
  'Todos', 'Vitaminas', 'Minerais', 'Ômega 3', 'Magnésio', 'Colágeno',
  'Saúde articular', 'Bem-estar', 'Sono', 'Energia', 'Kits', 'Mais vendidos', 'Ofertas',
]

const MOCK_PRODUCTS = [
  { id: '1', slug: 'articvitta-premium', name: 'ArticVitta Premium', category: 'Saúde articular', price: 499.97, originalPrice: 699.97, rating: 4.8, reviews: 127, image: '💊', badge: 'Mais vendido' },
  { id: '2', slug: 'omega3-ultra', name: 'Ômega 3 Ultra', category: 'Ômega 3', price: 149.90, originalPrice: 199.90, rating: 4.9, reviews: 203, image: '🐟', badge: 'Oferta' },
  { id: '3', slug: 'magnesio-bisglicinato', name: 'Magnésio Bisglicinato', category: 'Magnésio', price: 89.90, originalPrice: null, rating: 4.7, reviews: 89, image: '⚡', badge: null },
  { id: '4', slug: 'vitamina-d3-k2', name: 'Vitamina D3 + K2', category: 'Vitaminas', price: 119.90, originalPrice: 159.90, rating: 4.8, reviews: 156, image: '☀️', badge: 'Oferta' },
  { id: '5', slug: 'colageno-hidrolisado', name: 'Colágeno Hidrolisado', category: 'Colágeno', price: 79.90, originalPrice: null, rating: 4.6, reviews: 71, image: '✨', badge: 'Lançamento' },
  { id: '6', slug: 'vitamina-c-1000', name: 'Vitamina C 1000mg', category: 'Vitaminas', price: 59.90, originalPrice: 79.90, rating: 4.7, reviews: 234, image: '🍊', badge: 'Oferta' },
  { id: '7', slug: 'kit-bem-estar', name: 'Kit Bem-Estar Completo', category: 'Kits', price: 299.90, originalPrice: 399.90, rating: 4.9, reviews: 45, image: '🎁', badge: 'Kit' },
  { id: '8', slug: 'melatonina-sono', name: 'Melatonina + Passiflora', category: 'Sono', price: 69.90, originalPrice: null, rating: 4.8, reviews: 112, image: '🌙', badge: null },
]

function formatPrice(price: number) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function ProductsPage() {
  const [category, setCategory] = useState('Todos')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [priceMax, setPriceMax] = useState(1000)
  const [sortBy, setSortBy] = useState('relevancia')

  const filtered = MOCK_PRODUCTS
    .filter((p) => category === 'Todos' || p.category === category)
    .filter((p) => p.price <= priceMax)
    .sort((a, b) => {
      if (sortBy === 'menor-preco') return a.price - b.price
      if (sortBy === 'maior-preco') return b.price - a.price
      if (sortBy === 'avaliacao') return b.rating - a.rating
      return 0
    })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Produtos</h1>
        <button
          onClick={() => setFiltersOpen(!filtersOpen)}
          className="flex items-center gap-2 text-sm font-medium text-gray-600 border border-gray-300 px-4 py-2 rounded-lg hover:border-green-500 transition-colors"
        >
          <SlidersHorizontal size={16} />
          Filtros
        </button>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
        {ALL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              category === cat
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filters panel */}
      {filtersOpen && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Filtros</h3>
            <button onClick={() => setFiltersOpen(false)}>
              <X size={18} className="text-gray-500" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preço máximo: {formatPrice(priceMax)}
              </label>
              <input
                type="range"
                min={0}
                max={1000}
                step={10}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
                className="w-full accent-green-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ordenar por</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input"
              >
                <option value="relevancia">Relevância</option>
                <option value="menor-preco">Menor preço</option>
                <option value="maior-preco">Maior preço</option>
                <option value="avaliacao">Melhor avaliação</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Results count */}
      <p className="text-sm text-gray-500 mb-4">{filtered.length} produto{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}</p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <Link key={p.id} to={`/produtos/${p.slug}`} className="card p-4 group">
            <div className="relative">
              <div className="bg-gray-50 rounded-lg h-40 flex items-center justify-center text-5xl mb-4">
                {p.image}
              </div>
              {p.badge && (
                <span className={`absolute top-2 left-2 badge text-xs font-semibold ${
                  p.badge === 'Oferta' ? 'bg-red-100 text-red-700' :
                  p.badge === 'Lançamento' ? 'bg-blue-100 text-blue-700' :
                  p.badge === 'Kit' ? 'bg-purple-100 text-purple-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {p.badge}
                </span>
              )}
            </div>
            <span className="text-xs text-gray-400">{p.category}</span>
            <h3 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors mb-1 mt-0.5">
              {p.name}
            </h3>
            <div className="flex items-center gap-1 mb-2">
              <span className="text-yellow-400 text-xs">★</span>
              <span className="text-xs text-gray-500">{p.rating} ({p.reviews})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900">{formatPrice(p.price)}</span>
              {p.originalPrice && (
                <span className="text-xs text-gray-400 line-through">{formatPrice(p.originalPrice)}</span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
