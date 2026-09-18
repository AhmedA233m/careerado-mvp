from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session


from app.database.dependencies import get_db


from app.schemas.subscription import (
    SubscriptionPlanResponse,
)


from app.services.subscription import (
    get_active_plans,
)



router = APIRouter(
    prefix="/plans",
    tags=["Subscription Plans"],
)





@router.get(
    "",
    response_model=list[SubscriptionPlanResponse],
)
def list_plans(
    db: Session = Depends(get_db),
):

    return get_active_plans(
        db
    )