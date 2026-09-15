from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
)

from sqlalchemy.orm import Session


from app.database.dependencies import get_db

from app.core.permissions import require_candidate

from app.models.user import User


from app.services.profile import (
    get_candidate_profile,
)


from app.schemas.candidate_details import (
    SkillCreate,
    SkillResponse,

    EducationCreate,
    EducationResponse,

    WorkExperienceCreate,
    WorkExperienceResponse,

    CertificationCreate,
    CertificationResponse,
)


from app.services.candidate_details import (
    get_skills,
    create_skill,
    delete_skill,

    get_education,
    create_education,
    delete_education,

    get_work_experience,
    create_work_experience,
    delete_work_experience,

    get_certifications,
    create_certification,
    delete_certification,
)



router = APIRouter(
    prefix="/candidate/profile",
    tags=["Candidate Profile Details"],
)





def get_profile_or_404(
    db: Session,
    user_id,
):

    profile = get_candidate_profile(
        db,
        user_id,
    )


    if not profile:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found",
        )


    return profile







# =====================================================
# Skills
# =====================================================


@router.get(
    "/skills",
    response_model=list[SkillResponse],
)
def list_skills(
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    return get_skills(
        db,
        profile.id,
    )





@router.post(
    "/skills",
    response_model=SkillResponse,
)
def add_skill(
    data: SkillCreate,
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    return create_skill(
        db,
        profile.id,
        data.name,
    )





@router.delete(
    "/skills/{skill_id}",
)
def remove_skill(
    skill_id: int,
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    skill = next(
        (
            skill
            for skill in profile.skills
            if skill.id == skill_id
        ),
        None,
    )


    if not skill:
        raise HTTPException(
            status_code=404,
            detail="Skill not found",
        )


    delete_skill(
        db,
        skill,
    )


    return {
        "message": "Skill deleted"
    }







# =====================================================
# Education
# =====================================================


@router.get(
    "/education",
    response_model=list[EducationResponse],
)
def list_education(
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    return get_education(
        db,
        profile.id,
    )





@router.post(
    "/education",
    response_model=EducationResponse,
)
def add_education(
    data: EducationCreate,
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    return create_education(
        db,
        profile.id,
        data,
    )





@router.delete(
    "/education/{education_id}",
)
def remove_education(
    education_id: int,
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    education = next(
        (
            item
            for item in profile.education
            if item.id == education_id
        ),
        None,
    )


    if not education:
        raise HTTPException(
            status_code=404,
            detail="Education not found",
        )


    delete_education(
        db,
        education,
    )


    return {
        "message": "Education deleted"
    }







# =====================================================
# Work Experience
# =====================================================


@router.get(
    "/work-experience",
    response_model=list[WorkExperienceResponse],
)
def list_work_experience(
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    return get_work_experience(
        db,
        profile.id,
    )





@router.post(
    "/work-experience",
    response_model=WorkExperienceResponse,
)
def add_work_experience(
    data: WorkExperienceCreate,
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    return create_work_experience(
        db,
        profile.id,
        data,
    )





@router.delete(
    "/work-experience/{experience_id}",
)
def remove_work_experience(
    experience_id: int,
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    experience = next(
        (
            item
            for item in profile.work_experience
            if item.id == experience_id
        ),
        None,
    )


    if not experience:
        raise HTTPException(
            status_code=404,
            detail="Work experience not found",
        )


    delete_work_experience(
        db,
        experience,
    )


    return {
        "message": "Work experience deleted"
    }







# =====================================================
# Certifications
# =====================================================


@router.get(
    "/certifications",
    response_model=list[CertificationResponse],
)
def list_certifications(
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    return get_certifications(
        db,
        profile.id,
    )





@router.post(
    "/certifications",
    response_model=CertificationResponse,
)
def add_certification(
    data: CertificationCreate,
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    return create_certification(
        db,
        profile.id,
        data,
    )





@router.delete(
    "/certifications/{certification_id}",
)
def remove_certification(
    certification_id: int,
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    profile = get_profile_or_404(
        db,
        current_user.id,
    )


    certification = next(
        (
            item
            for item in profile.certifications
            if item.id == certification_id
        ),
        None,
    )


    if not certification:
        raise HTTPException(
            status_code=404,
            detail="Certification not found",
        )


    delete_certification(
        db,
        certification,
    )


    return {
        "message": "Certification deleted"
    }