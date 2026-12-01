"""create enquiries table

Revision ID: 20261201_0001
Revises:
Create Date: 2026-12-01 21:23:00

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '20261201_0001'
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Create enquiries table and created_at index."""
    op.create_table(
        'enquiries',
        sa.Column('id', sa.Uuid(), nullable=False),
        sa.Column('name', sa.String(length=120), nullable=False),
        sa.Column('company', sa.String(length=160), nullable=True),
        sa.Column('email', sa.String(length=254), nullable=False),
        sa.Column('phone', sa.String(length=30), nullable=True),
        sa.Column('area_of_interest', sa.String(length=100), nullable=False),
        sa.Column('message', sa.Text(), nullable=False),
        sa.Column('privacy_consent', sa.Boolean(), nullable=False),
        sa.Column('source_page', sa.String(length=255), nullable=True),
        sa.Column(
            'status',
            sa.String(length=30),
            server_default='new',
            nullable=False,
        ),
        sa.Column(
            'created_at',
            sa.DateTime(timezone=True),
            server_default=sa.text('CURRENT_TIMESTAMP'),
            nullable=False,
        ),
        sa.Column(
            'updated_at',
            sa.DateTime(timezone=True),
            server_default=sa.text('CURRENT_TIMESTAMP'),
            nullable=False,
        ),
        sa.PrimaryKeyConstraint('id'),
    )
    op.create_index('ix_enquiries_created_at', 'enquiries', ['created_at'], unique=False)


def downgrade() -> None:
    """Drop enquiries table and created_at index."""
    op.drop_index('ix_enquiries_created_at', table_name='enquiries')
    op.drop_table('enquiries')
