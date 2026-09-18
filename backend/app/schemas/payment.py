from uuid import UUID

from pydantic import BaseModel



class CheckoutRequest(BaseModel):

    plan_id: UUID



class CheckoutResponse(BaseModel):

    checkout_url: str