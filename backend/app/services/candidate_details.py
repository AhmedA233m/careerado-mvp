from sqlalchemy.orm import Session

from app.models.candidate_profile import CandidateProfile

from app.models.candidate_skill import CandidateSkill
from app.models.education import Education
from app.models.work_experience import WorkExperience
from app.models.certification import Certification



# =====================================================
# Skills
# =====================================================

def get_skills(
    db: Session,
    profile_id: int,
):
    return (
        db.query(CandidateSkill)
        .filter(
            CandidateSkill.candidate_profile_id == profile_id
        )
        .order_by(
            CandidateSkill.created_at.desc()
        )
        .all()
    )



def create_skill(
    db: Session,
    profile_id: int,
    name: str,
):

    skill = CandidateSkill(
        candidate_profile_id=profile_id,
        name=name,
    )

    db.add(skill)
    db.commit()
    db.refresh(skill)

    return skill



def delete_skill(
    db: Session,
    skill: CandidateSkill,
):

    db.delete(skill)
    db.commit()





# =====================================================
# Education
# =====================================================

def get_education(
    db: Session,
    profile_id: int,
):

    return (
        db.query(Education)
        .filter(
            Education.candidate_profile_id == profile_id
        )
        .order_by(
            Education.created_at.desc()
        )
        .all()
    )



def create_education(
    db: Session,
    profile_id: int,
    data,
):

    education = Education(
        candidate_profile_id=profile_id,
        institution=data.institution,
        degree=data.degree,
        field_of_study=data.field_of_study,
        start_year=data.start_year,
        end_year=data.end_year,
    )


    db.add(education)
    db.commit()
    db.refresh(education)

    return education



def delete_education(
    db: Session,
    education: Education,
):

    db.delete(education)
    db.commit()





# =====================================================
# Work Experience
# =====================================================

def get_work_experience(
    db: Session,
    profile_id: int,
):

    return (
        db.query(WorkExperience)
        .filter(
            WorkExperience.candidate_profile_id == profile_id
        )
        .order_by(
            WorkExperience.created_at.desc()
        )
        .all()
    )



def create_work_experience(
    db: Session,
    profile_id: int,
    data,
):

    experience = WorkExperience(
        candidate_profile_id=profile_id,
        company_name=data.company_name,
        role=data.role,
        description=data.description,
        start_date=data.start_date,
        end_date=data.end_date,
    )


    db.add(experience)
    db.commit()
    db.refresh(experience)

    return experience



def delete_work_experience(
    db: Session,
    experience: WorkExperience,
):

    db.delete(experience)
    db.commit()





# =====================================================
# Certifications
# =====================================================

def get_certifications(
    db: Session,
    profile_id: int,
):

    return (
        db.query(Certification)
        .filter(
            Certification.candidate_profile_id == profile_id
        )
        .order_by(
            Certification.created_at.desc()
        )
        .all()
    )



def create_certification(
    db: Session,
    profile_id: int,
    data,
):

    certification = Certification(
        candidate_profile_id=profile_id,
        name=data.name,
        issuer=data.issuer,
        issued_year=data.issued_year,
    )


    db.add(certification)
    db.commit()
    db.refresh(certification)

    return certification



def delete_certification(
    db: Session,
    certification: Certification,
):

    db.delete(certification)
    db.commit()