from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID
from app.core.database import get_db
from app.models.badge import Badge
from app.models.user_badge import UserBadge
from app.schemas.badge import BadgeCreate, BadgeUpdate, BadgeResponse, UserBadgeResponse

router = APIRouter()


@router.get("/", response_model=List[BadgeResponse])
def get_all_badges(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get all available badges"""
    badges = db.query(Badge).filter(Badge.is_active == True).offset(skip).limit(limit).all()
    return badges


@router.get("/{badge_id}", response_model=BadgeResponse)
def get_badge(badge_id: UUID, db: Session = Depends(get_db)):
    """Get a specific badge by ID"""
    badge = db.query(Badge).filter(Badge.id == badge_id).first()
    if not badge:
        raise HTTPException(status_code=404, detail="Badge not found")
    return badge


@router.post("/", response_model=BadgeResponse, status_code=status.HTTP_201_CREATED)
def create_badge(badge: BadgeCreate, db: Session = Depends(get_db)):
    """Create a new badge (admin only)"""
    # TODO: Add admin authentication check
    
    # Check if badge name already exists
    existing = db.query(Badge).filter(Badge.name == badge.name).first()
    if existing:
        raise HTTPException(status_code=400, detail="Badge with this name already exists")
    
    db_badge = Badge(**badge.model_dump())
    db.add(db_badge)
    db.commit()
    db.refresh(db_badge)
    return db_badge


@router.put("/{badge_id}", response_model=BadgeResponse)
def update_badge(
    badge_id: UUID,
    badge_update: BadgeUpdate,
    db: Session = Depends(get_db)
):
    """Update a badge (admin only)"""
    # TODO: Add admin authentication check
    
    db_badge = db.query(Badge).filter(Badge.id == badge_id).first()
    if not db_badge:
        raise HTTPException(status_code=404, detail="Badge not found")
    
    update_data = badge_update.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_badge, field, value)
    
    db.commit()
    db.refresh(db_badge)
    return db_badge


@router.delete("/{badge_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_badge(badge_id: UUID, db: Session = Depends(get_db)):
    """Soft delete a badge (admin only)"""
    # TODO: Add admin authentication check
    
    db_badge = db.query(Badge).filter(Badge.id == badge_id).first()
    if not db_badge:
        raise HTTPException(status_code=404, detail="Badge not found")
    
    db_badge.is_active = False
    db.commit()
    return None


@router.get("/user/{user_id}", response_model=List[BadgeResponse])
def get_user_badges(user_id: UUID, db: Session = Depends(get_db)):
    """Get all badges earned by a user"""
    user_badges = (
        db.query(Badge)
        .join(UserBadge)
        .filter(UserBadge.user_id == user_id, UserBadge.is_visible == True)
        .all()
    )
    return user_badges


@router.post("/award/{user_id}/{badge_id}", status_code=status.HTTP_201_CREATED)
def award_badge_to_user(
    user_id: UUID,
    badge_id: UUID,
    db: Session = Depends(get_db)
):
    """Award a badge to a user (admin only)"""
    # TODO: Add admin authentication check
    
    # Check if badge exists
    badge = db.query(Badge).filter(Badge.id == badge_id).first()
    if not badge:
        raise HTTPException(status_code=404, detail="Badge not found")
    
    # Check if user already has this badge
    existing = db.query(UserBadge).filter(
        UserBadge.user_id == user_id,
        UserBadge.badge_id == badge_id
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="User already has this badge")
    
    user_badge = UserBadge(user_id=user_id, badge_id=badge_id)
    db.add(user_badge)
    db.commit()
    db.refresh(user_badge)
    
    return {"message": "Badge awarded successfully", "badge": badge}
