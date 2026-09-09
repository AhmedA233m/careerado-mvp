from datetime import datetime
from uuid import UUID

from pydantic import BaseModel



class JobListResponse(BaseModel):
    id: UUID

    title: str

    company_name: str

    location: str | None = None

    employment_type: str

    created_at: datetime


    class Config:
        from_attributes = True



class JobResponse(BaseModel):
    id: UUID

    title: str

    company_name: str

    description: str | None = None

    requirements: str | None = None

    location: str | None = None

    employment_type: str

    created_at: datetime


    class Config:
        from_attributes = True