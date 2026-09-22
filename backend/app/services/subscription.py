from sqlalchemy.orm import Session

from app.models.subscription_plan import SubscriptionPlan
from app.models.subscription import Subscription
from app.models.enums import SubscriptionStatus



def get_active_plans(
    db: Session,
):

    return (
        db.query(SubscriptionPlan)
        .filter(
            SubscriptionPlan.active == True
        )
        .all()
    )





def get_company_subscription(
    db: Session,
    company_id: int,
):

    return (
        db.query(Subscription)
        .filter(
            Subscription.company_id == company_id,
            Subscription.status == SubscriptionStatus.ACTIVE,
        )
        .order_by(
            Subscription.created_at.desc()
        )
        .first()
    )







def cancel_company_subscription(
    db: Session,
    company_id: int,
):


    subscription = (
        db.query(Subscription)
        .filter(
            Subscription.company_id == company_id,
            Subscription.status == SubscriptionStatus.ACTIVE,
        )
        .first()
    )



    if not subscription:

        return None




    subscription.cancel_at_period_end = True



    db.commit()

    db.refresh(subscription)



    return subscription