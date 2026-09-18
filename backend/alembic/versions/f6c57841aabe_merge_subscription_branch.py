"""merge subscription branch

Revision ID: f6c57841aabe
Revises: 992d30aa5330, 9f4219b2c26e
Create Date: 2026-09-16 16:53:35.299430

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'f6c57841aabe'
down_revision: Union[str, Sequence[str], None] = ('992d30aa5330', '9f4219b2c26e')
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
