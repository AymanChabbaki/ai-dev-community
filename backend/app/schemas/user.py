from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime
import uuid
from enum import Enum


class UserRole(str, Enum):
    SUPER_ADMIN = "super_admin"
    RESPONSABLE_MEDIA = "responsable_media"
    RESPONSABLE_DEV_AI = "responsable_dev_ai"
    RESPONSABLE_EVENTS = "responsable_events"
    RESPONSABLE_COMMUNITY = "responsable_community"
    MODERATOR = "moderator"
    MEMBER = "member"


class UserBase(BaseModel):
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=100)
    full_name: Optional[str] = None
    bio: Optional[str] = None
    position: Optional[str] = None


class UserCreate(UserBase):
    password: str = Field(..., min_length=6)
    role: Optional[UserRole] = UserRole.MEMBER


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(UserBase):
    id: uuid.UUID
    is_active: bool
    is_superuser: bool
    role: UserRole
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    email: Optional[str] = None
