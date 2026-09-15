from uuid import UUID

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    UploadFile,
    File,
    Form,
)
from sqlalchemy.orm import Session


from app.core.permissions import (
    require_candidate,
    require_employer,
)

from app.database.dependencies import get_db


from app.models.application import Application
from app.models.company import Company
from app.models.job import Job
from app.models.user import User


from app.schemas.application import (
    ApplicationCreate,
    ApplicationResponse,
    ApplicationStatusUpdate,
    CandidateApplicationResponse,
    EmployerApplicationResponse,
)


from app.services.application import (
    create_application,
    get_candidate_applications,
    get_candidate_profile_by_user_id,
    get_existing_application,
    get_employer_application_by_id,
    get_employer_applications,
    update_application_status,
)


from app.services.job import (
    get_published_job_model,
)

from app.services.storage import upload_file





router = APIRouter(
    tags=["Applications"],
)





def get_company_by_owner(
    db: Session,
    user_id,
):
    return (
        db.query(Company)
        .filter(
            Company.owner_id == user_id
        )
        .first()
    )






@router.post(
    "/jobs/{job_id}/apply",
    response_model=ApplicationResponse,
)
def apply_to_job(
    job_id: UUID,

    cover_letter: str | None = Form(None),

    resume: UploadFile = File(...),

    current_user: User = Depends(require_candidate),

    db: Session = Depends(get_db),
):

    candidate_profile = get_candidate_profile_by_user_id(
        db,
        current_user.id,
    )


    if not candidate_profile:
        raise HTTPException(
            status_code=400,
            detail="Candidate profile required before applying",
        )



    job = get_published_job_model(
        db,
        job_id,
    )


    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found",
        )



    existing_application = get_existing_application(
        db,
        candidate_profile.id,
        job_id,
    )


    if existing_application:
        raise HTTPException(
            status_code=400,
            detail="Already applied to this job",
        )



    allowed_types = {
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    }


    if resume.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, DOC, and DOCX files are allowed",
        )



    resume.file.seek(0, 2)

    file_size = resume.file.tell()

    resume.file.seek(0)



    if file_size > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="Resume must be smaller than 5MB",
        )



    uploaded = upload_file(
        resume,
        folder=f"applications/{current_user.id}/resumes",
    )



    return create_application(
        db,
        candidate_profile,
        job,
        cover_letter,
        uploaded["url"],
        uploaded["key"],
    )








@router.get(
    "/candidate/applications",
    response_model=list[CandidateApplicationResponse],
)
def list_candidate_applications(
    current_user: User = Depends(require_candidate),
    db: Session = Depends(get_db),
):

    candidate_profile = get_candidate_profile_by_user_id(
        db,
        current_user.id,
    )


    if not candidate_profile:
        raise HTTPException(
            status_code=404,
            detail="Candidate profile not found",
        )



    return get_candidate_applications(
        db,
        candidate_profile.id,
    )









@router.get(
    "/employer/applications",
    response_model=list[EmployerApplicationResponse],
)
def list_employer_applications(
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):

    company = get_company_by_owner(
        db,
        current_user.id,
    )


    if not company:
        raise HTTPException(
            status_code=404,
            detail="Company not found",
        )



    return get_employer_applications(
        db,
        company.id,
    )









@router.get(
    "/employer/applications/{application_id}",
    response_model=EmployerApplicationResponse,
)
def view_employer_application(
    application_id: UUID,
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):

    company = get_company_by_owner(
        db,
        current_user.id,
    )


    if not company:
        raise HTTPException(
            status_code=404,
            detail="Company not found",
        )



    application = get_employer_application_by_id(
        db,
        company.id,
        application_id,
    )



    if not application:
        raise HTTPException(
            status_code=404,
            detail="Application not found",
        )



    return application










@router.patch(
    "/employer/applications/{application_id}/status",
    response_model=ApplicationResponse,
)
def change_application_status(
    application_id: UUID,
    data: ApplicationStatusUpdate,
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):


    allowed_statuses = [
        "submitted",
        "reviewing",
        "accepted",
        "rejected",
    ]


    if data.status not in allowed_statuses:
        raise HTTPException(
            status_code=400,
            detail="Invalid application status",
        )



    company = get_company_by_owner(
        db,
        current_user.id,
    )



    if not company:
        raise HTTPException(
            status_code=404,
            detail="Company not found",
        )



    application = (
        db.query(Application)
        .join(Job)
        .filter(
            Application.id == application_id,
            Job.company_id == company.id,
        )
        .first()
    )



    if not application:
        raise HTTPException(
            status_code=404,
            detail="Application not found",
        )



    try:

        return update_application_status(
            db,
            application,
            data.status,
        )


    except ValueError as error:

        raise HTTPException(
            status_code=400,
            detail=str(error),
        )