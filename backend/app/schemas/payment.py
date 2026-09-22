from pydantic import BaseModel

from uuid import UUID

from datetime import datetime




class CheckoutRequest(
    BaseModel
):

    plan_id: UUID





class CheckoutResponse(
    BaseModel
):

    checkout_url: str






class PaymentResponse(
    BaseModel
):

    id: UUID

    amount: float

    currency: str

    provider: str

    status: str

    transaction_id: str | None = None

    created_at: datetime



    class Config:
        from_attributes = True