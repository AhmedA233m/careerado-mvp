import stripe

from app.models.subscription_plan import SubscriptionPlan
from app.models.company import Company
from app.models.user import User

from app.core.config import settings


stripe.api_key = settings.STRIPE_SECRET_KEY



def create_checkout_session(
    plan: SubscriptionPlan,
    company: Company,
    user: User,
):


    session = stripe.checkout.Session.create(

        mode="subscription",


        customer_email=user.email,


        line_items=[
            {
                "price_data": {

                    "currency": "usd",

                    "product_data": {
                        "name": plan.name,
                    },


                    "unit_amount": plan.price * 100,


                    "recurring": {
                        "interval": "month"
                    },

                },

                "quantity": 1,
            }
        ],



        metadata={

            "company_id": str(company.id),

            "plan_id": str(plan.id),

            "user_id": str(user.id),

        },



        success_url=settings.STRIPE_SUCCESS_URL,

        cancel_url=settings.STRIPE_CANCEL_URL,

    )


    return session.url