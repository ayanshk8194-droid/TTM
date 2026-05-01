import sys
sys.path.insert(0, 'c:\\Users\\ayans\\OneDrive\\Desktop\\job\\backend')

from database import SessionLocal
from models.models import User

db = SessionLocal()
users = db.query(User).all()
for user in users:
    print(f"User: {user.username}, Email: {user.email}")
    print(f"  ID: {user.id}, Role: {user.role}")
    print(f"  Password Hash: {user.password_hash[:20]}...")
    print()
db.close()
