from pydantic import BaseModel, EmailStr
from typing import Optional
from enum import Enum
from datetime import datetime

class UserRole(str, Enum):
    customer = "customer"
    seller = "seller"
    admin = "admin"

class UserBase(BaseModel):
    username: str
    email: str
    role: UserRole
    full_name: Optional[str] = None
    phone_number: Optional[str] = None
    address: Optional[str] = None
    local_kw: Optional[str] = None

    class Config:
        from_attributes = True

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class ContactResponse(BaseModel):
    contact_id: int
    name: str
    email: str
    subject: str
    message: str
    created_at: datetime

    class Config:
        from_attributes = True
