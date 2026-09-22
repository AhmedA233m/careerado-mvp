from datetime import datetime, timedelta, timezone

import stripe

from sqlalchemy.orm import Session

from app.models.subscription import Subscription
from app.models.payment import Payment
from app.models.subscription_plan import SubscriptionPlan

from app.models.enums import (
    SubscriptionStatus,
    PaymentStatus,
)



def handle_checkout_completed(
    db: Session,
    session: stripe.checkout.Session,
):

    existing_payment = (
        db.query(Payment)
        .filter(
            Payment.transaction_id == session.id
        )
        .first()
    )


    if existing_payment:

        return (
            db.query(Subscription)
            .filter(
                Subscription.id ==
                existing_payment.subscription_id
            )
            .first()
        )



    metadata = (
        session.metadata.to_dict()
        if session.metadata
        else {}
    )



    company_id = metadata.get(
        "company_id"
    )


    plan_id = metadata.get(
        "plan_id"
    )



    if not company_id or not plan_id:

        raise ValueError(
            "Missing checkout metadata"
        )



    plan = (
        db.query(SubscriptionPlan)
        .filter(
            SubscriptionPlan.id == plan_id,
            SubscriptionPlan.active == True,
        )
        .first()
    )



    if not plan:

        raise ValueError(
            "Subscription plan not found"
        )



    now = datetime.now(
        timezone.utc
    )


    active_subscriptions = (
        db.query(Subscription)
        .filter(
            Subscription.company_id == int(company_id),
            Subscription.status == SubscriptionStatus.ACTIVE,
        )
        .all()
    )


    for subscription in active_subscriptions:

        subscription.status = (
            SubscriptionStatus.CANCELLED
        )


    subscription = Subscription(
        company_id=int(company_id),
        plan_id=plan.id,
        status=SubscriptionStatus.ACTIVE,
        started_at=now,
        expires_at=now + timedelta(days=30),
    )



    db.add(subscription)

    db.flush()



    payment = Payment(
        subscription_id=subscription.id,
        amount=plan.price,
        currency=plan.currency,
        provider="stripe",
        transaction_id=session.id,
        status=PaymentStatus.SUCCESS,
    )



    db.add(payment)



    try:

        db.commit()


    except Exception:

        db.rollback()

        raise



    db.refresh(subscription)



    return subscription