from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.core.permissions import require_employer
from app.models.user import User
from app.schemas.company import (
    CompanyCreate,
    CompanyResponse,
)
from app.services.company import (
    get_company_by_owner,
    create_company,
    update_company,
)


router = APIRouter(
    prefix="/employer/company",
    tags=["Employer Company"],
)



@router.get(
    "",
    response_model=CompanyResponse,
)
def get_my_company(
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):

    company = get_company_by_owner(
        db,
        current_user.id,
    )


    if not company:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Company not found",
        )


    return company



@router.post(
    "",
    response_model=CompanyResponse,
)
def create_my_company(
    data: CompanyCreate,
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):

    try:

        return create_company(
            db,
            current_user.id,
            data,
        )

    except ValueError as error:

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(error),
        )



@router.put(
    "",
    response_model=CompanyResponse,
)
def update_my_company(
    data: CompanyCreate,
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):

    company = get_company_by_owner(
        db,
        current_user.id,
    )


    if not company:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Company not found",
        )


    return update_company(
        db,
        company,
        data,
    )