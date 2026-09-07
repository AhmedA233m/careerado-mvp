"""seed default subscription plans

Revision ID: aad8f6ceffa8
Revises: 3c90e4632bd9
Create Date: 2026-09-07 17:16:57.681867

"""

from typing import Sequence, Union
from uuid import uuid4

from alembic import op
import sqlalchemy as sa


revision: str = 'aad8f6ceffa8'
down_revision: Union[str, Sequence[str], None] = '3c90e4632bd9'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Seed default subscription plans."""

    subscription_plans = sa.table(
        "subscription_plans",
        sa.column("id", sa.UUID()),
        sa.column("name", sa.String()),
        sa.column("description", sa.String()),
        sa.column("price", sa.Integer()),
        sa.column("active", sa.Boolean()),
    )

    plan_features = sa.table(
        "plan_features",
        sa.column("id", sa.UUID()),
        sa.column("plan_id", sa.UUID()),
        sa.column("job_limit", sa.Integer()),
        sa.column("featured_jobs", sa.Boolean()),
        sa.column("analytics", sa.Boolean()),
    )

    free_id = uuid4()
    professional_id = uuid4()
    business_id = uuid4()

    op.execute(
        subscription_plans.insert().values(
            [
                {
                    "id": free_id,
                    "name": "Free",
                    "description": "Free employer plan",
                    "price": 0,
                    "active": True,
                },
                {
                    "id": professional_id,
                    "name": "Professional",
                    "description": "Professional employer plan",
                    "price": 999,
                    "active": True,
                },
                {
                    "id": business_id,
                    "name": "Business",
                    "description": "Business employer plan",
                    "price": 2999,
                    "active": True,
                },
            ]
        )
    )

    op.execute(
        plan_features.insert().values(
            [
                {
                    "id": uuid4(),
                    "plan_id": free_id,
                    "job_limit": 1,
                    "featured_jobs": False,
                    "analytics": False,
                },
                {
                    "id": uuid4(),
                    "plan_id": professional_id,
                    "job_limit": 10,
                    "featured_jobs": True,
                    "analytics": True,
                },
                {
                    "id": uuid4(),
                    "plan_id": business_id,
                    "job_limit": -1,
                    "featured_jobs": True,
                    "analytics": True,
                },
            ]
        )
    )


def downgrade() -> None:
    """Remove seeded subscription plans."""

    op.execute(
        """
        DELETE FROM plan_features;
        """
    )

    op.execute(
        """
        DELETE FROM subscription_plans
        WHERE name IN ('Free', 'Professional', 'Business');
        """
    )
