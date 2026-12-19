import { useParams, Link } from 'react-router-dom'

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-green-700">Início</Link> / <Link to="/blog" className="hover:text-green-700">Blog</Link> / <span className="text-gray-900">{slug}</span>
      </nav>
      <div className="bg-green-50 rounded-2xl h-56 flex items-center justify-center text-7xl mb-8">📰</div>
      <span className="badge bg-green-100 text-green-700 mb-3">Artigo</span>
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Título do artigo</h1>
      <p className="text-gray-500 text-sm mb-8">Publicado em 10/12/2026</p>
      <div className="prose max-w-none text-gray-700 leading-relaxed">
        <p>Conteúdo do artigo será carregado da API. Este é um placeholder para a estrutura da página de artigo do blog.</p>
        <p className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-sm">
          ⚠️ As informações deste blog têm caráter informativo e educacional. Não constituem diagnóstico, prescrição ou tratamento médico. Consulte sempre um profissional de saúde.
        </p>
      </div>
    </div>
  )
}
