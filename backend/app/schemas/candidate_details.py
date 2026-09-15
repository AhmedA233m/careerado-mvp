from datetime import datetime

from pydantic import BaseModel



# -------------------------
# Skills
# -------------------------

class SkillCreate(BaseModel):

    name: str



class SkillResponse(BaseModel):

    id: int
    name: str
    created_at: datetime


    class Config:
        from_attributes = True





# -------------------------
# Education
# -------------------------

class EducationCreate(BaseModel):

    institution: str
    degree: str
    field_of_study: str | None = None
    start_year: int | None = None
    end_year: int | None = None




class EducationResponse(BaseModel):

    id: int
    institution: str
    degree: str
    field_of_study: str | None = None
    start_year: int | None = None
    end_year: int | None = None
    created_at: datetime


    class Config:
        from_attributes = True





# -------------------------
# Work Experience
# -------------------------

class WorkExperienceCreate(BaseModel):

    company_name: str
    role: str
    description: str | None = None
    start_date: datetime | None = None
    end_date: datetime | None = None





class WorkExperienceResponse(BaseModel):

    id: int
    company_name: str
    role: str
    description: str | None = None
    start_date: datetime | None = None
    end_date: datetime | None = None
    created_at: datetime


    class Config:
        from_attributes = True





# -------------------------
# Certifications
# -------------------------

class CertificationCreate(BaseModel):

    name: str
    issuer: str | None = None
    issued_year: int | None = None





class CertificationResponse(BaseModel):

    id: int
    name: str
    issuer: str | None = None
    issued_year: int | None = None
    created_at: datetime


    class Config:
        from_attributes = True