import stripe

from sqlalchemy.orm import Session

from app.models.subscription_plan import SubscriptionPlan
from app.models.company import Company
from app.models.user import User
from app.models.payment import Payment
from app.models.subscription import Subscription

from app.core.config import settings


stripe.api_key = settings.STRIPE_SECRET_KEY



def create_checkout_session(
    plan: SubscriptionPlan,
    company: Company,
    user: User,
):


    if plan.stripe_price_id:

        line_items = [
            {
                "price": plan.stripe_price_id,
                "quantity": 1,
            }
        ]


    else:

        line_items = [
            {
                "price_data": {

                    "currency": plan.currency.lower(),

                    "product_data": {
                        "name": plan.name,
                    },


                    "unit_amount": plan.price * 100,


                    "recurring": {
                        "interval": plan.billing_interval,
                    },

                },

                "quantity": 1,
            }
        ]



    session = stripe.checkout.Session.create(

        mode="subscription",


        customer_email=user.email,


        line_items=line_items,



        metadata={

            "company_id": str(company.id),

            "plan_id": str(plan.id),

            "user_id": str(user.id),

        },


        success_url=settings.STRIPE_SUCCESS_URL,

        cancel_url=settings.STRIPE_CANCEL_URL,

    )


    return session.url


def get_company_payments(
    db: Session,
    company_id: int,
):

    return (
        db.query(Payment)
        .join(
            Subscription,
            Payment.subscription_id == Subscription.id
        )
        .filter(
            Subscription.company_id == company_id
        )
        .order_by(
            Payment.created_at.desc()
        )
        .all()
    )