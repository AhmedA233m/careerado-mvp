from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    UploadFile,
    File,
)

from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.models.user import User

from app.schemas.profile import (
    CandidateProfileCreate,
    CandidateProfileUpdate,
    CandidateProfileResponse,
)

from app.services.profile import (
    get_candidate_profile,
    create_candidate_profile,
    update_candidate_profile,
    upload_candidate_resume,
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






@router.post(
    "/resume",
    response_model=CandidateProfileResponse,
)
def upload_resume(
    file: UploadFile = File(...),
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



    allowed_types = {
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    }


    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, DOC, and DOCX files are allowed",
        )



    file.file.seek(0, 2)

    file_size = file.file.tell()

    file.file.seek(0)



    max_size = 5 * 1024 * 1024


    if file_size > max_size:
        raise HTTPException(
            status_code=400,
            detail="File size must be less than 5MB",
        )



    return upload_candidate_resume(
        db,
        profile,
        file,
        current_user.id,
    )