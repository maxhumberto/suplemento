from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Cliente
from app.auth import get_current_user

router = APIRouter()


@router.get("/me")
def perfil(
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    cliente = db.query(Cliente).filter(Cliente.id == current_user["sub"]).first()
    if not cliente:
        return {"erro": "Cliente não encontrado"}
    return {
        "id": cliente.id,
        "nome": cliente.nome,
        "email": cliente.email,
        "pontos": cliente.pontos,
    }
