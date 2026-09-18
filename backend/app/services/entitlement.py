from sqlalchemy.orm import Session

from app.models.subscription import Subscription
from app.models.job import Job
from app.models.enums import SubscriptionStatus



def get_active_subscription(
    db: Session,
    company_id: int,
):

    return (
        db.query(Subscription)
        .filter(
            Subscription.company_id == company_id,
            Subscription.status == SubscriptionStatus.ACTIVE,
        )
        .first()
    )



def get_job_limit(
    db: Session,
    company_id: int,
):

    subscription = get_active_subscription(
        db,
        company_id,
    )


    # No active subscription = Free plan
    if not subscription:

        return 3



    if not subscription.plan.features:

        return 3



    feature = subscription.plan.features[0]


    return feature.job_limit




def can_create_job(
    db: Session,
    company_id: int,
):

    job_limit = get_job_limit(
        db,
        company_id,
    )


    # Unlimited plan
    if job_limit == -1:

        return True



    active_jobs = (
        db.query(Job)
        .filter(
            Job.company_id == company_id,
            Job.status.in_(
                [
                    "draft",
                    "published",
                ]
            ),
        )
        .count()
    )


    return active_jobs < job_limit