import { Link } from 'react-router-dom'

const MOCK_ORDERS = [
  {
    id: '10235', date: '15/09/2026', total: 499.97, status: 'Em transporte',
    statusSteps: ['Pago', 'Preparando', 'Enviado', 'Em transporte'],
    currentStep: 3,
  },
  {
    id: '10189', date: '02/08/2026', total: 149.90, status: 'Entregue',
    statusSteps: ['Pago', 'Preparando', 'Enviado', 'Entregue'],
    currentStep: 4,
  },
]

export default function OrdersPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Meus pedidos</h1>
      <div className="space-y-4">
        {MOCK_ORDERS.map((order) => (
          <div key={order.id} className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-gray-900">Pedido #{order.id}</h3>
                <p className="text-sm text-gray-500">{order.date}</p>
              </div>
              <span className="font-bold text-gray-900">
                {order.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </span>
            </div>
            <div className="flex gap-2">
              {order.statusSteps.map((step, i) => (
                <div key={step} className="flex items-center gap-1">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    i < order.currentStep ? 'bg-green-600 text-white' :
                    i === order.currentStep - 1 ? 'bg-green-700 text-white' :
                    'bg-gray-200 text-gray-400'
                  }`}>
                    {i < order.currentStep ? '✓' : '○'}
                  </div>
                  <span className={`text-xs ${i < order.currentStep ? 'text-green-700 font-medium' : 'text-gray-400'}`}>
                    {step}
                  </span>
                  {i < order.statusSteps.length - 1 && <div className="w-4 h-px bg-gray-300" />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Link to="/conta" className="mt-6 inline-block text-sm text-gray-500 hover:text-green-700">
        ← Voltar para minha conta
      </Link>
    </div>
  )
}
