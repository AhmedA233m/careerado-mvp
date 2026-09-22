from datetime import datetime
from uuid import UUID

from pydantic import BaseModel



class PlanFeatureResponse(BaseModel):

    job_limit: int

    featured_jobs: bool

    analytics: bool


    class Config:
        from_attributes = True





class SubscriptionPlanResponse(BaseModel):

    id: UUID

    name: str

    description: str | None = None

    price: int

    currency: str

    billing_interval: str

    stripe_price_id: str | None = None

    features: list[PlanFeatureResponse] = []


    class Config:
        from_attributes = True





class CurrentSubscriptionResponse(BaseModel):

    id: UUID

    status: str

    started_at: datetime

    expires_at: datetime | None

    cancel_at_period_end: bool

    plan: SubscriptionPlanResponse


    class Config:
        from_attributes = True