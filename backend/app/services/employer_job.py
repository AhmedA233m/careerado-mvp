from uuid import UUID

from sqlalchemy.orm import Session

from app.models.company import Company
from app.models.job import Job

from app.schemas.job import (
    EmployerJobCreate,
    EmployerJobUpdate,
)

from app.services.entitlement import (
    can_create_job,
)



def get_employer_company(
    db: Session,
    owner_id,
):
    return (
        db.query(Company)
        .filter(
            Company.owner_id == owner_id
        )
        .first()
    )



def create_employer_job(
    db: Session,
    company: Company,
    data: EmployerJobCreate,
):

    allowed = can_create_job(
        db,
        company.id,
    )


    if not allowed:

        raise ValueError(
            "Your subscription plan job limit has been reached. Upgrade your plan."
        )



    job = Job(
        company_id=company.id,
        title=data.title,
        description=data.description,
        requirements=data.requirements,
        location=data.location,
        employment_type=data.employment_type,
        status="draft",
    )


    db.add(job)

    db.commit()

    db.refresh(job)

    return job




def get_employer_jobs(
    db: Session,
    company_id: int,
):
    return (
        db.query(Job)
        .filter(
            Job.company_id == company_id
        )
        .order_by(
            Job.created_at.desc()
        )
        .all()
    )




def get_employer_job_by_id(
    db: Session,
    company_id: int,
    job_id: UUID,
):
    return (
        db.query(Job)
        .filter(
            Job.id == job_id,
            Job.company_id == company_id,
        )
        .first()
    )




def update_employer_job(
    db: Session,
    job: Job,
    data: EmployerJobUpdate,
):

    update_data = data.model_dump(
        exclude_unset=True
    )


    for field, value in update_data.items():

        setattr(
            job,
            field,
            value,
        )


    db.commit()

    db.refresh(job)

    return job




def publish_employer_job(
    db: Session,
    job: Job,
):

    job.status = "published"


    db.commit()

    db.refresh(job)

    return job




def close_employer_job(
    db: Session,
    job: Job,
):

    job.status = "closed"


    db.commit()

    db.refresh(job)

    return job