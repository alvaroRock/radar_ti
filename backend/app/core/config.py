from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str = Field(validation_alias="DATABASE_URL")
    redis_url: str = Field(validation_alias="REDIS_URL")
    environment: str = Field(
        default="development",
        validation_alias="ENVIRONMENT"
    )

    model_config = SettingsConfigDict(extra="ignore")


settings = Settings()