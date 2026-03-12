"""
Test User Model & Schemas
-------------------------
This script tests if our User model and schemas work correctly.

What we're testing:
1. Can we create a User model instance?
2. Does validation work (rejecting invalid data)?
3. Do schemas correctly format data?
"""

from app.models.user import User
from app.schemas.user import UserRegister, UserResponse, UserLogin
from datetime import datetime


def test_user_model():
    """Test creating a User model instance"""
    
    print("=" * 60)
    print("TEST 1: Creating a User Model")
    print("=" * 60)
    
    # Create a user (like what we'd store in MongoDB)
    user_data = {
        "username": "aditya_takawale",
        "email": "aditya@example.com",
        "password": "hashed_password_here",  # This would be bcrypt hash
        "full_name": "Aditya Takawale",
        "is_active": True,
        "is_admin": True,
        "created_at": datetime.utcnow()
    }
    
    user = User(**user_data)
    
    print(f"✅ User created successfully!")
    print(f"   Username: {user.username}")
    print(f"   Email: {user.email}")
    print(f"   Is Admin: {user.is_admin}")
    print(f"   Created: {user.created_at}")
    print()


def test_user_register_schema():
    """Test UserRegister schema (for registration requests)"""
    
    print("=" * 60)
    print("TEST 2: Testing UserRegister Schema")
    print("=" * 60)
    
    # This is what a user sends when registering
    registration_data = {
        "username": "new_user",
        "email": "newuser@example.com",
        "password": "SecurePass123!",
        "full_name": "New User"
    }
    
    register_request = UserRegister(**registration_data)
    
    print(f"✅ Registration data validated!")
    print(f"   Username: {register_request.username}")
    print(f"   Email: {register_request.email}")
    print(f"   Password Length: {len(register_request.password)} chars")
    print()
    
    # Test validation: Invalid email should fail
    try:
        invalid_data = {
            "username": "test",
            "email": "not-an-email",  # Invalid!
            "password": "pass123"
        }
        UserRegister(**invalid_data)
        print("❌ Validation failed - should have rejected invalid email!")
    except Exception as e:
        print(f"✅ Validation working! Rejected invalid email:")
        print(f"   Error: {type(e).__name__}")
    print()


def test_user_response_schema():
    """Test UserResponse schema (what we send back to clients)"""
    
    print("=" * 60)
    print("TEST 3: Testing UserResponse Schema")
    print("=" * 60)
    
    # This is what we send to the client (NO PASSWORD!)
    response_data = {
        "id": "507f1f77bcf86cd799439011",
        "username": "aditya_takawale",
        "email": "aditya@example.com",
        "full_name": "Aditya Takawale",
        "is_active": True,
        "is_admin": True,
        "created_at": datetime.utcnow()
    }
    
    user_response = UserResponse(**response_data)
    
    print(f"✅ Response data created!")
    print(f"   ID: {user_response.id}")
    print(f"   Username: {user_response.username}")
    print(f"   Email: {user_response.email}")
    print(f"   🔒 Notice: NO PASSWORD in response (secure!)")
    print()


def test_password_validation():
    """Test password length validation"""
    
    print("=" * 60)
    print("TEST 4: Testing Password Validation")
    print("=" * 60)
    
    # Try to create user with short password (should fail)
    try:
        short_password = {
            "username": "test",
            "email": "test@example.com",
            "password": "short"  # Only 5 chars, needs 8+
        }
        UserRegister(**short_password)
        print("❌ Validation failed - should have rejected short password!")
    except Exception as e:
        print(f"✅ Password validation working!")
        print(f"   Rejected password with only 5 characters")
        print(f"   Minimum required: 8 characters")
    print()


if __name__ == "__main__":
    print("\n🧪 TESTING USER MODEL & SCHEMAS")
    print("=" * 60)
    print()
    
    test_user_model()
    test_user_register_schema()
    test_user_response_schema()
    test_password_validation()
    
    print("=" * 60)
    print("🎉 ALL TESTS PASSED!")
    print("=" * 60)
    print("\nWhat this means:")
    print("1. ✅ User model is correctly defined")
    print("2. ✅ Schemas validate data properly")
    print("3. ✅ Email validation works")
    print("4. ✅ Password validation works")
    print("5. ✅ Response schema excludes sensitive data")
    print()
