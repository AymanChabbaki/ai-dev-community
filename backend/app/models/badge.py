from sqlalchemy import Column, String, DateTime, Text, Boolean
from sqlalchemy.dialects.postgresql import UUID
from datetime import datetime
import uuid
from app.core.database import Base


class Badge(Base):
    __tablename__ = "badges"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(100), nullable=False, unique=True)
    description = Column(Text)
    icon = Column(String(50))  # Icon name from lucide-react
    color = Column(String(50))  # Gradient colors
    criteria = Column(Text)  # Criteria to earn this badge
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
