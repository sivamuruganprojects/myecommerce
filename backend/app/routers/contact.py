from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas import ContactFormRequest
from ..models import ContactForm

router = APIRouter()

@router.post("/contact")
async def submit_contact_form(
    contact_data: ContactFormRequest,
    db: Session = Depends(get_db)
):
    """
    Submit a contact form
    """
    try:
        # Create contact form entry
        contact_form = ContactForm(
            name=contact_data.name,
            email=contact_data.email,
            subject=contact_data.subject,
            message=contact_data.message
        )

        db.add(contact_form)
        db.commit()
        db.refresh(contact_form)

        return {
            "success": True,
            "message": "Contact form submitted successfully",
            "id": contact_form.id
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=f"Error submitting contact form: {str(e)}"
        )