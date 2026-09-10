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



class EmployerJobCreate(BaseModel):
    title: str

    description: str | None = None

    requirements: str | None = None

    location: str | None = None

    employment_type: str


class EmployerJobUpdate(BaseModel):
    title: str | None = None

    description: str | None = None

    requirements: str | None = None

    location: str | None = None

    employment_type: str | None = None


class EmployerJobResponse(BaseModel):
    id: UUID

    company_id: int

    title: str

    description: str | None = None

    requirements: str | None = None

    location: str | None = None

    employment_type: str

    status: str

    created_at: datetime

    updated_at: datetime


    class Config:
        from_attributes = True