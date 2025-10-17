"""add user roles

Revision ID: 004_add_user_roles
Revises: 003_add_forms
Create Date: 2025-10-17

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '004_add_user_roles'
down_revision = '003_add_forms'
branch_labels = None
depends_on = None


def upgrade():
    # Create enum type for user roles
    user_role_enum = sa.Enum(
        'super_admin',
        'responsable_media',
        'responsable_dev_ai',
        'responsable_events',
        'responsable_community',
        'moderator',
        'member',
        name='userrole'
    )
    user_role_enum.create(op.get_bind(), checkfirst=True)
    
    # Add role column with default value 'member'
    op.add_column('users', sa.Column('role', user_role_enum, nullable=False, server_default='member'))
    
    # Add bio column for user description
    op.add_column('users', sa.Column('bio', sa.String(length=500), nullable=True))
    
    # Add position column for custom titles
    op.add_column('users', sa.Column('position', sa.String(length=100), nullable=True))
    
    # Update existing superusers to have super_admin role
    op.execute("""
        UPDATE users 
        SET role = 'super_admin' 
        WHERE is_superuser = true
    """)


def downgrade():
    # Remove the columns
    op.drop_column('users', 'position')
    op.drop_column('users', 'bio')
    op.drop_column('users', 'role')
    
    # Drop the enum type
    sa.Enum(name='userrole').drop(op.get_bind(), checkfirst=True)
