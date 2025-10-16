from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID
from datetime import datetime
from app.core.database import get_db
from app.models.poll import Poll, PollOption, PollVote
from app.schemas.poll import (
    PollCreate,
    PollResponse,
    VoteCreate,
    VoteResponse,
    PollOptionResponse
)

router = APIRouter()


@router.get("/", response_model=List[PollResponse])
def get_all_polls(
    skip: int = 0,
    limit: int = 100,
    active_only: bool = True,
    db: Session = Depends(get_db)
):
    """Get all polls"""
    query = db.query(Poll)
    
    if active_only:
        query = query.filter(Poll.is_active == 1)
    
    polls = query.offset(skip).limit(limit).all()
    
    # Load options for each poll
    for poll in polls:
        poll.options = db.query(PollOption).filter(PollOption.poll_id == poll.id).all()
    
    return polls


@router.get("/{poll_id}", response_model=PollResponse)
def get_poll(poll_id: UUID, db: Session = Depends(get_db)):
    """Get a specific poll by ID"""
    poll = db.query(Poll).filter(Poll.id == poll_id).first()
    if not poll:
        raise HTTPException(status_code=404, detail="Poll not found")
    
    # Load options
    poll.options = db.query(PollOption).filter(PollOption.poll_id == poll.id).all()
    
    return poll


@router.post("/", response_model=PollResponse, status_code=status.HTTP_201_CREATED)
def create_poll(poll: PollCreate, db: Session = Depends(get_db)):
    """Create a new poll"""
    # TODO: Get user_id from JWT token
    user_id = UUID("00000000-0000-0000-0000-000000000001")
    
    # Create poll
    db_poll = Poll(
        title=poll.title,
        description=poll.description,
        closes_at=poll.closes_at,
        created_by=user_id
    )
    db.add(db_poll)
    db.flush()  # Get the poll ID
    
    # Create options
    db_options = []
    for option in poll.options:
        db_option = PollOption(
            poll_id=db_poll.id,
            option_text=option.option_text
        )
        db.add(db_option)
        db_options.append(db_option)
    
    db.commit()
    db.refresh(db_poll)
    
    # Load options
    db_poll.options = db_options
    
    return db_poll


@router.post("/{poll_id}/vote", response_model=VoteResponse)
def vote_on_poll(
    poll_id: UUID,
    vote: VoteCreate,
    db: Session = Depends(get_db)
):
    """Vote on a poll option"""
    # TODO: Get user_id from JWT token
    user_id = UUID("00000000-0000-0000-0000-000000000001")
    
    # Check if poll exists and is active
    poll = db.query(Poll).filter(Poll.id == poll_id).first()
    if not poll:
        raise HTTPException(status_code=404, detail="Poll not found")
    
    if poll.is_active == 0:
        return VoteResponse(
            success=False,
            message="Poll is closed",
            poll=None
        )
    
    if poll.closes_at and poll.closes_at < datetime.utcnow():
        poll.is_active = 0
        db.commit()
        return VoteResponse(
            success=False,
            message="Poll has expired",
            poll=None
        )
    
    # Check if option exists and belongs to this poll
    option = db.query(PollOption).filter(
        PollOption.id == vote.option_id,
        PollOption.poll_id == poll_id
    ).first()
    
    if not option:
        raise HTTPException(status_code=404, detail="Poll option not found")
    
    # Check if user has already voted
    existing_vote = db.query(PollVote).filter(
        PollVote.poll_id == poll_id,
        PollVote.user_id == user_id
    ).first()
    
    if existing_vote:
        return VoteResponse(
            success=False,
            message="You have already voted on this poll",
            poll=None
        )
    
    # Create vote
    db_vote = PollVote(
        poll_id=poll_id,
        option_id=vote.option_id,
        user_id=user_id
    )
    db.add(db_vote)
    
    # Increment vote count
    option.votes_count += 1
    
    db.commit()
    
    # Return updated poll
    poll.options = db.query(PollOption).filter(PollOption.poll_id == poll_id).all()
    
    return VoteResponse(
        success=True,
        message="Vote recorded successfully",
        poll=poll
    )


@router.put("/{poll_id}/close", response_model=PollResponse)
def close_poll(poll_id: UUID, db: Session = Depends(get_db)):
    """Close a poll (admin or creator only)"""
    # TODO: Add authentication and authorization check
    
    poll = db.query(Poll).filter(Poll.id == poll_id).first()
    if not poll:
        raise HTTPException(status_code=404, detail="Poll not found")
    
    poll.is_active = 0
    db.commit()
    db.refresh(poll)
    
    poll.options = db.query(PollOption).filter(PollOption.poll_id == poll_id).all()
    
    return poll


@router.delete("/{poll_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_poll(poll_id: UUID, db: Session = Depends(get_db)):
    """Delete a poll (admin or creator only)"""
    # TODO: Add authentication and authorization check
    
    poll = db.query(Poll).filter(Poll.id == poll_id).first()
    if not poll:
        raise HTTPException(status_code=404, detail="Poll not found")
    
    # Delete associated votes and options (cascade should handle this)
    db.delete(poll)
    db.commit()
    return None
