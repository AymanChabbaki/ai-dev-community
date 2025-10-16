from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional, List
from uuid import UUID


class PollOptionBase(BaseModel):
    option_text: str = Field(..., min_length=1, max_length=255)


class PollOptionCreate(PollOptionBase):
    pass


class PollOptionResponse(PollOptionBase):
    id: UUID
    votes_count: int

    class Config:
        from_attributes = True


class PollBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    description: Optional[str] = None
    closes_at: Optional[datetime] = None


class PollCreate(PollBase):
    options: List[PollOptionCreate] = Field(..., min_items=2)


class PollResponse(PollBase):
    id: UUID
    created_by: UUID
    created_at: datetime
    is_active: int
    options: List[PollOptionResponse] = []

    class Config:
        from_attributes = True


class VoteCreate(BaseModel):
    option_id: UUID


class VoteResponse(BaseModel):
    success: bool
    message: str
    poll: Optional[PollResponse] = None
