from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.permissions import require_employer
from app.database.dependencies import get_db
from app.models.user import User
from app.models.company import Company
from app.schemas.employer_dashboard import (
    EmployerDashboardResponse,
)
from app.services.employer_dashboard import (
    get_employer_dashboard,
)


router = APIRouter(
    tags=["Employer Dashboard"],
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



@router.get(
    "/employer/dashboard",
    response_model=EmployerDashboardResponse,
)
def employer_dashboard(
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


    return get_employer_dashboard(
        db,
        company.id,
    )