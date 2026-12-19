import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Truck, Star, RefreshCw } from 'lucide-react'

const CATEGORIES = [
  { label: 'Vitaminas', emoji: '💊', slug: 'vitaminas' },
  { label: 'Minerais', emoji: '🧪', slug: 'minerais' },
  { label: 'Ômega 3', emoji: '🐟', slug: 'omega3' },
  { label: 'Magnésio', emoji: '⚡', slug: 'magnesio' },
  { label: 'Colágeno', emoji: '✨', slug: 'colageno' },
  { label: 'Articular', emoji: '🦴', slug: 'articular' },
  { label: 'Bem-estar', emoji: '💚', slug: 'bem-estar' },
  { label: 'Sono', emoji: '🌙', slug: 'sono' },
  { label: 'Energia', emoji: '🔋', slug: 'energia' },
  { label: 'Kits', emoji: '🎁', slug: 'kits' },
]

const FEATURED_PRODUCTS = [
  { id: '1', slug: 'articvitta-premium', name: 'ArticVitta Premium', price: 499.97, originalPrice: 699.97, rating: 4.8, reviews: 127, image: '💊' },
  { id: '2', slug: 'omega3-ultra', name: 'Ômega 3 Ultra', price: 149.90, originalPrice: 199.90, rating: 4.9, reviews: 203, image: '🐟' },
  { id: '3', slug: 'magnesio-bisglicinato', name: 'Magnésio Bisglicinato', price: 89.90, originalPrice: null, rating: 4.7, reviews: 89, image: '⚡' },
  { id: '4', slug: 'vitamina-d3-k2', name: 'Vitamina D3 + K2', price: 119.90, originalPrice: 159.90, rating: 4.8, reviews: 156, image: '☀️' },
]

const TRUST_BADGES = [
  { icon: <Truck size={28} className="text-green-600" />, title: 'Frete grátis', desc: 'em compras acima de R$ 199' },
  { icon: <Shield size={28} className="text-green-600" />, title: 'Compra segura', desc: 'pagamento 100% protegido' },
  { icon: <Star size={28} className="text-green-600" />, title: 'Produtos certificados', desc: 'registro ANVISA' },
  { icon: <RefreshCw size={28} className="text-green-600" />, title: 'Troca fácil', desc: 'até 30 dias' },
]

function formatPrice(price: number) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function discountPercent(original: number, current: number) {
  return Math.round((1 - current / original) * 100)
}

export default function HomePage() {
  return (
    <div>
      {/* Hero banner */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="badge bg-green-100 text-green-800 mb-4">🌿 Lançamentos 2026</span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Cuide da sua saúde<br />
            <span className="text-green-700">todos os dias.</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Suplementos selecionados para complementar sua rotina de bem-estar.
            Produtos com ingredientes de qualidade e registro ANVISA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/produtos" className="btn-primary flex items-center justify-center gap-2">
              Conheça nossos produtos <ArrowRight size={18} />
            </Link>
            <Link to="/encontre-seu-suplemento" className="btn-secondary">
              Encontre seu suplemento
            </Link>
          </div>
        </div>
      </section>

      {/* Secondary banners */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Ofertas', color: 'bg-red-50 border-red-200 text-red-800', to: '/produtos?oferta=true', emoji: '🔥' },
            { label: 'Kits', color: 'bg-purple-50 border-purple-200 text-purple-800', to: '/produtos?categoria=kits', emoji: '🎁' },
            { label: 'Lançamentos', color: 'bg-blue-50 border-blue-200 text-blue-800', to: '/produtos?lancamento=true', emoji: '🆕' },
            { label: 'Mais vendidos', color: 'bg-yellow-50 border-yellow-200 text-yellow-800', to: '/produtos?ordenar=mais-vendidos', emoji: '⭐' },
          ].map((b) => (
            <Link
              key={b.label}
              to={b.to}
              className={`${b.color} border rounded-xl p-4 text-center font-semibold hover:shadow-md transition-shadow`}
            >
              <div className="text-2xl mb-1">{b.emoji}</div>
              {b.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TRUST_BADGES.map((b) => (
              <div key={b.title} className="flex items-center gap-3">
                {b.icon}
                <div>
                  <p className="font-semibold text-sm text-gray-900">{b.title}</p>
                  <p className="text-xs text-gray-500">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Categorias</h2>
        <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/produtos?categoria=${cat.slug}`}
              className="flex flex-col items-center gap-2 p-3 rounded-xl border border-gray-200 hover:border-green-400 hover:bg-green-50 transition-colors text-center"
            >
              <span className="text-2xl">{cat.emoji}</span>
              <span className="text-xs font-medium text-gray-700">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Mais vendidos</h2>
          <Link to="/produtos?ordenar=mais-vendidos" className="text-green-700 font-medium hover:underline flex items-center gap-1">
            Ver todos <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_PRODUCTS.map((p) => (
            <Link key={p.id} to={`/produtos/${p.slug}`} className="card p-4 group">
              <div className="bg-gray-50 rounded-lg h-40 flex items-center justify-center text-5xl mb-4">
                {p.image}
              </div>
              <h3 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors mb-1">
                {p.name}
              </h3>
              <div className="flex items-center gap-1 mb-2">
                <span className="text-yellow-400 text-sm">★</span>
                <span className="text-sm text-gray-600">{p.rating} ({p.reviews})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-gray-900">{formatPrice(p.price)}</span>
                {p.originalPrice && (
                  <>
                    <span className="text-sm text-gray-400 line-through">{formatPrice(p.originalPrice)}</span>
                    <span className="badge bg-red-100 text-red-700">
                      -{discountPercent(p.originalPrice, p.price)}%
                    </span>
                  </>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quiz CTA */}
      <section className="bg-green-700 py-16 px-4">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Não sabe por onde começar?</h2>
          <p className="text-green-100 mb-8">
            Responda algumas perguntas e descubra quais produtos podem ser relevantes para o que você busca.
          </p>
          <Link to="/encontre-seu-suplemento" className="bg-white text-green-700 font-semibold px-8 py-3 rounded-lg hover:bg-green-50 transition-colors inline-flex items-center gap-2">
            Encontre seu suplemento <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}
