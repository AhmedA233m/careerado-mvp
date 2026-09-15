from uuid import UUID

from sqlalchemy.orm import Session

from app.models.application import Application
from app.models.candidate_profile import CandidateProfile
from app.models.company import Company
from app.models.job import Job
from app.models.user import User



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
    resume_url: str | None = None,
    resume_key: str | None = None,
):

    application = Application(
        candidate_profile_id=candidate_profile.id,
        job_id=job.id,
        cover_letter=cover_letter,
        resume_url=resume_url,
        resume_key=resume_key,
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

            "resume_url": application.resume_url,

            "cover_letter": application.cover_letter,

            "status": application.status,

            "created_at": application.created_at,
        }

        for application in applications

    ]






def get_employer_applications(
    db: Session,
    company_id: int,
):

    applications = (

        db.query(Application)

        .join(Job)

        .join(CandidateProfile)

        .join(User)

        .filter(
            Job.company_id == company_id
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


            "candidate_profile_id": (
                application.candidate_profile.id
            ),


            "candidate_name": (
                application.candidate_profile.user.name
            ),


            "candidate_email": (
                application.candidate_profile.user.email
            ),


            # IMPORTANT:
            # Use submitted application resume,
            # not profile resume.
            "resume_url": application.resume_url,


            "cover_letter": application.cover_letter,


            "status": application.status,


            "created_at": application.created_at,

        }


        for application in applications

    ]







def get_employer_application_by_id(
    db: Session,
    company_id: int,
    application_id: UUID,
):

    application = (

        db.query(Application)

        .join(Job)

        .join(CandidateProfile)

        .join(User)

        .filter(

            Application.id == application_id,

            Job.company_id == company_id,

        )

        .first()

    )



    if not application:
        return None



    profile = application.candidate_profile


    return {

        "id": application.id,


        "job_id": application.job.id,


        "job_title": application.job.title,


        "candidate_profile_id": (
            application.candidate_profile.id
        ),


        "candidate_name": (
            application.candidate_profile.user.name
        ),


        "candidate_email": (
            application.candidate_profile.user.email
        ),


        "resume_url": application.resume_url,


        "cover_letter": application.cover_letter,


        "status": application.status,


        "created_at": application.created_at,



        # Candidate profile information

        "candidate_headline": (
            application.candidate_profile.headline
        ),


        "candidate_bio": (
            application.candidate_profile.bio
        ),


        "candidate_location": (
            application.candidate_profile.location
        ),



        # Skills

        "skills": [
            skill.name
            for skill in application.candidate_profile.skills
        ],



        # Education

        "education": [

            {
                "institution": item.institution,
                "degree": item.degree,
                "field_of_study": item.field_of_study,
                "start_year": item.start_year,
                "end_year": item.end_year,
            }

            for item in application.candidate_profile.education

        ],



        # Work Experience

        "work_experience": [

            {
                "company_name": item.company_name,
                "role": item.role,
                "description": item.description,
                "start_date": item.start_date,
                "end_date": item.end_date,
            }

            for item in application.candidate_profile.work_experience

        ],



        # Certifications

        "certifications": [

            {
                "name": item.name,
                "issuer": item.issuer,
                "issued_year": item.issued_year,
            }

            for item in application.candidate_profile.certifications

        ],

    }







def update_application_status(
    db: Session,
    application: Application,
    new_status: str,
):

    allowed_statuses = {
        "reviewing",
        "accepted",
        "rejected",
    }


    if new_status not in allowed_statuses:

        raise ValueError(
            "Invalid application status"
        )



    current_status = application.status



    allowed_transitions = {

        "submitted": [
            "reviewing",
        ],


        "reviewing": [
            "accepted",
            "rejected",
        ],


        "accepted": [],


        "rejected": [],

    }




    if new_status not in allowed_transitions.get(
        current_status,
        [],
    ):

        raise ValueError(
            f"Cannot move application from {current_status} to {new_status}"
        )



    application.status = new_status


    db.commit()

    db.refresh(application)


    return application