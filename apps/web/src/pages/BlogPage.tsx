import { Link } from 'react-router-dom'

const POSTS = [
  { slug: 'guia-magnesio', title: 'Guia completo sobre Magnésio', category: 'Minerais', date: '10/12/2026', summary: 'Conheça as diferentes formas de magnésio, suas funções no organismo e quais produtos contêm esse mineral.' },
  { slug: 'vitamina-d-sol', title: 'Vitamina D: por que a suplementação é tão comum?', category: 'Vitaminas', date: '05/12/2026', summary: 'Entenda o papel da vitamina D no organismo e por que muitas pessoas optam pela suplementação.' },
  { slug: 'omega3-funcoes', title: 'Ômega 3: funções e fontes alimentares', category: 'Nutrição', date: '28/11/2026', summary: 'Saiba o que a ciência diz sobre os ácidos graxos EPA e DHA e quais alimentos são fontes naturais.' },
  { slug: 'habitos-saudaveis', title: '5 hábitos que complementam a suplementação', category: 'Bem-estar', date: '20/11/2026', summary: 'Hidratação, sono de qualidade e alimentação equilibrada fazem toda a diferença nos resultados.' },
]

const CATEGORIES = ['Todos', 'Vitaminas', 'Minerais', 'Nutrição', 'Bem-estar', 'Hábitos saudáveis']

export default function BlogPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Blog newProjeto</h1>
      <p className="text-gray-500 mb-8">Conteúdo informativo sobre suplementação, nutrição e bem-estar.</p>

      <div className="flex gap-2 overflow-x-auto pb-2 mb-8">
        {CATEGORIES.map((cat) => (
          <button key={cat} className="whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-green-100 hover:text-green-800 transition-colors">
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {POSTS.map((post) => (
          <Link key={post.slug} to={`/blog/${post.slug}`} className="card p-6 group">
            <div className="bg-green-50 rounded-lg h-32 flex items-center justify-center text-5xl mb-4">📰</div>
            <span className="badge bg-green-100 text-green-700 mb-2">{post.category}</span>
            <h2 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors mb-2">
              {post.title}
            </h2>
            <p className="text-sm text-gray-600 mb-3">{post.summary}</p>
            <p className="text-xs text-gray-400">{post.date}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
