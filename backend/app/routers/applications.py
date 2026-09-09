from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.permissions import require_candidate
from app.database.dependencies import get_db
from app.models.user import User
from app.schemas.application import (
    ApplicationCreate,
    ApplicationResponse,
    CandidateApplicationResponse,
)
from app.services.application import (
    create_application,
    get_candidate_applications,
    get_candidate_profile_by_user_id,
    get_existing_application,
)
from app.services.job import get_published_job_model


router = APIRouter(
    tags=["Applications"],
)


@router.post(
    "/jobs/{job_id}/apply",
    response_model=ApplicationResponse,
)
def apply_to_job(
    job_id: UUID,
    data: ApplicationCreate,
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):
    candidate_profile = get_candidate_profile_by_user_id(
        db,
        current_user.id,
    )

    if not candidate_profile:
        raise HTTPException(
            status_code=400,
            detail="Candidate profile required before applying",
        )

    job = get_published_job_model(
        db,
        job_id,
    )

    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found",
        )

    existing_application = get_existing_application(
        db,
        candidate_profile.id,
        job_id,
    )

    if existing_application:
        raise HTTPException(
            status_code=400,
            detail="Already applied to this job",
        )

    return create_application(
        db,
        candidate_profile,
        job,
        data.cover_letter,
    )


@router.get(
    "/candidate/applications",
    response_model=list[CandidateApplicationResponse],
)
def list_candidate_applications(
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):
    candidate_profile = get_candidate_profile_by_user_id(
        db,
        current_user.id,
    )

    if not candidate_profile:
        raise HTTPException(
            status_code=404,
            detail="Candidate profile not found",
        )

    return get_candidate_applications(
        db,
        candidate_profile.id,
    )