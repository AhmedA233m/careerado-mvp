from uuid import UUID, uuid4

from sqlalchemy import Boolean, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base, TimestampMixin


class PlanFeature(Base, TimestampMixin):
    __tablename__ = "plan_features"

    id: Mapped[UUID] = mapped_column(
        primary_key=True,
        default=uuid4,
    )

    plan_id: Mapped[UUID] = mapped_column(
        ForeignKey("subscription_plans.id"),
        nullable=False,
    )

    job_limit: Mapped[int] = mapped_column(
        Integer,
        default=1,
        nullable=False,
    )

    featured_jobs: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False,
    )

    analytics: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False,
    )

    plan = relationship(
        "SubscriptionPlan",
        back_populates="features",
    )