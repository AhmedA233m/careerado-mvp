from datetime import datetime, timezone, timedelta

import pytest

from app.models.subscription import Subscription
from app.models.payment import Payment

from app.models.enums import (
    SubscriptionStatus,
    PaymentStatus,
)

from app.services.webhook import (
    handle_checkout_completed,
)





class MockMetadata:


    def __init__(
        self,
        data,
    ):
        self.data = data



    def to_dict(
        self,
    ):
        return self.data





class MockStripeSession:


    def __init__(
        self,
        session_id,
        metadata,
    ):

        self.id = session_id

        self.metadata = MockMetadata(
            metadata
        )





def test_checkout_completed_creates_subscription_and_payment(
    db,
    company,
    business_plan,
):


    session = MockStripeSession(

        session_id="checkout_test_001",

        metadata={

            "company_id": str(company.id),

            "plan_id": str(business_plan.id),

        }

    )



    subscription = handle_checkout_completed(
        db,
        session,
    )



    assert subscription is not None


    assert subscription.company_id == company.id


    assert subscription.plan_id == business_plan.id


    assert (
        subscription.status
        ==
        SubscriptionStatus.ACTIVE
    )



    payment = (
        db.query(Payment)
        .filter(
            Payment.transaction_id
            ==
            "checkout_test_001"
        )
        .first()
    )



    assert payment is not None


    assert (
        payment.status
        ==
        PaymentStatus.SUCCESS
    )


    assert (
        payment.provider
        ==
        "stripe"
    )





def test_checkout_completed_cancels_existing_subscription(
    db,
    company,
    free_plan,
    business_plan,
):


    old_subscription = Subscription(

        company_id=company.id,

        plan_id=free_plan.id,

        status=SubscriptionStatus.ACTIVE,

        started_at=datetime.now(
            timezone.utc
        ),

        expires_at=datetime.now(
            timezone.utc
        )
        +
        timedelta(days=30),

    )



    db.add(
        old_subscription
    )

    db.commit()



    session = MockStripeSession(

        session_id="checkout_upgrade_001",

        metadata={

            "company_id": str(company.id),

            "plan_id": str(business_plan.id),

        }

    )



    new_subscription = handle_checkout_completed(
        db,
        session,
    )



    db.refresh(
        old_subscription
    )



    assert (
        old_subscription.status
        ==
        SubscriptionStatus.CANCELLED
    )



    assert (
        new_subscription.status
        ==
        SubscriptionStatus.ACTIVE
    )





def test_duplicate_checkout_does_not_create_duplicate_payment(
    db,
    company,
    business_plan,
):


    session = MockStripeSession(

        session_id="duplicate_checkout",

        metadata={

            "company_id": str(company.id),

            "plan_id": str(business_plan.id),

        }

    )



    first = handle_checkout_completed(
        db,
        session,
    )


    second = handle_checkout_completed(
        db,
        session,
    )



    payments = (
        db.query(Payment)
        .filter(
            Payment.transaction_id
            ==
            "duplicate_checkout"
        )
        .all()
    )



    subscriptions = (
        db.query(Subscription)
        .filter(
            Subscription.company_id
            ==
            company.id
        )
        .all()
    )



    assert first.id == second.id


    assert len(payments) == 1


    assert len(subscriptions) == 1





def test_checkout_missing_metadata(
    db,
):


    session = MockStripeSession(

        session_id="invalid_checkout",

        metadata={}

    )



    with pytest.raises(
        ValueError
    ):

        handle_checkout_completed(
            db,
            session,
        )



def test_upgrade_leaves_only_one_active_subscription(
    db,
    company,
    free_plan,
    business_plan,
):


    old_subscription = Subscription(

        company_id=company.id,

        plan_id=free_plan.id,

        status=SubscriptionStatus.ACTIVE,

        started_at=datetime.now(
            timezone.utc
        ),

        expires_at=datetime.now(
            timezone.utc
        )
        +
        timedelta(days=30),

    )


    db.add(
        old_subscription
    )

    db.commit()



    session = MockStripeSession(

        session_id="upgrade_single_active_test",

        metadata={

            "company_id": str(company.id),

            "plan_id": str(business_plan.id),

        }

    )



    new_subscription = handle_checkout_completed(
        db,
        session,
    )



    active_subscriptions = (
        db.query(Subscription)
        .filter(
            Subscription.company_id == company.id,
            Subscription.status == SubscriptionStatus.ACTIVE,
        )
        .all()
    )



    assert len(active_subscriptions) == 1



    assert (
        active_subscriptions[0].id
        ==
        new_subscription.id
    )



    assert (
        active_subscriptions[0].plan_id
        ==
        business_plan.id
    )