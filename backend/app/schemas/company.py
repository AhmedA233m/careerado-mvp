from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class CompanyCreate(BaseModel):
    name: str
    description: str | None = None
    industry: str | None = None
    location: str | None = None


class CompanyResponse(BaseModel):
    id: int
    owner_id: UUID

    name: str
    description: str | None = None
    industry: str | None = None
    location: str | None = None

    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True