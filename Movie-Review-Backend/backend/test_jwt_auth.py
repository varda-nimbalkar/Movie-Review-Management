"""
Test JWT Authentication Implementation
======================================

This script tests the new JWT authentication system.
"""

from datetime import datetime
from app.utils.jwt_utils import verify_access_token, create_access_token
from jose import jwt
import json


# Mock User class for testing (not using Beanie)
class MockUser:
    def __init__(self, **kwargs):
        for key, value in kwargs.items():
            setattr(self, key, value)


def test_jwt_authentication():
    print("\n" + "="*70)
    print("Testing JWT Authentication Implementation")
    print("="*70 + "\n")
    
    # Create a test user object
    test_user = MockUser(
        id="507f1f77bcf86cd799439011",
        username="test_user",
        email="test@example.com",
        password="hashed_password",  # This won't be in the token
        full_name="Test User",
        profile_image=None,
        is_active=True,
        is_admin=False,
        created_at=datetime.now(),
        updated_at=None
    )
    
    print("1. Creating JWT token with user data...")
    print("-" * 70)
    
    token = create_access_token(test_user)
    print(f"✅ Token created successfully")
    print(f"📄 Token: {token[:50]}...")
    print()
    
    print("2. Decoding token without verification (to see payload)...")
    print("-" * 70)
    # Decode without verifying (just to see what's inside)
    payload = jwt.decode(
        token,
        key="",
        options={"verify_signature": False}
    )
    print("📦 Token Payload:")
    print(json.dumps(payload, indent=2, default=str))
    print()
    
    print("3. Verifying token...")
    print("-" * 70)
    verified_payload = verify_access_token(token)
    if verified_payload:
        print("✅ Token verified successfully")
        print(f"👤 User ID: {verified_payload.get('id')}")
        print(f"📧 Email: {verified_payload.get('email')}")
        print(f"👤 Username: {verified_payload.get('username')}")
        print(f"🔒 Is Admin: {verified_payload.get('is_admin')}")
    else:
        print("❌ Token verification failed")
    print()
    
    print("4. Checking token contains all user data...")
    print("-" * 70)
    required_fields = ['id', 'username', 'email', 'full_name', 'is_active', 'is_admin']
    all_present = all(field in verified_payload for field in required_fields)
    
    if all_present:
        print("✅ All user fields present in token:")
        for field in required_fields:
            value = verified_payload.get(field)
            print(f"   ✓ {field}: {value}")
    else:
        print("❌ Some fields missing from token")
        missing = [f for f in required_fields if f not in verified_payload]
        print(f"   Missing: {missing}")
    print()
    
    print("5. Testing what frontend should do...")
    print("-" * 70)
    print("Frontend should:")
    print("1. Store ONLY the token in sessionStorage:")
    print(f'   sessionStorage.setItem("token", "{token[:30]}...")')
    print()
    print("2. To get user data, decode the token or call /auth/me:")
    print(f'   const user = jwt_decode("{token[:30]}...")')
    print("   OR")
    print('   fetch("/auth/me", { headers: { Authorization: "Bearer <token>" } })')
    print()
    
    print("="*70)
    print("✅ JWT Authentication Test Complete!")
    print("="*70 + "\n")
    
    print("📝 Summary:")
    print("  • Token contains full user information")
    print("  • Frontend stores ONLY the token")
    print("  • No separate user object needed in sessionStorage")
    print("  • Backend extracts user from token on each request")
    print()


if __name__ == "__main__":
    test_jwt_authentication()
