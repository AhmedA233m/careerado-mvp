from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class ApplicationCreate(BaseModel):
    cover_letter: str | None = None


class ApplicationResponse(BaseModel):
    id: UUID
    candidate_profile_id: int
    job_id: UUID
    cover_letter: str | None = None
    status: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class CandidateApplicationResponse(BaseModel):
    id: UUID
    job_id: UUID
    job_title: str
    company_name: str
    location: str | None = None
    employment_type: str
    cover_letter: str | None = None
    status: str
    created_at: datetime


class EmployerApplicationResponse(BaseModel):
    id: UUID

    job_id: UUID
    job_title: str

    candidate_profile_id: int

    candidate_name: str
    candidate_email: str

    cover_letter: str | None = None

    status: str

    created_at: datetime

    class Config:
        from_attributes = True



class ApplicationStatusUpdate(BaseModel):
    status: str