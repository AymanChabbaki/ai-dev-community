from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from datetime import datetime
import uuid

from app.core.database import get_db
from app.models.form import Form, FormSubmission
from app.schemas.form import (
    FormCreate,
    FormUpdate,
    FormResponse,
    FormSubmissionCreate,
    FormSubmissionResponse
)

router = APIRouter()


@router.get("", response_model=List[FormResponse])
def get_forms(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get all forms with submission counts"""
    forms = db.query(Form).offset(skip).limit(limit).all()
    
    # Add submission count to each form
    result = []
    for form in forms:
        form_dict = {
            "id": form.id,
            "title": form.title,
            "description": form.description,
            "created_at": form.created_at,
            "closes_at": form.closes_at,
            "is_active": form.is_active,
            "fields": form.fields,
            "settings": form.settings or {},
            "submission_count": db.query(func.count(FormSubmission.id)).filter(
                FormSubmission.form_id == form.id
            ).scalar()
        }
        result.append(form_dict)
    
    return result


@router.get("/{form_id}", response_model=FormResponse)
def get_form(form_id: str, db: Session = Depends(get_db)):
    """Get a specific form"""
    form = db.query(Form).filter(Form.id == form_id).first()
    if not form:
        raise HTTPException(status_code=404, detail="Form not found")
    
    submission_count = db.query(func.count(FormSubmission.id)).filter(
        FormSubmission.form_id == form.id
    ).scalar()
    
    return {
        "id": form.id,
        "title": form.title,
        "description": form.description,
        "created_at": form.created_at,
        "closes_at": form.closes_at,
        "is_active": form.is_active,
        "fields": form.fields,
        "settings": form.settings or {},
        "submission_count": submission_count
    }


@router.post("", response_model=FormResponse)
def create_form(
    form_data: FormCreate,
    db: Session = Depends(get_db),
    # current_user: User = Depends(get_current_user)  # TODO: Add authentication
):
    """Create a new form (Admin only)"""
    # TODO: Check if user is admin
    
    new_form = Form(
        id=uuid.uuid4(),
        title=form_data.title,
        description=form_data.description,
        created_by=uuid.uuid4(),  # TODO: Use actual user ID from JWT
        closes_at=form_data.closes_at,
        fields=[field.dict() for field in form_data.fields],
        settings=form_data.settings or {}
    )
    
    db.add(new_form)
    db.commit()
    db.refresh(new_form)
    
    return {
        "id": new_form.id,
        "title": new_form.title,
        "description": new_form.description,
        "created_at": new_form.created_at,
        "closes_at": new_form.closes_at,
        "is_active": new_form.is_active,
        "fields": new_form.fields,
        "settings": new_form.settings or {},
        "submission_count": 0
    }


@router.put("/{form_id}", response_model=FormResponse)
def update_form(
    form_id: str,
    form_data: FormUpdate,
    db: Session = Depends(get_db)
):
    """Update a form (Admin only)"""
    # TODO: Check if user is admin
    
    form = db.query(Form).filter(Form.id == form_id).first()
    if not form:
        raise HTTPException(status_code=404, detail="Form not found")
    
    update_data = form_data.dict(exclude_unset=True)
    if 'fields' in update_data and update_data['fields']:
        update_data['fields'] = [field.dict() for field in form_data.fields]
    
    for key, value in update_data.items():
        setattr(form, key, value)
    
    db.commit()
    db.refresh(form)
    
    submission_count = db.query(func.count(FormSubmission.id)).filter(
        FormSubmission.form_id == form.id
    ).scalar()
    
    return {
        "id": form.id,
        "title": form.title,
        "description": form.description,
        "created_at": form.created_at,
        "closes_at": form.closes_at,
        "is_active": form.is_active,
        "fields": form.fields,
        "settings": form.settings or {},
        "submission_count": submission_count
    }


@router.delete("/{form_id}")
def delete_form(form_id: str, db: Session = Depends(get_db)):
    """Delete a form (Admin only)"""
    # TODO: Check if user is admin
    
    form = db.query(Form).filter(Form.id == form_id).first()
    if not form:
        raise HTTPException(status_code=404, detail="Form not found")
    
    db.delete(form)
    db.commit()
    
    return {"message": "Form deleted successfully"}


@router.post("/{form_id}/submit", response_model=FormSubmissionResponse)
def submit_form(
    form_id: str,
    submission_data: FormSubmissionCreate,
    db: Session = Depends(get_db)
):
    """Submit a form response"""
    form = db.query(Form).filter(Form.id == form_id).first()
    if not form:
        raise HTTPException(status_code=404, detail="Form not found")
    
    if not form.is_active:
        raise HTTPException(status_code=400, detail="Form is not accepting responses")
    
    if form.closes_at and datetime.utcnow() > form.closes_at:
        raise HTTPException(status_code=400, detail="Form has closed")
    
    # TODO: Validate submission data against form fields
    
    submission = FormSubmission(
        id=uuid.uuid4(),
        form_id=form.id,
        user_id=None,  # TODO: Get from JWT if user is logged in
        data=submission_data.data
    )
    
    db.add(submission)
    db.commit()
    db.refresh(submission)
    
    return submission


@router.get("/{form_id}/submissions", response_model=List[FormSubmissionResponse])
def get_form_submissions(
    form_id: str,
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get all submissions for a form (Admin only)"""
    # TODO: Check if user is admin
    
    form = db.query(Form).filter(Form.id == form_id).first()
    if not form:
        raise HTTPException(status_code=404, detail="Form not found")
    
    submissions = db.query(FormSubmission).filter(
        FormSubmission.form_id == form_id
    ).offset(skip).limit(limit).all()
    
    return submissions
