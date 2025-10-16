"""
Test authentication API
"""
import requests
import json

BASE_URL = "http://localhost:8000"

def test_login():
    """Test login endpoint"""
    print("🔐 Testing Login API...\n")
    
    # Test data
    credentials = [
        {"email": "admin@aidevclub.com", "password": "password"},
        {"email": "john@example.com", "password": "password"}
    ]
    
    for cred in credentials:
        print(f"Testing login for: {cred['email']}")
        
        try:
            response = requests.post(
                f"{BASE_URL}/api/auth/login",
                json=cred
            )
            
            if response.status_code == 200:
                data = response.json()
                print(f"✅ Login successful!")
                print(f"   Access Token: {data['access_token'][:50]}...")
                print(f"   Token Type: {data['token_type']}\n")
            else:
                print(f"❌ Login failed!")
                print(f"   Status: {response.status_code}")
                print(f"   Error: {response.json()}\n")
                
        except Exception as e:
            print(f"❌ Error: {e}\n")

def test_register():
    """Test register endpoint"""
    print("📝 Testing Register API...\n")
    
    new_user = {
        "email": "test@example.com",
        "username": "testuser",
        "password": "password123",
        "full_name": "Test User"
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/api/auth/register",
            json=new_user
        )
        
        if response.status_code == 201:
            user = response.json()
            print(f"✅ Registration successful!")
            print(f"   User ID: {user['id']}")
            print(f"   Email: {user['email']}")
            print(f"   Username: {user['username']}\n")
        else:
            print(f"ℹ️ User may already exist")
            print(f"   Status: {response.status_code}")
            print(f"   Response: {response.json()}\n")
            
    except Exception as e:
        print(f"❌ Error: {e}\n")

if __name__ == "__main__":
    print("="*60)
    print("🧪 AI Dev Club - Authentication API Tests")
    print("="*60 + "\n")
    
    # Check if backend is running
    try:
        health = requests.get(f"{BASE_URL}/api/health")
        if health.status_code == 200:
            print("✅ Backend is running\n")
        else:
            print("⚠️ Backend health check failed\n")
    except:
        print("❌ Backend is not accessible!")
        print("   Make sure to run: uvicorn app.main:app --reload\n")
        exit(1)
    
    test_login()
    test_register()
    
    print("="*60)
    print("✅ Tests completed!")
    print("="*60)
