from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from app.database import get_db
from app.models import Cliente
from app.auth import hash_password, verify_password, create_access_token

router = APIRouter()


class RegisterRequest(BaseModel):
    nome: str
    email: EmailStr
    cpf: str
    telefone: str
    senha: str


class LoginRequest(BaseModel):
    email: EmailStr
    senha: str


@router.post("/registrar", status_code=status.HTTP_201_CREATED)
def registrar(data: RegisterRequest, db: Session = Depends(get_db)):
    if db.query(Cliente).filter(Cliente.email == data.email).first():
        raise HTTPException(status_code=400, detail="E-mail já cadastrado.")
    cliente = Cliente(
        nome=data.nome,
        email=data.email,
        cpf=data.cpf,
        telefone=data.telefone,
        senha_hash=hash_password(data.senha),
    )
    db.add(cliente)
    db.commit()
    db.refresh(cliente)
    token = create_access_token({"sub": cliente.id, "email": cliente.email})
    return {"access_token": token, "token_type": "bearer"}


@router.post("/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):
    cliente = db.query(Cliente).filter(Cliente.email == data.email).first()
    if not cliente or not verify_password(data.senha, cliente.senha_hash):
        raise HTTPException(status_code=401, detail="Credenciais inválidas.")
    token = create_access_token({"sub": cliente.id, "email": cliente.email})
    return {"access_token": token, "token_type": "bearer", "nome": cliente.nome}
