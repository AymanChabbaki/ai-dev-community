from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
from datetime import datetime
from uuid import UUID


class FormFieldSchema(BaseModel):
    id: str
    type: str  # text, email, number, textarea, select, radio, checkbox, date
    label: str
    placeholder: Optional[str] = None
    required: bool = False
    options: Optional[List[str]] = None  # For select, radio, checkbox
    validation: Optional[Dict[str, Any]] = None


class FormCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=255)
    description: Optional[str] = None
    closes_at: Optional[datetime] = None
    fields: List[FormFieldSchema]
    settings: Optional[Dict[str, Any]] = {}


class FormUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=3, max_length=255)
    description: Optional[str] = None
    closes_at: Optional[datetime] = None
    is_active: Optional[bool] = None
    fields: Optional[List[FormFieldSchema]] = None
    settings: Optional[Dict[str, Any]] = None


class FormResponse(BaseModel):
    id: UUID
    title: str
    description: Optional[str]
    created_at: datetime
    closes_at: Optional[datetime]
    is_active: bool
    fields: List[Dict[str, Any]]
    settings: Dict[str, Any]
    submission_count: Optional[int] = 0

    class Config:
        from_attributes = True


class FormSubmissionCreate(BaseModel):
    data: Dict[str, Any]


class FormSubmissionResponse(BaseModel):
    id: UUID
    form_id: UUID
    user_id: Optional[UUID]
    submitted_at: datetime
    data: Dict[str, Any]

    class Config:
        from_attributes = True
