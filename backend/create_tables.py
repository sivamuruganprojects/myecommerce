#!/usr/bin/env python3
"""
Script to create database tables
Run this script to create the contact table if it doesn't exist
"""

from app.database import engine
from app.models import Base

def create_tables():
    """Create all tables defined in models"""
    try:
        Base.metadata.create_all(bind=engine)
        print("✅ Database tables created successfully!")
        print("✅ Contact table is now available for form submissions.")
    except Exception as e:
        print(f"❌ Error creating tables: {e}")
        print("Make sure your database server is running and credentials are correct.")

if __name__ == "__main__":
    create_tables()