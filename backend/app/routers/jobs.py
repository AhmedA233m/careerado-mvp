from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.schemas.job import (
    JobListResponse,
    JobResponse,
)

from app.services.job import (
    get_jobs,
    get_job_by_id,
)


router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"],
)



@router.get(
    "",
    response_model=list[JobListResponse],
)
def list_jobs(
    keyword: str | None = None,
    location: str | None = None,
    employment_type: str | None = None,
    db: Session = Depends(get_db),
):
    return get_jobs(
        db,
        keyword,
        location,
        employment_type,
    )



@router.get(
    "/{job_id}",
    response_model=JobResponse,
)
def job_details(
    job_id: UUID,
    db: Session = Depends(get_db),
):
    job = get_job_by_id(
        db,
        job_id,
    )

    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found",
        )

    return job