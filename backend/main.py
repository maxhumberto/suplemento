from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import auth, produtos, pedidos, clientes, blog, chatbot

app = FastAPI(
    title="newProjeto API",
    description="API da plataforma newProjeto — Suplementos 2.0",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["Autenticação"])
app.include_router(produtos.router, prefix="/produtos", tags=["Produtos"])
app.include_router(pedidos.router, prefix="/pedidos", tags=["Pedidos"])
app.include_router(clientes.router, prefix="/clientes", tags=["Clientes"])
app.include_router(blog.router, prefix="/blog", tags=["Blog"])
app.include_router(chatbot.router, prefix="/chatbot", tags=["Chatbot"])


@app.get("/", tags=["Health"])
def health_check():
    return {"status": "ok", "app": "newProjeto API v1.0.0"}
