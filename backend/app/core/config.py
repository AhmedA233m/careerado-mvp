from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


BASE_DIR = Path(__file__).resolve().parents[3]


class Settings(BaseSettings):
    DATABASE_URL: str

    POSTGRES_USER: str | None = None
    POSTGRES_PASSWORD: str | None = None
    POSTGRES_DB: str | None = None

    JWT_SECRET: str
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRE_MINUTES: int = 30

    VITE_API_URL: str | None = None

    R2_ACCESS_KEY: str | None = None

    R2_SECRET_KEY: str | None = None

    R2_BUCKET_NAME: str | None = None

    R2_ENDPOINT_URL: str | None = None

    R2_PUBLIC_URL: str | None = None

    STRIPE_SECRET_KEY: str

    STRIPE_SUCCESS_URL: str

    STRIPE_CANCEL_URL: str

    STRIPE_WEBHOOK_SECRET: str

    model_config = SettingsConfigDict(
        env_file=BASE_DIR / ".env",
        extra="ignore",
    )


settings = Settings()