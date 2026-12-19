from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

DISCLAIMER = (
    "Suplementos alimentares não são medicamentos e não substituem tratamento médico. "
    "Para orientação personalizada, consulte um médico ou nutricionista."
)

KNOWLEDGE_BASE = {
    "magnesio": "Temos Magnésio Bisglicinato em cápsulas. É uma das formas de maior absorção. Disponível na categoria Magnésio.",
    "omega": "Nosso Ômega 3 Ultra possui alta concentração de EPA e DHA, livre de metais pesados.",
    "vitamina": "Temos Vitamina D3 + K2 e Vitamina C 1000mg. Quer conhecer algum deles?",
    "entrega": "Prazos: PAC (5–8 dias úteis), SEDEX (1–3 dias úteis). Frete grátis em compras acima de R$ 199.",
    "pedido": "Para acompanhar seu pedido, acesse 'Minha conta' > 'Meus pedidos'.",
    "atendente": "Vou registrar sua solicitação de atendimento humano. Em breve entraremos em contato.",
}

DEFAULT_RESPONSE = "Posso ajudar com informações sobre nossos produtos, categorias, ingredientes, prazos de entrega e status de pedidos."


class ChatRequest(BaseModel):
    message: str
    session_id: str = "anonymous"


class ChatResponse(BaseModel):
    reply: str
    disclaimer: str


@router.post("/", response_model=ChatResponse)
def chat(request: ChatRequest):
    msg = request.message.lower()

    if any(w in msg for w in ["magnésio", "magnesio"]):
        reply = KNOWLEDGE_BASE["magnesio"]
    elif any(w in msg for w in ["omega", "ômega", "peixe"]):
        reply = KNOWLEDGE_BASE["omega"]
    elif "vitamina" in msg:
        reply = KNOWLEDGE_BASE["vitamina"]
    elif any(w in msg for w in ["entrega", "prazo", "frete"]):
        reply = KNOWLEDGE_BASE["entrega"]
    elif "pedido" in msg:
        reply = KNOWLEDGE_BASE["pedido"]
    elif any(w in msg for w in ["atendente", "humano", "pessoa"]):
        reply = KNOWLEDGE_BASE["atendente"]
    else:
        reply = DEFAULT_RESPONSE

    return ChatResponse(reply=reply, disclaimer=DISCLAIMER)
