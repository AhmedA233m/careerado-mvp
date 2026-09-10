from sqlalchemy.orm import Session

from app.models.company import Company
from app.models.user import User
from app.schemas.company import CompanyCreate


def get_company_by_owner(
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



def create_company(
    db: Session,
    owner_id,
    data: CompanyCreate,
):
    existing_company = (
        get_company_by_owner(
            db,
            owner_id,
        )
    )


    if existing_company:
        raise ValueError(
            "Employer already has a company"
        )


    company = Company(
        owner_id=owner_id,
        name=data.name,
        description=data.description,
        industry=data.industry,
        location=data.location,
    )


    db.add(company)

    db.commit()

    db.refresh(company)


    return company



def update_company(
    db: Session,
    company: Company,
    data: CompanyCreate,
):

    company.name = data.name
    company.description = data.description
    company.industry = data.industry
    company.location = data.location


    db.commit()

    db.refresh(company)


    return company