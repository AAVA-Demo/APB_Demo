"""Create rate_limit_counters table

Revision ID: 004
Create Date: 2027-01-15 11:30:00
"""

from alembic import op
import sqlalchemy as sa

revision = '004'
down_revision = '003'
branch_labels = None
depends_on = None

def upgrade():
    op.create_table(
        'rate_limit_counters',
        sa.Column('id', sa.String(36), primary_key=True),
        sa.Column('identifier_hash', sa.String(256), nullable=False, unique=True, index=True),
        sa.Column('counter', sa.Integer(), nullable=False, default=0),
        sa.Column('window_start', sa.DateTime(), nullable=False),
        sa.Column('window_end', sa.DateTime(), nullable=False)
    )

def downgrade():
    op.drop_table('rate_limit_counters')