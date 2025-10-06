from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from .. import database, models, schemas

router = APIRouter(prefix="/contact", tags=["Contact"])

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/", status_code=status.HTTP_201_CREATED)
def create_contact_message(
    contact: schemas.ContactCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new contact message
    """
    try:
        # Validate input lengths
        if len(contact.name.strip()) == 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Name cannot be empty"
            )
        if len(contact.subject.strip()) == 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Subject cannot be empty"
            )
        if len(contact.message.strip()) == 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Message cannot be empty"
            )

        # Create new contact entry
        new_contact = models.Contact(
            name=contact.name.strip(),
            email=contact.email.lower().strip(),
            subject=contact.subject.strip(),
            message=contact.message.strip()
        )
        db.add(new_contact)
        db.commit()
        db.refresh(new_contact)

        return {
            "success": True,
            "message": "Contact message submitted successfully",
            "contact_id": new_contact.contact_id
        }
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        print(f"Database error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to submit contact message. Please try again later."
        )

@router.get("/", response_model=List[schemas.ContactResponse])
def get_all_contacts(db: Session = Depends(get_db)):
    """
    Get all contact messages (admin functionality)
    """
    contacts = db.query(models.Contact).all()
    return contacts