# newProjeto — Suplementos 2.0

> Uma plataforma moderna de suplementos, vitaminas e bem-estar — integrada entre site, aplicativo e painel administrativo.

---

## 📋 Visão Geral

O **newProjeto** não é uma simples cópia melhorada de um site existente.  
É uma nova experiência completa, utilizando a empresa como referência de negócio, produtos e identidade visual.

---

## 🏗️ Estrutura do Monorepo

```
suplemento/
├── apps/
│   ├── web/          # Site / E-commerce  (React + TypeScript + Vite)
│   ├── admin/        # Painel administrativo (React + TypeScript)
│   └── mobile/       # App mobile (React Native + Expo)
├── backend/          # API REST (Python + FastAPI)
├── docs/             # Documentação do projeto
└── README.md
```

---

## 🌐 1. Site / E-commerce (`apps/web`)

### Tecnologias
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Zustand (estado global)
- React Query (dados assíncronos)

### Páginas previstas

| Rota | Descrição |
|------|-----------|
| `/` | Home com banner principal + banners secundários |
| `/produtos` | Loja completa com filtros |
| `/produtos/:slug` | Página individual do produto |
| `/carrinho` | Carrinho inteligente |
| `/checkout` | Fluxo de checkout em 5 etapas |
| `/conta` | Área do cliente |
| `/conta/pedidos` | Histórico de pedidos |
| `/conta/rastreamento/:id` | Rastreamento de pedido |
| `/blog` | Blog estruturado por categorias |
| `/blog/:slug` | Artigo individual |
| `/encontre-seu-suplemento` | Quiz de recomendação |
| `/sobre` | Sobre a empresa |
| `/faq` | Perguntas frequentes |

### Header
- Logo
- Navegação: Início / Produtos / Categorias / Benefícios / Blog / Sobre nós / FAQ
- Busca / Minha conta / Carrinho

### Categorias de produtos
Vitaminas · Minerais · Ômega 3 · Magnésio · Colágeno · Saúde articular · Bem-estar · Sono · Energia · Kits · Mais vendidos · Ofertas

### Filtros da loja
Preço · Categoria · Ingrediente · Objetivo · Avaliação · Mais vendidos · Lançamentos

---

## 📦 2. Página do Produto

Campos por produto:
- Nome, fotos, avaliações (estrelas + quantidade)
- Preço cheio / preço com desconto / % OFF
- Seletor de quantidade
- Botões: Adicionar ao carrinho / Comprar agora
- Abas: Descrição · Composição · Ingredientes · Tabela nutricional · Como consumir · Advertências · Perguntas frequentes · Avaliações · Entrega
- Produtos relacionados ("Você também pode gostar")

> ⚠️ **Conformidade ANVISA:** Nenhuma alegação de prevenção, tratamento ou cura de doenças. Apenas benefícios funcionais autorizados pela RDC 243/2018.

---

## 🛒 3. Carrinho Inteligente

- Lista de itens com quantidade editável
- Barra de progresso: "Falta R$ X para frete grátis"
- Economia acumulada: "Você economizou R$ X nessa compra"
- Recomendações: "Complete sua rotina"

---

## 💳 4. Checkout (5 etapas)

1. **Identificação** — CPF, Nome, E-mail, Telefone
2. **Endereço** — CEP com preenchimento automático (ViaCEP)
3. **Entrega** — Correios / Transportadora / Frete grátis
4. **Pagamento** — PIX / Cartão de crédito / Boleto
5. **Revisão** — Resumo do pedido + botão Finalizar

---

## 👤 5. Área do Cliente

- Meus pedidos + rastreamento
- Meus dados
- Endereços
- Favoritos
- Cupons
- Avaliações
- Notificações
- Programa de pontos (newProjeto+)

---

## 🤖 6. Chatbot

Assistente integrado ao catálogo de produtos.

**Regras de responsabilidade:**
- ✅ Pode: informar ingredientes, composição, como consumir, prazo de entrega, status de pedido
- ❌ Não pode: diagnosticar, prescrever, prometer tratamento ou cura
- ✅ Escalonamento: "Quero falar com um atendente"

---

## 🧠 7. "Encontre seu Suplemento"

Quiz de recomendação com 3 etapas:
1. O que você procura? (vitaminas / minerais / bem-estar / sono / energia / saúde articular / complementação nutricional)
2. Faixa etária? (18–30 / 31–40 / 41–50 / 51+)
3. Formato preferido? (Cápsulas / Pó / Líquido)

Resultado: "Produtos que podem ser relevantes para sua busca" (sem diagnóstico médico).

---

## 📱 8. App Mobile (`apps/mobile`)

**Tecnologia:** React Native + Expo

### Telas principais
- Home personalizada: saudação + busca + categorias
- Loja completa
- Página do produto
- Carrinho + Checkout
- Área do cliente
- Rastreamento
- Notificações push

### Funcionalidades especiais
- ❤️ Favoritos
- 🔄 Recompra (alerta quando o produto está próximo do fim)
- 🔔 Notificações de promoção para produtos favoritos

---

## 🔁 9. Assinatura — Clube newProjeto

O cliente escolhe a frequência de recebimento: 30 / 60 / 90 dias.

Benefícios:
- Desconto exclusivo
- Frete especial
- Pontos em dobro
- Acesso antecipado a lançamentos

---

## ⭐ 10. newProjeto+ (Programa de Pontos)

| Ação | Pontos |
|------|--------|
| R$ 1 em compras | 1 ponto |
| Avaliação de produto | 50 pontos |
| Indicação de amigo | 100 pontos |
| Aniversário | 200 pontos |

**Resgate:** 1.500 pontos = R$ 30 OFF

---

## 🎁 11. Programa de Indicação

- Amigo indicado recebe: **10% OFF** na primeira compra
- Quem indicou recebe: **R$ 20 em créditos**

---

## 📝 12. Blog

Categorias: Vitaminas · Minerais · Nutrição · Bem-estar · Hábitos saudáveis · Guia de ingredientes · FAQ

Cada artigo inclui: Produtos relacionados ao tema

---

## 🏢 13. Painel Administrativo (`apps/admin`)

### Dashboard
- Vendas do dia / semana / mês
- Número de pedidos
- Novos clientes
- Ticket médio
- Gráfico de faturamento
- Produtos mais vendidos

### Gestão de Produtos
- Cadastrar / editar produto
- Preço, desconto, estoque
- Imagens, descrição, ingredientes
- Tabela nutricional, categoria
- Destaque / promoção

### Gestão de Pedidos
- Listagem com filtros
- Atualização de status
- Histórico por cliente

### IA para a empresa
O administrador pode perguntar em linguagem natural:
- "Qual produto vendeu mais nos últimos 30 dias?"
- "Quais produtos estão com estoque baixo?"
- "Qual categoria teve maior crescimento?"

---

## 📊 14. Métricas do Dashboard

- Faturamento por período
- Ticket médio
- Produtos mais vendidos
- Clientes novos vs. recorrentes
- Taxa de conversão
- Abandono de carrinho
- Cupons utilizados

---

## ⚙️ 15. Backend (`backend/`)

**Tecnologia:** Python 3.11+ + FastAPI

### Módulos
| Módulo | Descrição |
|--------|-----------|
| `auth` | JWT + OAuth, hash de senha (bcrypt) |
| `produtos` | CRUD + categorias + filtros |
| `pedidos` | Criação, status, rastreamento |
| `clientes` | Perfil, endereços, favoritos |
| `carrinho` | Sessão + persistência |
| `checkout` | Integração de pagamento + ViaCEP |
| `blog` | Artigos + categorias |
| `pontos` | Programa newProjeto+ |
| `assinaturas` | Clube newProjeto |
| `chatbot` | IA para atendimento |
| `admin_ia` | IA para painel administrativo |
| `notificacoes` | Push + e-mail |

### Banco de dados
- **PostgreSQL** — dados relacionais
- **Redis** — cache, sessões, filas

---

## ☁️ 16. Arquitetura Cloud

```
              USUÁRIO
                 │
          ┌──────┴──────┐
          │             │
        WEB           APP
          │             │
          └──────┬──────┘
                 │
              CDN/WAF
                 │
            API Gateway
                 │
           Backend API (FastAPI)
                 │
     ┌───────────┼───────────┐
     │           │           │
  Produtos    Pedidos        IA
     │           │           │
     └──────┬────┴───────────┘
            │
       PostgreSQL
            │
          Redis
            │
      Object Storage
```

Implantação prevista em **AWS** ou **GCP**.

---

## 🔐 17. Segurança

- HTTPS obrigatório
- Autenticação JWT
- Autorização por perfil (cliente / admin)
- Hash de senha (bcrypt)
- Rate limiting na API
- Proteção contra SQL Injection (ORM)
- Validação de entrada (Pydantic)
- Logs de auditoria
- Backup automático
- Conformidade **LGPD**

---

## ⚠️ 18. Conformidade ANVISA

> Suplementos alimentares **não são medicamentos** e não podem ser apresentados como produtos para prevenir, tratar ou curar doenças (RDC 243/2018).

Todas as alegações de benefícios seguirão exclusivamente as **alegações autorizadas pela ANVISA**. Este será um diferencial explícito do projeto: **IA responsável para e-commerce de suplementos**.

---

## 🚀 Como começar

```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload

# Web
cd apps/web
npm install
npm run dev

# Admin
cd apps/admin
npm install
npm run dev

# Mobile
cd apps/mobile
npm install
npx expo start
```

---

## 📄 Licença

Projeto de portfólio — uso educacional.
