from sqlalchemy.orm import Session

from app.models.candidate_profile import CandidateProfile
from app.models.user import User

from app.schemas.profile import (
    CandidateProfileCreate,
    CandidateProfileUpdate,
)

from app.services.storage import (
    upload_file,
    delete_file,
)


def get_candidate_profile(
    db: Session,
    user_id,
):
    return (
        db.query(CandidateProfile)
        .filter(
            CandidateProfile.user_id == user_id
        )
        .first()
    )



def create_candidate_profile(
    db: Session,
    user: User,
    data: CandidateProfileCreate,
):
    profile = CandidateProfile(
        user_id=user.id,
        **data.model_dump(),
    )

    db.add(profile)
    db.commit()
    db.refresh(profile)

    return profile



def update_candidate_profile(
    db: Session,
    profile: CandidateProfile,
    data: CandidateProfileUpdate,
):
    update_data = data.model_dump(
        exclude_unset=True,
    )

    for field, value in update_data.items():
        setattr(
            profile,
            field,
            value,
        )

    db.commit()
    db.refresh(profile)

    return profile

def upload_candidate_resume(
    db: Session,
    profile: CandidateProfile,
    file,
    user_id,
):

    old_resume_key = profile.resume_key


    uploaded = upload_file(
        file,
        folder=f"candidates/{user_id}/resumes",
    )


    profile.resume_url = uploaded["url"]

    profile.resume_key = uploaded["key"]


    db.commit()

    db.refresh(profile)



    if old_resume_key:
        delete_file(
            old_resume_key,
        )


    return profile