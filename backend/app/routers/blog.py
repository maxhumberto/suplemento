from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel
from app.database import get_db
from app.models import Artigo

router = APIRouter()


class ArtigoOut(BaseModel):
    id: str
    slug: str
    titulo: str
    categoria: str

    class Config:
        from_attributes = True


@router.get("/", response_model=List[ArtigoOut])
def listar_artigos(
    categoria: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Artigo).filter(Artigo.publicado == True)
    if categoria:
        query = query.filter(Artigo.categoria == categoria)
    return query.order_by(Artigo.criado_em.desc()).all()


@router.get("/{slug}")
def detalhar_artigo(slug: str, db: Session = Depends(get_db)):
    artigo = db.query(Artigo).filter(Artigo.slug == slug, Artigo.publicado == True).first()
    if not artigo:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Artigo não encontrado.")
    return artigo
