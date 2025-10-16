from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from uuid import UUID


class EventRegistrationCreate(BaseModel):
    event_id: UUID


class EventRegistrationResponse(BaseModel):
    id: UUID
    event_id: UUID
    user_id: UUID
    qr_code: str
    registered_at: datetime
    checked_in: bool
    checked_in_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class CheckInRequest(BaseModel):
    qr_code: str


class CheckInResponse(BaseModel):
    success: bool
    message: str
    registration: Optional[EventRegistrationResponse] = None
