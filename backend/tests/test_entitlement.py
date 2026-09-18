from app.models.subscription import Subscription
from app.models.job import Job

from app.models.enums import SubscriptionStatus

from app.services.entitlement import (
    get_job_limit,
    can_create_job,
)


from datetime import datetime, timezone, timedelta



def test_free_plan_job_limit(
    db,
    company,
    free_plan,
):

    subscription = Subscription(
        company_id=company.id,
        plan_id=free_plan.id,
        status=SubscriptionStatus.ACTIVE,
        started_at=datetime.now(timezone.utc),
        expires_at=datetime.now(timezone.utc)
        + timedelta(days=30),
    )


    db.add(subscription)


    for i in range(3):

        db.add(
            Job(
                company_id=company.id,
                title=f"Job {i}",
                employment_type="full_time",
                status="draft",
            )
        )


    db.commit()



    assert (
        get_job_limit(
            db,
            company.id,
        )
        == 3
    )



    assert (
        can_create_job(
            db,
            company.id,
        )
        is False
    )





def test_business_plan_unlimited_jobs(
    db,
    company,
    business_plan,
):

    subscription = Subscription(
        company_id=company.id,
        plan_id=business_plan.id,
        status=SubscriptionStatus.ACTIVE,
        started_at=datetime.now(timezone.utc),
        expires_at=datetime.now(timezone.utc)
        + timedelta(days=30),
    )


    db.add(subscription)

    db.commit()



    assert (
        get_job_limit(
            db,
            company.id,
        )
        == -1
    )



    assert (
        can_create_job(
            db,
            company.id,
        )
        is True
    )