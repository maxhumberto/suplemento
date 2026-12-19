from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional, List
from pydantic import BaseModel
from app.database import get_db
from app.models import Produto

router = APIRouter()


class ProdutoOut(BaseModel):
    id: str
    slug: str
    nome: str
    preco: float
    preco_original: Optional[float]
    categoria: str
    imagem_url: Optional[str]
    destaque: bool
    em_promocao: bool
    lancamento: bool

    class Config:
        from_attributes = True


@router.get("/", response_model=List[ProdutoOut])
def listar_produtos(
    categoria: Optional[str] = None,
    destaque: Optional[bool] = None,
    em_promocao: Optional[bool] = None,
    lancamento: Optional[bool] = None,
    preco_max: Optional[float] = None,
    ordenar: Optional[str] = Query(None, pattern="^(preco_asc|preco_desc|mais_vendidos|lancamentos)$"),
    db: Session = Depends(get_db),
):
    query = db.query(Produto).filter(Produto.ativo == True)
    if categoria:
        query = query.filter(Produto.categoria == categoria)
    if destaque is not None:
        query = query.filter(Produto.destaque == destaque)
    if em_promocao is not None:
        query = query.filter(Produto.em_promocao == em_promocao)
    if lancamento is not None:
        query = query.filter(Produto.lancamento == lancamento)
    if preco_max is not None:
        query = query.filter(Produto.preco <= preco_max)
    if ordenar == "preco_asc":
        query = query.order_by(Produto.preco.asc())
    elif ordenar == "preco_desc":
        query = query.order_by(Produto.preco.desc())
    return query.all()


@router.get("/{slug}", response_model=ProdutoOut)
def detalhar_produto(slug: str, db: Session = Depends(get_db)):
    produto = db.query(Produto).filter(Produto.slug == slug, Produto.ativo == True).first()
    if not produto:
        raise HTTPException(status_code=404, detail="Produto não encontrado.")
    return produto
