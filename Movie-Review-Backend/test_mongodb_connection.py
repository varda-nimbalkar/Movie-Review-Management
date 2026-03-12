"""
Quick script to test MongoDB Atlas connection
"""
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, ServerSelectionTimeoutError
import sys

def test_connection():
    # MongoDB connection string
    MONGO_URI = "mongodb+srv://Movie-Review:xtA0OFU1XSBXgpAo@movie-review.mbdhkew.mongodb.net/"
    
    print("🔍 Testing MongoDB Atlas connection...")
    print(f"📡 Connecting to: movie-review.mbdhkew.mongodb.net")
    print("-" * 50)
    
    try:
        # Create client with timeout
        client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
        
        # Test connection
        client.admin.command('ping')
        
        print("✅ SUCCESS! MongoDB Atlas is reachable")
        print("-" * 50)
        
        # Get server info
        server_info = client.server_info()
        print(f"📊 MongoDB Version: {server_info.get('version')}")
        
        # List databases
        databases = client.list_database_names()
        print(f"📁 Available Databases: {databases}")
        
        # Test write operation to a test database
        test_db = client['test_connection']
        test_collection = test_db['health_check']
        
        # Insert test document
        test_doc = {"status": "healthy", "timestamp": "2026-01-27"}
        result = test_collection.insert_one(test_doc)
        print(f"✅ Write test: Document inserted with ID: {result.inserted_id}")
        
        # Read test document
        found_doc = test_collection.find_one({"_id": result.inserted_id})
        print(f"✅ Read test: Document retrieved: {found_doc}")
        
        # Clean up test document
        test_collection.delete_one({"_id": result.inserted_id})
        print(f"✅ Delete test: Test document cleaned up")
        
        print("-" * 50)
        print("🎉 All tests passed! Your MongoDB Atlas cluster is healthy!")
        
        client.close()
        return True
        
    except ConnectionFailure:
        print("❌ FAILED: Could not connect to MongoDB Atlas")
        print("   Check your internet connection and cluster status")
        return False
        
    except ServerSelectionTimeoutError:
        print("❌ FAILED: Connection timeout")
        print("   Possible issues:")
        print("   - Check if your IP is whitelisted in MongoDB Atlas")
        print("   - Verify your internet connection")
        print("   - Confirm cluster is running")
        return False
        
    except Exception as e:
        print(f"❌ FAILED: {type(e).__name__}: {str(e)}")
        return False

if __name__ == "__main__":
    success = test_connection()
    sys.exit(0 if success else 1)
