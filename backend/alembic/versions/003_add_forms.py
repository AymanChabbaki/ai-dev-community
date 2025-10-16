"""Add forms tables

Revision ID: 003_add_forms
Revises: 002_add_new_features
Create Date: 2025-10-16

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql
from sqlalchemy import inspect

# revision identifiers, used by Alembic.
revision = '003_add_forms'
down_revision = '002_add_new_features'
depends_on = None


def table_exists(table_name: str) -> bool:
    """Check if a table exists in the database"""
    bind = op.get_bind()
    inspector = inspect(bind)
    return table_name in inspector.get_table_names()


def upgrade() -> None:
    # Create forms table
    if not table_exists('forms'):
        op.create_table('forms',
            sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('title', sa.String(length=255), nullable=False),
            sa.Column('description', sa.Text(), nullable=True),
            sa.Column('created_by', postgresql.UUID(as_uuid=True), nullable=True),
            sa.Column('created_at', sa.DateTime(), nullable=True),
            sa.Column('closes_at', sa.DateTime(), nullable=True),
            sa.Column('is_active', sa.Boolean(), nullable=True),
            sa.Column('fields', postgresql.JSON(astext_type=sa.Text()), nullable=False),
            sa.Column('settings', postgresql.JSON(astext_type=sa.Text()), nullable=True),
            sa.ForeignKeyConstraint(['created_by'], ['users.id'], ondelete='CASCADE'),
            sa.PrimaryKeyConstraint('id')
        )
    
    # Create form_submissions table
    if not table_exists('form_submissions'):
        op.create_table('form_submissions',
            sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('form_id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('user_id', postgresql.UUID(as_uuid=True), nullable=True),
            sa.Column('submitted_at', sa.DateTime(), nullable=True),
            sa.Column('data', postgresql.JSON(astext_type=sa.Text()), nullable=False),
            sa.ForeignKeyConstraint(['form_id'], ['forms.id'], ondelete='CASCADE'),
            sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
            sa.PrimaryKeyConstraint('id')
        )


def downgrade() -> None:
    op.drop_table('form_submissions')
    op.drop_table('forms')
