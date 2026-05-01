#!/usr/bin/env python3
import sys
sys.path.insert(0, 'c:\\Users\\ayans\\OneDrive\\Desktop\\job\\backend')

from database import SessionLocal
from models.models import User
from uuid import uuid4
import bcrypt

# Create a database session
db = SessionLocal()

# Create test users
test_users = [
    {
        "username": "admin",
        "email": "admin@example.com",
        "password": "Admin@1234",
        "role": "ADMIN"
    },
    {
        "username": "member",
        "email": "member@example.com",
        "password": "Member@1234",
        "role": "MEMBER"
    }
]

for user_data in test_users:
    # Check if user already exists
    existing = db.query(User).filter(User.email == user_data["email"]).first()
    if existing:
        print(f"User {user_data['email']} already exists")
        continue
    
    # Hash password directly with bcrypt
    password_hash = bcrypt.hashpw(user_data["password"].encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    
    # Create new user with UUID as string
    user = User(
        id=str(uuid4()),
        username=user_data["username"],
        email=user_data["email"],
        password_hash=password_hash,
        role=user_data["role"]
    )
    
    db.add(user)
    print(f"Created user: {user_data['email']}")

db.commit()
db.close()
print("Done!")
