from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str
    DEBUG: bool

    DATABASE_URL: str

    REQUEST_TIMEOUT: int
    MAX_CONCURRENT_REQUESTS: int

    LOG_LEVEL: str

    class Config:
        env_file = ".env"


settings = Settings()