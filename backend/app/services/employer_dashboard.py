from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.company import Company
from app.models.job import Job
from app.models.application import Application



def get_employer_dashboard(
    db: Session,
    company_id: int,
):

    total_jobs = (
        db.query(func.count(Job.id))
        .filter(
            Job.company_id == company_id
        )
        .scalar()
    )


    published_jobs = (
        db.query(func.count(Job.id))
        .filter(
            Job.company_id == company_id,
            Job.status == "published",
        )
        .scalar()
    )


    draft_jobs = (
        db.query(func.count(Job.id))
        .filter(
            Job.company_id == company_id,
            Job.status == "draft",
        )
        .scalar()
    )


    total_applications = (
        db.query(func.count(Application.id))
        .join(Job)
        .filter(
            Job.company_id == company_id
        )
        .scalar()
    )


    submitted_applications = (
        db.query(func.count(Application.id))
        .join(Job)
        .filter(
            Job.company_id == company_id,
            Application.status == "submitted",
        )
        .scalar()
    )


    reviewing_applications = (
        db.query(func.count(Application.id))
        .join(Job)
        .filter(
            Job.company_id == company_id,
            Application.status == "reviewing",
        )
        .scalar()
    )


    accepted_applications = (
        db.query(func.count(Application.id))
        .join(Job)
        .filter(
            Job.company_id == company_id,
            Application.status == "accepted",
        )
        .scalar()
    )


    rejected_applications = (
        db.query(func.count(Application.id))
        .join(Job)
        .filter(
            Job.company_id == company_id,
            Application.status == "rejected",
        )
        .scalar()
    )


    recent_applications = (
        db.query(Application)
        .join(Job)
        .filter(
            Job.company_id == company_id
        )
        .order_by(
            Application.created_at.desc()
        )
        .limit(5)
        .all()
    )


    return {

        "jobs": {

            "total": total_jobs,

            "published": published_jobs,

            "draft": draft_jobs,

        },


        "applications": {

            "total": total_applications,

            "submitted": submitted_applications,

            "reviewing": reviewing_applications,

            "accepted": accepted_applications,

            "rejected": rejected_applications,

        },


        "recent_applications": [

            {

                "id": application.id,

                "status": application.status,

                "created_at": application.created_at,

                "job_title": application.job.title,

                "candidate_name":
                    application.candidate_profile.user.name,

            }

            for application in recent_applications

        ],

    }