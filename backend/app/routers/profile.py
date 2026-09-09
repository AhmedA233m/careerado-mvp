from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.models.user import User
from app.models.candidate_profile import CandidateProfile

from app.schemas.profile import (
    CandidateProfileCreate,
    CandidateProfileUpdate,
    CandidateProfileResponse,
)

from app.services.profile import (
    get_candidate_profile,
    create_candidate_profile,
    update_candidate_profile,
)

from app.core.permissions import require_candidate


router = APIRouter(
    prefix="/candidate/profile",
    tags=["Candidate Profile"],
)


@router.get(
    "",
    response_model=CandidateProfileResponse,
)
def get_profile(
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):
    profile = get_candidate_profile(
        db,
        current_user.id,
    )

    if not profile:
        raise HTTPException(
            status_code=404,
            detail="Profile not found",
        )

    return profile



@router.post(
    "",
    response_model=CandidateProfileResponse,
)
def create_profile(
    data: CandidateProfileCreate,
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):
    existing_profile = get_candidate_profile(
        db,
        current_user.id,
    )

    if existing_profile:
        raise HTTPException(
            status_code=400,
            detail="Profile already exists",
        )

    return create_candidate_profile(
        db,
        current_user,
        data,
    )



@router.put(
    "",
    response_model=CandidateProfileResponse,
)
def update_profile(
    data: CandidateProfileUpdate,
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):
    profile = get_candidate_profile(
        db,
        current_user.id,
    )

    if not profile:
        raise HTTPException(
            status_code=404,
            detail="Profile not found",
        )

    return update_candidate_profile(
        db,
        profile,
        data,
    )