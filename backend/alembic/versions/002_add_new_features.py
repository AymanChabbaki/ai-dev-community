"""Add badges, registrations, and polls tables

Revision ID: 002_add_new_features
Revises: 
Create Date: 2025-10-16

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql
from sqlalchemy import inspect

# revision identifiers, used by Alembic.
revision = '002_add_new_features'
down_revision = None
depends_on = None


def table_exists(table_name: str) -> bool:
    """Check if a table exists in the database"""
    bind = op.get_bind()
    inspector = inspect(bind)
    return table_name in inspector.get_table_names()


def upgrade() -> None:
    # Create badges table
    if not table_exists('badges'):
        op.create_table('badges',
            sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('name', sa.String(length=100), nullable=False),
            sa.Column('description', sa.Text(), nullable=True),
            sa.Column('icon', sa.String(length=50), nullable=True),
            sa.Column('color', sa.String(length=50), nullable=True),
            sa.Column('criteria', sa.Text(), nullable=True),
            sa.Column('is_active', sa.Boolean(), nullable=True),
            sa.Column('created_at', sa.DateTime(), nullable=True),
            sa.PrimaryKeyConstraint('id'),
            sa.UniqueConstraint('name')
        )
    
    # Create user_badges table
    if not table_exists('user_badges'):
        op.create_table('user_badges',
            sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('user_id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('badge_id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('earned_at', sa.DateTime(), nullable=True),
            sa.Column('is_visible', sa.Boolean(), nullable=True),
            sa.ForeignKeyConstraint(['badge_id'], ['badges.id'], ondelete='CASCADE'),
            sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
            sa.PrimaryKeyConstraint('id')
        )
    
    # Create event_registrations table (skip if exists)
    if not table_exists('event_registrations'):
        op.create_table('event_registrations',
            sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('event_id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('user_id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('qr_code', sa.String(length=255), nullable=True),
            sa.Column('registered_at', sa.DateTime(), nullable=True),
            sa.Column('checked_in', sa.Boolean(), nullable=True),
            sa.Column('checked_in_at', sa.DateTime(), nullable=True),
            sa.Column('notes', sa.Text(), nullable=True),
            sa.ForeignKeyConstraint(['event_id'], ['events.id'], ondelete='CASCADE'),
            sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
            sa.PrimaryKeyConstraint('id'),
            sa.UniqueConstraint('qr_code')
        )
    
    # Create polls table
    if not table_exists('polls'):
        op.create_table('polls',
            sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('title', sa.String(length=255), nullable=False),
            sa.Column('description', sa.Text(), nullable=True),
            sa.Column('created_by', postgresql.UUID(as_uuid=True), nullable=True),
            sa.Column('created_at', sa.DateTime(), nullable=True),
            sa.Column('closes_at', sa.DateTime(), nullable=True),
            sa.Column('is_active', sa.Integer(), nullable=True),
            sa.ForeignKeyConstraint(['created_by'], ['users.id'], ondelete='CASCADE'),
            sa.PrimaryKeyConstraint('id')
        )
    
    # Create poll_options table
    if not table_exists('poll_options'):
        op.create_table('poll_options',
            sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('poll_id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('option_text', sa.String(length=255), nullable=False),
            sa.Column('votes_count', sa.Integer(), nullable=True),
            sa.ForeignKeyConstraint(['poll_id'], ['polls.id'], ondelete='CASCADE'),
            sa.PrimaryKeyConstraint('id')
        )
    
    # Create poll_votes table
    if not table_exists('poll_votes'):
        op.create_table('poll_votes',
            sa.Column('id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('poll_id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('option_id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('user_id', postgresql.UUID(as_uuid=True), nullable=False),
            sa.Column('voted_at', sa.DateTime(), nullable=True),
            sa.ForeignKeyConstraint(['option_id'], ['poll_options.id'], ondelete='CASCADE'),
            sa.ForeignKeyConstraint(['poll_id'], ['polls.id'], ondelete='CASCADE'),
            sa.ForeignKeyConstraint(['user_id'], ['users.id'], ondelete='CASCADE'),
            sa.PrimaryKeyConstraint('id')
        )


def downgrade() -> None:
    op.drop_table('poll_votes')
    op.drop_table('poll_options')
    op.drop_table('polls')
    op.drop_table('event_registrations')
    op.drop_table('user_badges')
    op.drop_table('badges')
