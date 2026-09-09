from uuid import UUID

from sqlalchemy.orm import Session

from app.models.application import Application
from app.models.candidate_profile import CandidateProfile
from app.models.company import Company
from app.models.job import Job


def get_candidate_profile_by_user_id(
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


def get_existing_application(
    db: Session,
    candidate_profile_id: int,
    job_id: UUID,
):
    return (
        db.query(Application)
        .filter(
            Application.candidate_profile_id == candidate_profile_id,
            Application.job_id == job_id,
        )
        .first()
    )


def create_application(
    db: Session,
    candidate_profile: CandidateProfile,
    job: Job,
    cover_letter: str | None = None,
):
    application = Application(
        candidate_profile_id=candidate_profile.id,
        job_id=job.id,
        cover_letter=cover_letter,
        status="submitted",
    )

    db.add(application)
    db.commit()
    db.refresh(application)

    return application


def get_candidate_applications(
    db: Session,
    candidate_profile_id: int,
):
    applications = (
        db.query(Application)
        .join(Job)
        .join(Company)
        .filter(
            Application.candidate_profile_id == candidate_profile_id
        )
        .order_by(
            Application.created_at.desc()
        )
        .all()
    )

    return [
        {
            "id": application.id,
            "job_id": application.job.id,
            "job_title": application.job.title,
            "company_name": application.job.company.name,
            "location": application.job.location,
            "employment_type": application.job.employment_type,
            "cover_letter": application.cover_letter,
            "status": application.status,
            "created_at": application.created_at,
        }
        for application in applications
    ]