"""add database indexes

Revision ID: 66001fd94426
Revises: aad8f6ceffa8
Create Date: 2026-09-07 19:30:29.691149

"""
from typing import Sequence, Union

from alembic import op


# revision identifiers, used by Alembic.
revision: str = '66001fd94426'
down_revision: Union[str, Sequence[str], None] = 'aad8f6ceffa8'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.create_index(
        "ix_companies_owner_id",
        "companies",
        ["owner_id"],
    )

    op.create_index(
        "ix_jobs_company_id",
        "jobs",
        ["company_id"],
    )

    op.create_index(
        "ix_jobs_status",
        "jobs",
        ["status"],
    )

    op.create_index(
        "ix_applications_job_id",
        "applications",
        ["job_id"],
    )

    op.create_index(
        "ix_subscriptions_company_status",
        "subscriptions",
        ["company_id", "status"],
    )

    op.create_index(
        "ix_payments_subscription_id",
        "payments",
        ["subscription_id"],
    )


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_index("ix_payments_subscription_id", table_name="payments")

    op.drop_index(
        "ix_subscriptions_company_status",
        table_name="subscriptions",
    )

    op.drop_index(
        "ix_applications_job_id",
        table_name="applications",
    )

    op.drop_index(
        "ix_jobs_status",
        table_name="jobs",
    )

    op.drop_index(
        "ix_jobs_company_id",
        table_name="jobs",
    )

    op.drop_index(
        "ix_companies_owner_id",
        table_name="companies",
    )
