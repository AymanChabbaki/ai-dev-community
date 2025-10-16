from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional
from uuid import UUID


class BadgeBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = None
    icon: str = "Award"  # Default lucide icon
    color: str = "indigo"
    criteria: Optional[str] = None


class BadgeCreate(BadgeBase):
    pass


class BadgeUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=100)
    description: Optional[str] = None
    icon: Optional[str] = None
    color: Optional[str] = None
    criteria: Optional[str] = None
    is_active: Optional[bool] = None


class BadgeResponse(BadgeBase):
    id: UUID
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class UserBadgeResponse(BaseModel):
    id: UUID
    badge: BadgeResponse
    earned_at: datetime
    is_visible: bool

    class Config:
        from_attributes = True
