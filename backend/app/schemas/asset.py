from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class AssetBase(BaseModel):
    name: str = Field(min_length=2, max_length=150)
    asset_type: str = Field(min_length=2, max_length=50)
    environment: str = Field(min_length=2, max_length=50)

    hostname: str | None = None
    ip_address: str | None = None
    description: str | None = None

    criticality: str = "MEDIUM"
    status: str = "ACTIVE"


class AssetCreate(AssetBase):
    pass


class AssetUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=150)
    asset_type: str | None = None
    environment: str | None = None
    hostname: str | None = None
    ip_address: str | None = None
    description: str | None = None
    criticality: str | None = None
    status: str | None = None


class AssetResponse(AssetBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)