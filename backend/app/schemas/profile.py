from datetime import datetime

from pydantic import BaseModel

from uuid import UUID


class CandidateProfileCreate(BaseModel):
    headline: str | None = None
    bio: str | None = None
    location: str | None = None
    profile_image: str | None = None



class CandidateProfileUpdate(BaseModel):
    headline: str | None = None
    bio: str | None = None
    location: str | None = None
    profile_image: str | None = None



class CandidateProfileResponse(BaseModel):
    id: int
    user_id: UUID

    headline: str | None = None
    bio: str | None = None
    location: str | None = None
    profile_image: str | None = None

    resume_url: str | None = None
    resume_key: str | None = None

    created_at: datetime
    updated_at: datetime


    class Config:
        from_attributes = True