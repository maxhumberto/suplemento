from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List
from app.database import get_db
from app.models import Pedido, ItemPedido
from app.auth import get_current_user

router = APIRouter()


class ItemIn(BaseModel):
    produto_id: str
    quantidade: int
    preco_unitario: float


class PedidoIn(BaseModel):
    itens: List[ItemIn]
    forma_pagamento: str
    total: float


@router.post("/", status_code=201)
def criar_pedido(
    data: PedidoIn,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    pedido = Pedido(
        cliente_id=current_user["sub"],
        status="aguardando_pagamento",
        total=data.total,
        forma_pagamento=data.forma_pagamento,
    )
    db.add(pedido)
    db.flush()

    for item in data.itens:
        db.add(ItemPedido(
            pedido_id=pedido.id,
            produto_id=item.produto_id,
            quantidade=item.quantidade,
            preco_unitario=item.preco_unitario,
        ))

    db.commit()
    db.refresh(pedido)
    return {"id": pedido.id, "status": pedido.status}


@router.get("/meus")
def meus_pedidos(
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    pedidos = db.query(Pedido).filter(Pedido.cliente_id == current_user["sub"]).all()
    return pedidos


@router.get("/{pedido_id}")
def detalhar_pedido(
    pedido_id: str,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    pedido = db.query(Pedido).filter(Pedido.id == pedido_id).first()
    if not pedido or pedido.cliente_id != current_user["sub"]:
        raise HTTPException(status_code=404, detail="Pedido não encontrado.")
    return pedido
