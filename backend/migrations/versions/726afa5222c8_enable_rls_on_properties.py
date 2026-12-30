"""enable RLS on properties

Revision ID: 726afa5222c8
Revises: 0f8b94f58b5a
"""

from alembic import op


revision = "726afa5222c8"
down_revision = "0f8b94f58b5a"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.execute(
        "ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY"
    )


def downgrade() -> None:
    op.execute(
        "ALTER TABLE public.properties DISABLE ROW LEVEL SECURITY"
    )
