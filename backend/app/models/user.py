from sqlalchemy import Column, String, Boolean, DateTime, Enum
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
import uuid
import enum
from app.core.database import Base


class UserRole(str, enum.Enum):
    SUPER_ADMIN = "super_admin"  # Administrateur/President du club
    RESPONSABLE_MEDIA = "responsable_media"  # Responsable Media
    RESPONSABLE_DEV_AI = "responsable_dev_ai"  # Responsable Dev & AI
    RESPONSABLE_EVENTS = "responsable_events"  # Responsable des événements
    RESPONSABLE_COMMUNITY = "responsable_community"  # Responsable communauté
    MODERATOR = "moderator"  # Modérateur
    MEMBER = "member"  # Membre standard


class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String(255), unique=True, nullable=False, index=True)
    username = Column(String(100), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255))
    is_active = Column(Boolean, default=True)
    is_superuser = Column(Boolean, default=False)  # Keep for backward compatibility
    role = Column(Enum(UserRole), default=UserRole.MEMBER, nullable=False)
    bio = Column(String(500))
    position = Column(String(100))  # Additional custom position/title
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
