from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr , Field
from .. import database, models, auth
from fastapi.security import OAuth2PasswordBearer
from fastapi import Query
from fastapi.responses import JSONResponse

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

router = APIRouter(prefix="/auth", tags=["Authentication"])

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(database.SessionLocal)):
    payload = auth.decode_access_token(token)
    user_id = payload.get("userid")
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid token")
    user = db.query(models.User).filter(models.User.user_id == int(user_id)).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

# Existing login endpoint
@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.username == form_data.username).first()
    if not user or not auth.verify_password(form_data.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    
    access_token = auth.create_access_token(data={"userid": str(user.user_id), "username": user.username})
    return {"access_token": access_token, "token_type": "bearer"}


# New Pydantic model for registration request
class UserRegister(BaseModel):
    username: str
    email: EmailStr
    full_name: str | None = None
    password: str
    role: models.UserRole = models.UserRole.customer
    phone_number: str | None = None
    address: str | None = None

# User registration endpoint
@router.post("/register", status_code=status.HTTP_201_CREATED)
def register_user(user: UserRegister, db: Session = Depends(get_db)):
    if db.query(models.User).filter(models.User.username == user.username).first():
        raise HTTPException(status_code=400, detail="Username already registered")
    if db.query(models.User).filter(models.User.email == user.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_password = auth.hash_password(user.password)

    new_user = models.User(
        username=user.username,
        email=user.email,
        full_name=user.full_name,
        password_hash=hashed_password,
        role=user.role,
        phone_number=user.phone_number,
        address=user.address,
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return {"msg": "User created successfully", "username": new_user.username}

@router.get("/me")
def read_logged_user(
    user_id: int = Query(..., description="ID of the user to fetch"),
    db: Session = Depends(get_db)
):
    user = db.query(models.User).filter(models.User.user_id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {
        "user_id": user.user_id,
        "username": user.username,
        "email": user.email,
        "full_name": user.full_name,
        "role": user.role.value,
        "phone_number": user.phone_number,
        "address": user.address,
    }
class ChangePasswordRequest(BaseModel):
    user_id: int  # user id from frontend
    old_password: str = Field(..., min_length=8)
    new_password: str = Field(..., min_length=8)

@router.put("/change-password")
def change_password(
    data: ChangePasswordRequest,
    db: Session = Depends(get_db)
):
    # Fetch user by user_id
    user = db.query(models.User).filter(models.User.user_id == data.user_id).first()
    if not user:
        return JSONResponse(status_code=404, content={"success": False, "msg": "User not found"})

    # Verify old password
    if not auth.verify_password(data.old_password, user.password_hash):
        return JSONResponse(status_code=400, content={"success": False, "msg": "Old password is incorrect"})
    
    # Hash new password and update
    user.password_hash = auth.hash_password(data.new_password)
    db.commit()
    db.refresh(user)
    return JSONResponse(status_code=200, content={"success": True, "msg": "Password updated successfully"})