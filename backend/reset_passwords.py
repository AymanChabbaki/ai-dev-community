"""
Reset user password
Run this script to update a user's password with proper bcrypt hash
"""
import sys
from pathlib import Path

# Add backend directory to Python path
backend_dir = Path(__file__).parent
sys.path.insert(0, str(backend_dir))

from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.core.security import get_password_hash
from app.models.user import User


def reset_password(db: Session, email: str, new_password: str):
    """Reset user password"""
    user = db.query(User).filter(User.email == email).first()
    
    if not user:
        print(f"❌ User with email '{email}' not found")
        return False
    
    # Hash the new password
    hashed_password = get_password_hash(new_password)
    user.hashed_password = hashed_password
    
    db.commit()
    print(f"✅ Password updated for user: {user.email} ({user.username})")
    print(f"   New password: {new_password}")
    return True


def main():
    db = SessionLocal()
    try:
        print("🔐 Resetting user passwords...\n")
        
        # Reset password for existing users
        reset_password(db, "admin@aidevclub.com", "password")
        reset_password(db, "john@example.com", "password")
        
        print("\n🎉 Passwords reset successfully!")
        print("\nYou can now login with:")
        print("  Email: admin@aidevclub.com or john@example.com")
        print("  Password: password")
        
    except Exception as e:
        print(f"\n❌ Error: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    main()
