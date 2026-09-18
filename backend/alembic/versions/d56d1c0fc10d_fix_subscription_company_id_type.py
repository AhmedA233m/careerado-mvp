"""fix subscription company id type

Revision ID: d56d1c0fc10d
Revises: f6c57841aabe
Create Date: 2026-09-16 20:15:35.977578

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'd56d1c0fc10d'
down_revision: Union[str, Sequence[str], None] = 'f6c57841aabe'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
