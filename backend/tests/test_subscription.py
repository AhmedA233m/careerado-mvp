from datetime import datetime, timezone, timedelta


from app.models.subscription import Subscription
from app.models.enums import SubscriptionStatus


from app.services.subscription import (
    get_company_subscription,
    cancel_company_subscription,
)





def create_active_subscription(
    db,
    company,
    business_plan,
):

    subscription = Subscription(
        company_id=company.id,
        plan_id=business_plan.id,
        status=SubscriptionStatus.ACTIVE,
        started_at=datetime.now(timezone.utc),
        expires_at=(
            datetime.now(timezone.utc)
            +
            timedelta(days=30)
        ),
        cancel_at_period_end=False,
    )


    db.add(subscription)

    db.commit()

    db.refresh(subscription)


    return subscription





def test_get_company_subscription(
    db,
    company,
    business_plan,
):


    subscription = create_active_subscription(
        db,
        company,
        business_plan,
    )



    result = get_company_subscription(
        db,
        company.id,
    )



    assert result is not None


    assert (
        result.id
        ==
        subscription.id
    )


    assert (
        result.status
        ==
        SubscriptionStatus.ACTIVE
    )







def test_get_company_subscription_ignores_cancelled(
    db,
    company,
    business_plan,
):


    subscription = create_active_subscription(
        db,
        company,
        business_plan,
    )



    subscription.status = (
        SubscriptionStatus.CANCELLED
    )


    db.commit()



    result = get_company_subscription(
        db,
        company.id,
    )



    assert result is None







def test_cancel_company_subscription(
    db,
    company,
    business_plan,
):


    subscription = create_active_subscription(
        db,
        company,
        business_plan,
    )



    result = cancel_company_subscription(
        db,
        company.id,
    )



    assert result is not None



    assert (
        result.cancel_at_period_end
        is True
    )



    assert (
        result.id
        ==
        subscription.id
    )







def test_cancel_company_subscription_without_subscription(
    db,
    company,
):


    result = cancel_company_subscription(
        db,
        company.id,
    )


    assert result is None