import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🌿</span>
              <span className="text-white font-bold text-lg">newProjeto</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Suplementos selecionados para complementar sua rotina de bem-estar.
            </p>
            <p className="text-xs text-gray-500 mt-3">
              Suplementos alimentares não são medicamentos e não substituem uma alimentação equilibrada e hábitos de vida saudáveis. Consulte um profissional de saúde.
            </p>
          </div>

          {/* Loja */}
          <div>
            <h3 className="text-white font-semibold mb-4">Loja</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/produtos" className="hover:text-white transition-colors">Todos os produtos</Link></li>
              <li><Link to="/produtos?categoria=vitaminas" className="hover:text-white transition-colors">Vitaminas</Link></li>
              <li><Link to="/produtos?categoria=minerais" className="hover:text-white transition-colors">Minerais</Link></li>
              <li><Link to="/produtos?categoria=omega3" className="hover:text-white transition-colors">Ômega 3</Link></li>
              <li><Link to="/produtos?categoria=kits" className="hover:text-white transition-colors">Kits</Link></li>
              <li><Link to="/produtos?oferta=true" className="hover:text-white transition-colors">Ofertas</Link></li>
            </ul>
          </div>

          {/* Conta */}
          <div>
            <h3 className="text-white font-semibold mb-4">Minha conta</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/conta" className="hover:text-white transition-colors">Área do cliente</Link></li>
              <li><Link to="/conta/pedidos" className="hover:text-white transition-colors">Meus pedidos</Link></li>
              <li><Link to="/encontre-seu-suplemento" className="hover:text-white transition-colors">Encontre seu suplemento</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/sobre" className="hover:text-white transition-colors">Sobre nós</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} newProjeto. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link to="/faq" className="hover:text-white transition-colors">Política de Privacidade</Link>
            <Link to="/faq" className="hover:text-white transition-colors">Termos de Uso</Link>
            <Link to="/faq" className="hover:text-white transition-colors">LGPD</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
