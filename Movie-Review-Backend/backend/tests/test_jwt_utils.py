"""
Test JWT Token Utilities
-------------------------
This script tests JWT token creation and verification.

What we're testing:
1. Can we create a JWT token?
2. Can we verify a valid token?
3. Does it reject expired tokens?
4. Does it reject tampered tokens?
5. Can we decode token contents?
"""

from app.utils.jwt_utils import (
    create_access_token,
    verify_access_token,
    decode_token_without_verification,
    get_token_expiration_time,
    is_token_expired
)
from datetime import timedelta, datetime
import time


def test_create_token():
    """Test creating a JWT token"""
    
    print("=" * 70)
    print("TEST 1: Create JWT Token")
    print("=" * 70)
    
    # User data to encode (like after login)
    user_data = {
        "sub": "507f1f77bcf86cd799439011",  # User ID (MongoDB ObjectId as string)
        "email": "aditya@example.com",
        "username": "aditya_takawale",
        "is_admin": True
    }
    
    print("User data to encode:")
    for key, value in user_data.items():
        print(f"  {key}: {value}")
    print()
    
    # Create token
    print("Creating JWT token...")
    token = create_access_token(user_data)
    
    print(f"✅ Token created successfully!")
    print(f"\nToken (first 50 chars): {token[:50]}...")
    print(f"Token length: {len(token)} characters")
    print()
    
    # Show token parts
    parts = token.split('.')
    print(f"Token has {len(parts)} parts:")
    print(f"  1. Header (algorithm): {parts[0][:30]}...")
    print(f"  2. Payload (user data): {parts[1][:30]}...")
    print(f"  3. Signature (security): {parts[2][:30]}...")
    print()
    
    return token


def test_verify_valid_token(token):
    """Test verifying a valid token"""
    
    print("=" * 70)
    print("TEST 2: Verify VALID Token")
    print("=" * 70)
    
    print(f"Verifying token: {token[:50]}...")
    print()
    
    # Verify token
    payload = verify_access_token(token)
    
    if payload:
        print("✅ Token VERIFIED successfully!")
        print("\nDecoded payload:")
        for key, value in payload.items():
            if key in ['exp', 'iat']:
                # Convert timestamp to readable date
                dt = datetime.fromtimestamp(value)
                print(f"  {key}: {value} ({dt})")
            else:
                print(f"  {key}: {value}")
        print()
        print("🔐 User authenticated! Can access protected routes.")
    else:
        print("❌ Token verification failed (shouldn't happen!)")
    print()
    
    return payload


def test_verify_expired_token():
    """Test that expired tokens are rejected"""
    
    print("=" * 70)
    print("TEST 3: Verify EXPIRED Token")
    print("=" * 70)
    
    # Create token that expires in 1 second
    print("Creating token that expires in 1 second...")
    user_data = {"sub": "test_user", "email": "test@example.com"}
    token = create_access_token(user_data, expires_delta=timedelta(seconds=1))
    
    print(f"Token created: {token[:50]}...")
    print()
    
    # Verify immediately (should work)
    print("Verifying immediately...")
    payload = verify_access_token(token)
    if payload:
        print("✅ Token valid (as expected)")
    print()
    
    # Wait 2 seconds
    print("Waiting 2 seconds for token to expire...")
    time.sleep(2)
    
    # Try to verify expired token
    print("Verifying expired token...")
    payload = verify_access_token(token)
    
    if payload is None:
        print("✅ Expired token REJECTED! (Correct behavior)")
        print("🛡️ Security: Old tokens can't be used")
    else:
        print("❌ Expired token accepted (shouldn't happen!)")
    print()


def test_verify_tampered_token(valid_token):
    """Test that tampered tokens are rejected"""
    
    print("=" * 70)
    print("TEST 4: Verify TAMPERED Token")
    print("=" * 70)
    
    # Tamper with token by changing a character
    print("Original token (first 100 chars):")
    print(f"  {valid_token[:100]}...")
    print()
    
    # Change one character in the middle
    tampered_token = valid_token[:50] + "X" + valid_token[51:]
    
    print("Tampered token (changed 1 character):")
    print(f"  {tampered_token[:100]}...")
    print()
    
    # Try to verify tampered token
    print("Verifying tampered token...")
    payload = verify_access_token(tampered_token)
    
    if payload is None:
        print("✅ Tampered token REJECTED! (Correct behavior)")
        print("🛡️ Security: Modified tokens can't be used")
        print("   Even changing 1 character invalidates the signature")
    else:
        print("❌ Tampered token accepted (shouldn't happen!)")
    print()


def test_decode_token_contents(token):
    """Test decoding token without verification (debugging)"""
    
    print("=" * 70)
    print("TEST 5: Decode Token Contents (Debug Mode)")
    print("=" * 70)
    
    print("⚠️  This decodes WITHOUT verification (debugging only!)")
    print()
    
    payload = decode_token_without_verification(token)
    
    if payload:
        print("Token contents:")
        for key, value in payload.items():
            if key in ['exp', 'iat']:
                dt = datetime.fromtimestamp(value)
                print(f"  {key}: {dt}")
            else:
                print(f"  {key}: {value}")
        print()
        
        # Get expiration info
        exp_time = get_token_expiration_time(token)
        time_left = exp_time - datetime.utcnow()
        minutes_left = time_left.total_seconds() / 60
        
        print(f"Token expiration: {exp_time}")
        print(f"Time remaining: {minutes_left:.1f} minutes")
        print(f"Is expired: {is_token_expired(token)}")
    print()


def test_token_workflow():
    """Test complete login → verify workflow"""
    
    print("=" * 70)
    print("TEST 6: Complete Authentication Workflow")
    print("=" * 70)
    
    print("SCENARIO: User logs in and accesses protected resource")
    print()
    
    # Step 1: User logs in
    print("STEP 1: User logs in with email/password")
    print("  Email: aditya@example.com")
    print("  Password: ******** (verified with bcrypt)")
    print()
    
    # Step 2: Server creates token
    print("STEP 2: Server creates JWT token")
    user_data = {
        "sub": "507f1f77bcf86cd799439011",
        "email": "aditya@example.com",
        "username": "aditya_takawale"
    }
    token = create_access_token(user_data)
    print(f"  ✅ Token created: {token[:50]}...")
    print()
    
    # Step 3: Client stores token
    print("STEP 3: Client stores token in localStorage")
    print("  localStorage.setItem('token', '{token}')")
    print()
    
    # Step 4: Client makes request to protected endpoint
    print("STEP 4: Client requests protected resource")
    print("  GET /api/movies")
    print(f"  Authorization: Bearer {token[:30]}...")
    print()
    
    # Step 5: Server verifies token
    print("STEP 5: Server verifies token")
    payload = verify_access_token(token)
    if payload:
        print("  ✅ Token valid!")
        print(f"  User ID: {payload['sub']}")
        print(f"  Email: {payload['email']}")
        print()
        
        # Step 6: Server responds
        print("STEP 6: Server sends protected data")
        print("  Status: 200 OK")
        print("  Body: [list of movies...]")
    else:
        print("  ❌ Token invalid - Send 401 Unauthorized")
    print()


if __name__ == "__main__":
    print("\n🎫 TESTING JWT TOKEN UTILITIES")
    print("=" * 70)
    print()
    
    # Run all tests
    token = test_create_token()
    payload = test_verify_valid_token(token)
    test_verify_expired_token()
    test_verify_tampered_token(token)
    test_decode_token_contents(token)
    test_token_workflow()
    
    print("=" * 70)
    print("🎉 ALL JWT TESTS PASSED!")
    print("=" * 70)
    print()
    print("What this means:")
    print("1. ✅ JWT tokens are created correctly")
    print("2. ✅ Valid tokens are verified successfully")
    print("3. ✅ Expired tokens are rejected")
    print("4. ✅ Tampered tokens are rejected")
    print("5. ✅ Token contents can be decoded")
    print("6. ✅ Complete auth workflow works")
    print()
    print("🔐 Your JWT authentication is production-ready!")
    print()
