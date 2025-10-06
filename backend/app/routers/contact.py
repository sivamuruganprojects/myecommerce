from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from typing import Optional
import logging

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/contact", tags=["contact"])

class ContactRequest(BaseModel):
    name: str
    email: EmailStr
    subject: Optional[str] = ""
    message: str

class ContactResponse(BaseModel):
    message: str
    success: bool

@router.post("/", response_model=ContactResponse)
async def submit_contact_form(contact_data: ContactRequest):
    """
    Handle contact form submissions.
    For now, this just logs the message and returns a success response.
    In a production environment, you would typically:
    1. Save to database
    2. Send email to admin/support
    3. Send confirmation email to user
    """
    try:
        # Basic validation
        if not contact_data.name.strip():
            raise HTTPException(status_code=400, detail="Name is required")

        if not contact_data.message.strip():
            raise HTTPException(status_code=400, detail="Message is required")

        if len(contact_data.message.strip()) < 10:
            raise HTTPException(status_code=400, detail="Message must be at least 10 characters long")

        # Log the contact form submission (in production, you'd save to DB and send emails)
        logger.info(f"Contact form submission from {contact_data.name} ({contact_data.email})")
        logger.info(f"Subject: {contact_data.subject}")
        logger.info(f"Message: {contact_data.message}")

        # Here you would typically:
        # 1. Save the contact message to database
        # 2. Send email notification to admin
        # 3. Send confirmation email to user

        return ContactResponse(
            message="Thank you for your message! We'll get back to you soon.",
            success=True
        )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error processing contact form: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail="Sorry, there was an error processing your message. Please try again later."
        )