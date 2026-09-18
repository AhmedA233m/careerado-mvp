import stripe

from fastapi import (
    APIRouter,
    Request,
    HTTPException,
)

from app.core.config import settings

from app.database.session import SessionLocal

from app.services.webhook import (
    handle_checkout_completed,
)



router = APIRouter(
    prefix="/webhooks",
    tags=["Webhooks"],
)



@router.post("/payment")
async def payment_webhook(
    request: Request,
):

    payload = await request.body()


    signature = request.headers.get(
        "stripe-signature"
    )


    try:

        event = stripe.Webhook.construct_event(
            payload,
            signature,
            settings.STRIPE_WEBHOOK_SECRET,
        )


    except Exception:

        raise HTTPException(
            status_code=400,
            detail="Invalid webhook",
        )


    if event["type"] == "checkout.session.completed":


        session = event["data"]["object"]


        db = SessionLocal()

        try:

            handle_checkout_completed(
                db,
                session,
            )

        finally:

            db.close()


    return {
        "status": "success"
    }