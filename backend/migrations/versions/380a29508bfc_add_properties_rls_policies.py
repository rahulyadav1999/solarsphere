
"""add properties RLS policies

Revision ID: 380a29508bfc
Revises: 726afa5222c8
"""

from alembic import op


revision = "380a29508bfc"
down_revision = "726afa5222c8"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.execute(
        "ALTER TABLE public.properties FORCE ROW LEVEL SECURITY"
    )

    op.execute(
        "DROP POLICY IF EXISTS properties_select_own "
        "ON public.properties"
    )
    op.execute(
        "DROP POLICY IF EXISTS properties_insert_own "
        "ON public.properties"
    )
    op.execute(
        "DROP POLICY IF EXISTS properties_update_own "
        "ON public.properties"
    )
    op.execute(
        "DROP POLICY IF EXISTS properties_delete_own "
        "ON public.properties"
    )

    op.execute("""
        CREATE POLICY properties_select_own
        ON public.properties
        FOR SELECT TO authenticated
        USING (owner_id = (SELECT auth.uid()))
    """)

    op.execute("""
        CREATE POLICY properties_insert_own
        ON public.properties
        FOR INSERT TO authenticated
        WITH CHECK (owner_id = (SELECT auth.uid()))
    """)

    op.execute("""
        CREATE POLICY properties_update_own
        ON public.properties
        FOR UPDATE TO authenticated
        USING (owner_id = (SELECT auth.uid()))
        WITH CHECK (owner_id = (SELECT auth.uid()))
    """)

    op.execute("""
        CREATE POLICY properties_delete_own
        ON public.properties
        FOR DELETE TO authenticated
        USING (owner_id = (SELECT auth.uid()))
    """)


def downgrade() -> None:
    op.execute(
        "DROP POLICY IF EXISTS properties_delete_own "
        "ON public.properties"
    )
    op.execute(
        "DROP POLICY IF EXISTS properties_update_own "
        "ON public.properties"
    )
    op.execute(
        "DROP POLICY IF EXISTS properties_insert_own "
        "ON public.properties"
    )
    op.execute(
        "DROP POLICY IF EXISTS properties_select_own "
        "ON public.properties"
    )

    op.execute(
        "ALTER TABLE public.properties NO FORCE ROW LEVEL SECURITY"
    )
