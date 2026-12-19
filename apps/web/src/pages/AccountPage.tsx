import { Link } from 'react-router-dom'
import { Package, MapPin, Heart, Star, Bell, Award, RefreshCw } from 'lucide-react'
import { useAuthStore } from '../store/authStore'

const MENU = [
  { icon: <Package size={18} />, label: 'Meus pedidos', to: '/conta/pedidos' },
  { icon: <MapPin size={18} />, label: 'Endereços', to: '/conta' },
  { icon: <Heart size={18} />, label: 'Favoritos', to: '/conta' },
  { icon: <Star size={18} />, label: 'Avaliações', to: '/conta' },
  { icon: <Bell size={18} />, label: 'Notificações', to: '/conta' },
  { icon: <Award size={18} />, label: 'newProjeto+ (pontos)', to: '/conta' },
  { icon: <RefreshCw size={18} />, label: 'Assinaturas', to: '/conta' },
]

export default function AccountPage() {
  const { user, isAuthenticated, logout } = useAuthStore()

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="text-5xl mb-4">👤</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Minha conta</h1>
        <p className="text-gray-500 mb-8">Faça login para acessar seus pedidos, favoritos, pontos e muito mais.</p>
        <div className="space-y-3">
          <input className="input" type="email" placeholder="E-mail" />
          <input className="input" type="password" placeholder="Senha" />
          <button className="btn-primary w-full">Entrar</button>
        </div>
        <p className="text-sm text-gray-500 mt-4">
          Não tem conta? <Link to="/conta" className="text-green-700 font-medium hover:underline">Cadastrar</Link>
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-2xl">
          👤
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Olá, {user?.name}!</h1>
          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {MENU.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className="card p-4 flex items-center gap-3 hover:border-green-400 transition-colors"
          >
            <span className="text-green-600">{item.icon}</span>
            <span className="font-medium text-gray-800">{item.label}</span>
          </Link>
        ))}
      </div>

      <button onClick={logout} className="mt-8 text-sm text-red-500 hover:underline">
        Sair da conta
      </button>
    </div>
  )
}
