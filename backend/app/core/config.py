from functools import lru_cache
from typing import Annotated

from pydantic import Field, field_validator
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    model_config = SettingsConfigDict(
        env_file='.env',
        env_file_encoding='utf-8',
        case_sensitive=False,
        extra='ignore',
    )

    app_name: str = 'AE Projects API'
    app_env: str = 'development'
    debug: bool = False
    api_v1_prefix: str = '/api/v1'

    database_url: str = ''
    frontend_origins: Annotated[list[str], NoDecode] = Field(
        default_factory=lambda: ['http://localhost:5173']
    )

    rate_limit_max_requests: int = 10
    rate_limit_window_seconds: int = 60

    email_enabled: bool = False
    email_provider: str = ''
    email_from: str = ''
    email_to: str = ''
    email_api_key: str = ''

    @field_validator('frontend_origins', mode='before')
    @classmethod
    def parse_origins(cls, value: str | list[str]) -> list[str]:
        if isinstance(value, str):
            origins = [item.strip().rstrip('/') for item in value.split(',') if item.strip()]
            return origins
        return [item.strip().rstrip('/') for item in value if item.strip()]

    @field_validator('api_v1_prefix')
    @classmethod
    def normalize_prefix(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned.startswith('/'):
            cleaned = f'/{cleaned}'
        return cleaned.rstrip('/') or '/api/v1'


@lru_cache
def get_settings() -> Settings:
    return Settings()
