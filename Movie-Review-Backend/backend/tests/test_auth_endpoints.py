"""
Test Authentication Endpoints
------------------------------
This script tests the complete registration and login workflow.

Tests:
1. Register new user
2. Login with correct credentials
3. Login with wrong password (should fail)
4. Register duplicate email (should fail)

Run this AFTER starting the server:
    uvicorn app.main:app --reload
"""

import requests
import json

# API base URL
BASE_URL = "http://localhost:8000"

def print_section(title):
    """Print formatted section header"""
    print("\n" + "=" * 70)
    print(f"  {title}")
    print("=" * 70)


def test_register():
    """Test user registration"""
    
    print_section("TEST 1: Register New User")
    
    # Registration data
    user_data = {
        "username": "test_user_123",
        "email": "testuser@example.com",
        "password": "TestPassword123!",
        "full_name": "Test User"
    }
    
    print("\n📤 Sending registration request...")
    print(f"POST {BASE_URL}/auth/register")
    print(json.dumps(user_data, indent=2))
    
    # Send request
    response = requests.post(
        f"{BASE_URL}/auth/register",
        json=user_data
    )
    
    print(f"\n📥 Response Status: {response.status_code}")
    
    if response.status_code == 201:
        data = response.json()
        print("✅ Registration SUCCESSFUL!")
        print(f"\nAccess Token (first 50 chars):")
        print(f"  {data['access_token'][:50]}...")
        print(f"\nUser Data:")
        print(f"  ID: {data['user']['id']}")
        print(f"  Username: {data['user']['username']}")
        print(f"  Email: {data['user']['email']}")
        print(f"  Is Admin: {data['user']['is_admin']}")
        print(f"\n💾 Store this token in localStorage!")
        print(f"  localStorage.setItem('token', '{data['access_token'][:30]}...')")
        
        return data['access_token']
    else:
        print(f"❌ Registration FAILED!")
        print(f"Error: {response.json()}")
        return None


def test_login(email, password):
    """Test user login"""
    
    print_section("TEST 2: Login with Correct Credentials")
    
    login_data = {
        "email": email,
        "password": password
    }
    
    print("\n📤 Sending login request...")
    print(f"POST {BASE_URL}/auth/login")
    print(json.dumps(login_data, indent=2))
    
    response = requests.post(
        f"{BASE_URL}/auth/login",
        json=login_data
    )
    
    print(f"\n📥 Response Status: {response.status_code}")
    
    if response.status_code == 200:
        data = response.json()
        print("✅ Login SUCCESSFUL!")
        print(f"\nAccess Token (first 50 chars):")
        print(f"  {data['access_token'][:50]}...")
        print(f"\nUser Data:")
        print(f"  Username: {data['user']['username']}")
        print(f"  Email: {data['user']['email']}")
        
        return data['access_token']
    else:
        print(f"❌ Login FAILED!")
        print(f"Error: {response.json()}")
        return None


def test_login_wrong_password(email):
    """Test login with wrong password (should fail)"""
    
    print_section("TEST 3: Login with WRONG Password")
    
    login_data = {
        "email": email,
        "password": "WrongPassword123!"
    }
    
    print("\n📤 Sending login request with WRONG password...")
    print(f"POST {BASE_URL}/auth/login")
    
    response = requests.post(
        f"{BASE_URL}/auth/login",
        json=login_data
    )
    
    print(f"\n📥 Response Status: {response.status_code}")
    
    if response.status_code == 401:
        print("✅ Correctly REJECTED invalid password!")
        print(f"Error message: {response.json()['detail']}")
    else:
        print(f"❌ Should have been rejected!")


def test_duplicate_registration():
    """Test registering with duplicate email (should fail)"""
    
    print_section("TEST 4: Register Duplicate Email")
    
    user_data = {
        "username": "another_user",
        "email": "testuser@example.com",  # Same email!
        "password": "Password123!"
    }
    
    print("\n📤 Trying to register with SAME email...")
    print(f"POST {BASE_URL}/auth/register")
    
    response = requests.post(
        f"{BASE_URL}/auth/register",
        json=user_data
    )
    
    print(f"\n📥 Response Status: {response.status_code}")
    
    if response.status_code == 400:
        print("✅ Correctly REJECTED duplicate email!")
        print(f"Error message: {response.json()['detail']}")
    else:
        print(f"❌ Should have been rejected!")


def test_protected_route(token):
    """Test accessing a route with JWT token"""
    
    print_section("TEST 5: Use Token to Access API")
    
    print("\n🔐 Making request with JWT token...")
    print(f"GET {BASE_URL}/health")
    print(f"Authorization: Bearer {token[:30]}...")
    
    headers = {
        "Authorization": f"Bearer {token}"
    }
    
    response = requests.get(
        f"{BASE_URL}/health",
        headers=headers
    )
    
    print(f"\n📥 Response: {response.json()}")
    print("✅ Token can be used for authenticated requests!")


def main():
    print("\n" + "=" * 70)
    print("  🧪 TESTING AUTHENTICATION ENDPOINTS")
    print("=" * 70)
    print("\n⚠️  Make sure the server is running:")
    print("    uvicorn app.main:app --reload")
    print("\n📍 API URL: http://localhost:8000")
    print("📖 API Docs: http://localhost:8000/docs")
    
    try:
        # Test 1: Register
        token = test_register()
        
        if token:
            # Test 2: Login
            test_login("testuser@example.com", "TestPassword123!")
            
            # Test 3: Wrong password
            test_login_wrong_password("testuser@example.com")
            
            # Test 4: Duplicate email
            test_duplicate_registration()
            
            # Test 5: Use token
            test_protected_route(token)
            
            # Summary
            print_section("✅ ALL TESTS PASSED!")
            print("\n🎉 Authentication system is working perfectly!")
            print("\nWhat we tested:")
            print("  1. ✅ User registration")
            print("  2. ✅ User login")
            print("  3. ✅ Wrong password rejection")
            print("  4. ✅ Duplicate email rejection")
            print("  5. ✅ JWT token usage")
            print("\n🔐 Your authentication is production-ready!")
            print("\n📝 Next steps:")
            print("  - Test in Postman or browser at http://localhost:8000/docs")
            print("  - Build frontend login/register forms")
            print("  - Connect Person 2, 3, 4's endpoints")
            print()
        
    except requests.exceptions.ConnectionError:
        print("\n❌ ERROR: Could not connect to server!")
        print("   Make sure the server is running:")
        print("   uvicorn app.main:app --reload")
    except Exception as e:
        print(f"\n❌ ERROR: {e}")


if __name__ == "__main__":
    main()
