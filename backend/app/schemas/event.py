from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid


class EventBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    description: Optional[str] = None
    event_date: datetime
    location: Optional[str] = Field(None, max_length=255)
    max_attendees: Optional[int] = Field(None, gt=0)


class EventCreate(EventBase):
    created_by: Optional[uuid.UUID] = None


class EventUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=255)
    description: Optional[str] = None
    event_date: Optional[datetime] = None
    location: Optional[str] = Field(None, max_length=255)
    max_attendees: Optional[int] = Field(None, gt=0)


class EventResponse(EventBase):
    id: uuid.UUID
    created_by: Optional[uuid.UUID]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
