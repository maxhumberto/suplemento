import { useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'

interface Message {
  role: 'user' | 'bot'
  text: string
}

const DISCLAIMER =
  'Lembrete: Suplementos alimentares não são medicamentos e não substituem tratamento médico. Para orientação sobre saúde, consulte um médico ou nutricionista.'

const BOT_RESPONSES: Record<string, string> = {
  default: 'Olá! Posso ajudar com informações sobre nossos produtos, categorias, ingredientes, prazos de entrega e status de pedidos. O que você gostaria de saber?',
  magnesio: 'Temos o Magnésio Bisglicinato em cápsulas — uma das formas de maior absorção. Você encontra na categoria Magnésio. Posso te passar mais detalhes?',
  omega: 'Nosso Ômega 3 Ultra possui alta concentração de EPA e DHA, livre de metais pesados. Está disponível na categoria Ômega 3.',
  vitamina: 'Temos Vitamina D3 + K2 e Vitamina C 1000mg. Qual você gostaria de conhecer melhor?',
  pedido: 'Para verificar seu pedido, acesse "Minha conta" > "Meus pedidos". Se preferir, posso te direcionar para o rastreamento.',
  entrega: 'O prazo de entrega varia conforme a modalidade de frete escolhida no checkout: PAC (5–8 dias úteis), SEDEX (1–3 dias úteis). Frete grátis em compras acima de R$ 199.',
  atendente: 'Vou conectar você com um atendente. Em breve alguém entrará em contato. Você também pode nos escrever por e-mail ou WhatsApp.',
  diferença: 'Para comparar dois produtos específicos, me diga os nomes e te explico as diferenças em composição e uso. Mas lembre: a escolha ideal deve ser feita com um profissional de saúde.',
}

function getResponse(message: string): string {
  const lower = message.toLowerCase()
  if (lower.includes('magnésio') || lower.includes('magnesio')) return BOT_RESPONSES.magnesio
  if (lower.includes('omega') || lower.includes('ômega')) return BOT_RESPONSES.omega
  if (lower.includes('vitamina')) return BOT_RESPONSES.vitamina
  if (lower.includes('pedido')) return BOT_RESPONSES.pedido
  if (lower.includes('entrega') || lower.includes('prazo') || lower.includes('frete')) return BOT_RESPONSES.entrega
  if (lower.includes('atendente') || lower.includes('humano')) return BOT_RESPONSES.atendente
  if (lower.includes('diferença') || lower.includes('diferenca')) return BOT_RESPONSES.diferença
  return BOT_RESPONSES.default
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Olá! Sou o assistente do newProjeto. Como posso ajudar? 😊' },
    { role: 'bot', text: DISCLAIMER },
  ])
  const [input, setInput] = useState('')

  function sendMessage() {
    const text = input.trim()
    if (!text) return
    const userMsg: Message = { role: 'user', text }
    const botMsg: Message = { role: 'bot', text: getResponse(text) }
    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput('')
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg flex items-center justify-center transition-colors z-50"
        aria-label="Assistente newProjeto"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden z-50">
          {/* Header */}
          <div className="bg-green-700 text-white px-4 py-3 flex items-center gap-3">
            <span className="text-xl">🌿</span>
            <div>
              <p className="font-semibold text-sm">Assistente newProjeto</p>
              <p className="text-xs text-green-200">Online agora</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-80">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
                    msg.role === 'user'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Digite sua pergunta..."
              className="flex-1 text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={sendMessage}
              className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg transition-colors"
            >
              <Send size={16} />
            </button>
          </div>

          <p className="text-xs text-gray-400 text-center px-3 pb-2">
            Suplementos não são medicamentos. Consulte um profissional de saúde.
          </p>
        </div>
      )}
    </>
  )
}
