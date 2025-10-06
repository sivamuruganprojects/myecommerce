from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import users, auth_router, contact
from .database import Base, engine

Base.metadata.create_all(bind=engine)

app = FastAPI(title="myCommerce API with JWT")

# 👇 CORS configuration
origins = [
    "http://localhost:5173",  # React dev server
    "http://127.0.0.1:5173",  # sometimes Vite uses this
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(auth_router.router)
app.include_router(users.router)
app.include_router(contact.router)
