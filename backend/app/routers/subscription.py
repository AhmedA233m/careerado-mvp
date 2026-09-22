from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
)

from sqlalchemy.orm import Session


from app.database.dependencies import get_db

from app.core.permissions import require_employer

from app.models.user import User

from app.models.subscription_plan import SubscriptionPlan


from app.schemas.payment import (
    CheckoutRequest,
    CheckoutResponse,
    PaymentResponse,
)
from app.schemas.subscription import (
    CurrentSubscriptionResponse,
)



from app.services.payment import (
    create_checkout_session,
    get_company_payments,
)
from app.services.subscription import (
    get_company_subscription,
    cancel_company_subscription,
)



router = APIRouter(
    prefix="/subscription",
    tags=["Subscription"],
)





@router.post(
    "/checkout",
    response_model=CheckoutResponse,
)
def checkout(
    data: CheckoutRequest,
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):


    plan = (
        db.query(SubscriptionPlan)
        .filter(
            SubscriptionPlan.id == data.plan_id,
            SubscriptionPlan.active == True,
        )
        .first()
    )


    if not plan:

        raise HTTPException(
            status_code=404,
            detail="Plan not found",
        )


    company = current_user.company


    if not company:

        raise HTTPException(
            status_code=404,
            detail="Company profile required",
        )



    url = create_checkout_session(
        plan,
        company,
        current_user,
    )


    return {
        "checkout_url": url
    }





@router.get(
    "/current",
    response_model=CurrentSubscriptionResponse | None,
)
def current_subscription(
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):

    company = current_user.company


    if not company:
        return None


    return get_company_subscription(
        db,
        company.id,
    )





@router.post(
    "/cancel",
    response_model=CurrentSubscriptionResponse | None,
)
def cancel_subscription(
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):


    company = current_user.company


    if not company:
        return None



    return cancel_company_subscription(
        db,
        company.id,
    )



@router.get(
    "/payments",
    response_model=list[PaymentResponse],
)
def payments(
    current_user: User = Depends(require_employer),
    db: Session = Depends(get_db),
):

    company = current_user.company


    if not company:
        return []


    return get_company_payments(
        db,
        company.id,
    )

