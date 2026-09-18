from datetime import datetime, timezone

from sqlalchemy.orm import Session

from app.models.subscription import Subscription
from app.models.enums import SubscriptionStatus



def expire_subscriptions(
    db: Session,
):

    now = datetime.now(
        timezone.utc
    )


    subscriptions = (
        db.query(Subscription)
        .filter(
            Subscription.status == SubscriptionStatus.ACTIVE,
            Subscription.cancel_at_period_end == True,
            Subscription.expires_at <= now,
        )
        .all()
    )


    expired_count = 0


    for subscription in subscriptions:

        subscription.status = (
            SubscriptionStatus.EXPIRED
        )

        expired_count += 1



    db.commit()


    return expired_count