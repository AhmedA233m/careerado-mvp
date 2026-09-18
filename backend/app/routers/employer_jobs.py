from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.permissions import require_employer
from app.database.dependencies import get_db
from app.models.user import User
from app.schemas.job import (
    EmployerJobCreate,
    EmployerJobResponse,
    EmployerJobUpdate,
)
from app.services.employer_job import (
    close_employer_job,
    create_employer_job,
    get_employer_company,
    get_employer_job_by_id,
    get_employer_jobs,
    publish_employer_job,
    update_employer_job,
)
from app.services.entitlement import can_create_job


router = APIRouter(
    prefix="/employer/jobs",
    tags=["Employer Jobs"],
)


def require_company(
    db: Session,
    current_user: User,
):
    company = get_employer_company(
        db,
        current_user.id,
    )

    if not company:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Company required before managing jobs",
        )

    return company


@router.post(
    "",
    response_model=EmployerJobResponse,
)
def create_job(
    data: EmployerJobCreate,
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):
    company = require_company(
        db,
        current_user,
    )

    if not can_create_job(
        db,
        company.id,
    ):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Job creation limit reached for your subscription plan",
        )


    try:

        return create_employer_job(
            db,
            company,
            data,
        )

    except ValueError as error:

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=str(error),
        )


@router.get(
    "",
    response_model=list[EmployerJobResponse],
)
def list_jobs(
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):
    company = require_company(
        db,
        current_user,
    )

    return get_employer_jobs(
        db,
        company.id,
    )


@router.get(
    "/{job_id}",
    response_model=EmployerJobResponse,
)
def get_job(
    job_id: UUID,
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):
    company = require_company(
        db,
        current_user,
    )

    job = get_employer_job_by_id(
        db,
        company.id,
        job_id,
    )

    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found",
        )

    return job


@router.put(
    "/{job_id}",
    response_model=EmployerJobResponse,
)
def update_job(
    job_id: UUID,
    data: EmployerJobUpdate,
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):
    company = require_company(
        db,
        current_user,
    )

    job = get_employer_job_by_id(
        db,
        company.id,
        job_id,
    )

    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found",
        )

    return update_employer_job(
        db,
        job,
        data,
    )


@router.patch(
    "/{job_id}/publish",
    response_model=EmployerJobResponse,
)
def publish_job(
    job_id: UUID,
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):
    company = require_company(
        db,
        current_user,
    )

    job = get_employer_job_by_id(
        db,
        company.id,
        job_id,
    )

    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found",
        )

    return publish_employer_job(
        db,
        job,
    )


@router.patch(
    "/{job_id}/close",
    response_model=EmployerJobResponse,
)
def close_job(
    job_id: UUID,
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):
    company = require_company(
        db,
        current_user,
    )

    job = get_employer_job_by_id(
        db,
        company.id,
        job_id,
    )

    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found",
        )

    return close_employer_job(
        db,
        job,
    )