import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <div className="text-6xl mb-4">🌿</div>
      <h1 className="text-4xl font-bold text-gray-900 mb-3">404</h1>
      <p className="text-gray-500 mb-8">Página não encontrada.</p>
      <Link to="/" className="btn-primary">Voltar para a home</Link>
    </div>
  )
}
