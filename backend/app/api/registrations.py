from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID, uuid4
from datetime import datetime
from app.core.database import get_db
from app.models.event_registration import EventRegistration
from app.models.event import Event
from app.schemas.registration import (
    EventRegistrationCreate,
    EventRegistrationResponse,
    CheckInRequest,
    CheckInResponse
)

router = APIRouter()


def generate_qr_code(event_id: UUID, user_id: UUID) -> str:
    """Generate a unique QR code string for event registration"""
    return f"EVENT-{event_id}-USER-{user_id}-{uuid4().hex[:8]}"


@router.post("/", response_model=EventRegistrationResponse, status_code=status.HTTP_201_CREATED)
def register_for_event(
    registration: EventRegistrationCreate,
    db: Session = Depends(get_db)
):
    """Register a user for an event"""
    # TODO: Get user_id from JWT token
    # For now, using a dummy user_id
    user_id = UUID("00000000-0000-0000-0000-000000000001")
    
    # Check if event exists
    event = db.query(Event).filter(Event.id == registration.event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Check if user is already registered
    existing = db.query(EventRegistration).filter(
        EventRegistration.event_id == registration.event_id,
        EventRegistration.user_id == user_id
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Already registered for this event")
    
    # Check event capacity
    registrations_count = db.query(EventRegistration).filter(
        EventRegistration.event_id == registration.event_id
    ).count()
    
    if registrations_count >= event.max_attendees:
        raise HTTPException(status_code=400, detail="Event is full")
    
    # Create registration with QR code
    qr_code = generate_qr_code(registration.event_id, user_id)
    db_registration = EventRegistration(
        event_id=registration.event_id,
        user_id=user_id,
        qr_code=qr_code
    )
    
    db.add(db_registration)
    db.commit()
    db.refresh(db_registration)
    return db_registration


@router.get("/event/{event_id}", response_model=List[EventRegistrationResponse])
def get_event_registrations(
    event_id: UUID,
    db: Session = Depends(get_db)
):
    """Get all registrations for an event (admin only)"""
    # TODO: Add admin authentication check
    
    registrations = db.query(EventRegistration).filter(
        EventRegistration.event_id == event_id
    ).all()
    return registrations


@router.get("/user/{user_id}", response_model=List[EventRegistrationResponse])
def get_user_registrations(
    user_id: UUID,
    db: Session = Depends(get_db)
):
    """Get all registrations for a user"""
    registrations = db.query(EventRegistration).filter(
        EventRegistration.user_id == user_id
    ).all()
    return registrations


@router.post("/checkin", response_model=CheckInResponse)
def check_in_attendee(
    checkin: CheckInRequest,
    db: Session = Depends(get_db)
):
    """Check in an attendee using their QR code"""
    # Find registration by QR code
    registration = db.query(EventRegistration).filter(
        EventRegistration.qr_code == checkin.qr_code
    ).first()
    
    if not registration:
        return CheckInResponse(
            success=False,
            message="Invalid QR code",
            registration=None
        )
    
    if registration.checked_in:
        return CheckInResponse(
            success=False,
            message="Already checked in",
            registration=registration
        )
    
    # Update check-in status
    registration.checked_in = True
    registration.checked_in_at = datetime.utcnow()
    db.commit()
    db.refresh(registration)
    
    return CheckInResponse(
        success=True,
        message="Check-in successful",
        registration=registration
    )


@router.delete("/{registration_id}", status_code=status.HTTP_204_NO_CONTENT)
def cancel_registration(
    registration_id: UUID,
    db: Session = Depends(get_db)
):
    """Cancel an event registration"""
    # TODO: Get user_id from JWT token and verify ownership
    
    registration = db.query(EventRegistration).filter(
        EventRegistration.id == registration_id
    ).first()
    
    if not registration:
        raise HTTPException(status_code=404, detail="Registration not found")
    
    db.delete(registration)
    db.commit()
    return None
