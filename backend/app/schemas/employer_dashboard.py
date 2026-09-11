from datetime import datetime
from uuid import UUID

from pydantic import BaseModel



class JobStats(BaseModel):

    total: int

    published: int

    draft: int




class ApplicationStats(BaseModel):

    total: int

    submitted: int

    reviewing: int

    accepted: int

    rejected: int




class RecentApplication(BaseModel):

    id: UUID

    status: str

    created_at: datetime

    job_title: str

    candidate_name: str




class EmployerDashboardResponse(BaseModel):

    jobs: JobStats

    applications: ApplicationStats

    recent_applications: list[RecentApplication]