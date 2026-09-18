"""update subscription plan job limits

Revision ID: 9f4219b2c26e
Revises: 992d30aa5330
Create Date: 2026-09-16 16:46:54.680840

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "9f4219b2c26e"
down_revision: Union[str, Sequence[str], None] = "aad8f6ceffa8"
branch_labels = None
depends_on = None



def upgrade() -> None:

    connection = op.get_bind()


    connection.execute(
        sa.text(
            """
            UPDATE plan_features
            SET job_limit = 3
            WHERE plan_id IN (
                SELECT id
                FROM subscription_plans
                WHERE name = 'Free'
            );
            """
        )
    )


    connection.execute(
        sa.text(
            """
            UPDATE plan_features
            SET job_limit = 20
            WHERE plan_id IN (
                SELECT id
                FROM subscription_plans
                WHERE name = 'Professional'
            );
            """
        )
    )



def downgrade() -> None:

    connection = op.get_bind()


    connection.execute(
        sa.text(
            """
            UPDATE plan_features
            SET job_limit = 1
            WHERE plan_id IN (
                SELECT id
                FROM subscription_plans
                WHERE name = 'Free'
            );
            """
        )
    )


    connection.execute(
        sa.text(
            """
            UPDATE plan_features
            SET job_limit = 10
            WHERE plan_id IN (
                SELECT id
                FROM subscription_plans
                WHERE name = 'Professional'
            );
            """
        )
    )