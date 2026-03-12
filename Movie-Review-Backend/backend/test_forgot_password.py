"""Test forgot password feature"""
import requests
import json

# Test forgot password endpoint
email = "adityatakawale8@gmail.com"  # Replace with your registered email

print(f"\n🔍 Testing forgot password for: {email}\n")

try:
    response = requests.post(
        "http://localhost:8000/api/auth/forgot-password",
        json={"email": email},
        headers={"Content-Type": "application/json"}
    )
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
    
    if response.status_code == 200:
        print("\n✅ SUCCESS! Check your Gmail inbox for the password reset email! 📧")
        print(f"   Email should be sent to: {email}")
    else:
        print(f"\n❌ Error: {response.json()}")
        
except requests.exceptions.ConnectionError:
    print("❌ Error: Cannot connect to server. Make sure it's running on http://localhost:8000")
except Exception as e:
    print(f"❌ Error: {str(e)}")
