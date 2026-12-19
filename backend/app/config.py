from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "newProjeto API"
    secret_key: str = "CHANGE-ME-IN-PRODUCTION"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24

    database_url: str = "postgresql://user:password@localhost:5432/newprojeto"
    redis_url: str = "redis://localhost:6379"

    openai_api_key: str = ""

    class Config:
        env_file = ".env"


settings = Settings()
