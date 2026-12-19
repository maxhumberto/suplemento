import uuid
from sqlalchemy import Column, String, Float, Integer, Boolean, Text, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class Produto(Base):
    __tablename__ = "produtos"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    slug = Column(String, unique=True, nullable=False, index=True)
    nome = Column(String, nullable=False)
    descricao = Column(Text)
    composicao = Column(Text)
    como_consumir = Column(Text)
    advertencias = Column(Text)
    preco = Column(Float, nullable=False)
    preco_original = Column(Float)
    estoque = Column(Integer, default=0)
    categoria = Column(String, nullable=False)
    imagem_url = Column(String)
    destaque = Column(Boolean, default=False)
    em_promocao = Column(Boolean, default=False)
    lancamento = Column(Boolean, default=False)
    ativo = Column(Boolean, default=True)
    criado_em = Column(DateTime(timezone=True), server_default=func.now())
    atualizado_em = Column(DateTime(timezone=True), onupdate=func.now())


class Cliente(Base):
    __tablename__ = "clientes"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    nome = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False, index=True)
    cpf = Column(String, unique=True)
    telefone = Column(String)
    senha_hash = Column(String, nullable=False)
    pontos = Column(Integer, default=0)
    ativo = Column(Boolean, default=True)
    criado_em = Column(DateTime(timezone=True), server_default=func.now())

    pedidos = relationship("Pedido", back_populates="cliente")


class Pedido(Base):
    __tablename__ = "pedidos"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    numero = Column(Integer, unique=True)
    cliente_id = Column(String, ForeignKey("clientes.id"), nullable=False)
    status = Column(String, default="aguardando_pagamento")
    total = Column(Float, nullable=False)
    forma_pagamento = Column(String)
    criado_em = Column(DateTime(timezone=True), server_default=func.now())
    atualizado_em = Column(DateTime(timezone=True), onupdate=func.now())

    cliente = relationship("Cliente", back_populates="pedidos")
    itens = relationship("ItemPedido", back_populates="pedido")


class ItemPedido(Base):
    __tablename__ = "itens_pedido"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    pedido_id = Column(String, ForeignKey("pedidos.id"), nullable=False)
    produto_id = Column(String, ForeignKey("produtos.id"), nullable=False)
    quantidade = Column(Integer, nullable=False)
    preco_unitario = Column(Float, nullable=False)

    pedido = relationship("Pedido", back_populates="itens")


class Artigo(Base):
    __tablename__ = "artigos"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    slug = Column(String, unique=True, nullable=False, index=True)
    titulo = Column(String, nullable=False)
    conteudo = Column(Text, nullable=False)
    categoria = Column(String, nullable=False)
    publicado = Column(Boolean, default=False)
    criado_em = Column(DateTime(timezone=True), server_default=func.now())
