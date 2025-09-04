from pydantic import BaseModel
from typing import Optional
from enum import Enum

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
