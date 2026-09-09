from uuid import UUID

from sqlalchemy import or_
from sqlalchemy.orm import Session

from app.models.company import Company
from app.models.job import Job


def serialize_job(job: Job) -> dict:
    return {
        "id": job.id,
        "title": job.title,
        "company_name": job.company.name,
        "description": job.description,
        "requirements": job.requirements,
        "location": job.location,
        "employment_type": job.employment_type,
        "created_at": job.created_at,
    }


def get_jobs(
    db: Session,
    keyword: str | None = None,
    location: str | None = None,
    employment_type: str | None = None,
):
    query = (
        db.query(Job)
        .join(Company)
        .filter(
            Job.status == "published"
        )
    )

    if keyword:
        search = f"%{keyword}%"

        query = query.filter(
            or_(
                Job.title.ilike(search),
                Job.description.ilike(search),
                Job.requirements.ilike(search),
            )
        )

    if location:
        query = query.filter(
            Job.location.ilike(
                f"%{location}%"
            )
        )

    if employment_type:
        query = query.filter(
            Job.employment_type == employment_type
        )

    jobs = query.all()

    return [
        serialize_job(job)
        for job in jobs
    ]


def get_job_by_id(
    db: Session,
    job_id: UUID,
):
    job = (
        db.query(Job)
        .join(Company)
        .filter(
            Job.id == job_id,
            Job.status == "published",
        )
        .first()
    )

    if not job:
        return None

    return serialize_job(job)


def get_published_job_model(
    db: Session,
    job_id: UUID,
):
    return (
        db.query(Job)
        .filter(
            Job.id == job_id,
            Job.status == "published",
        )
        .first()
    )