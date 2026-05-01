import sys
sys.path.insert(0, 'c:\\Users\\ayans\\OneDrive\\Desktop\\job\\backend')

from database import SessionLocal
from models.models import User
from utils.security import verify_password

db = SessionLocal()
admin = db.query(User).filter(User.email == 'admin@example.com').first()

if admin:
    print(f"Testing password verification for {admin.email}...")
    print(f"Password hash: {admin.password_hash}")
    
    result = verify_password('Admin@1234', admin.password_hash)
    print(f"Password verification result: {result}")
else:
    print("Admin user not found!")

db.close()
