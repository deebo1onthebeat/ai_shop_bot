# src/config.py
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    GOOGLE_API_KEY: str
    BOT_TOKEN: str
    WEB_APP_URL: str

    # Читаем из файла .env
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

# Создаем единственный экземпляр настроек
settings = Settings()