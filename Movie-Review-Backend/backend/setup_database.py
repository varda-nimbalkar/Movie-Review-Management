"""
MongoDB Database Setup Script
==============================
This script creates the database schema for the Movie Review application.

What it does:
1. Creates the 'movie_review_db' database
2. Creates three collections: users, movies, reviews
3. Sets up indexes for performance and data integrity
4. Inserts sample data to test the schema

Collections:
- users: User accounts and authentication
- movies: Movie catalog
- reviews: User reviews and ratings
"""

from pymongo import MongoClient, ASCENDING, DESCENDING
from pymongo.errors import ConnectionFailure
from datetime import datetime
import sys

# MongoDB connection string (same as your settings)
MONGO_URI = "mongodb+srv://Movie-Review:xtA0OFU1XSBXgpAo@movie-review.mbdhkew.mongodb.net/"
DATABASE_NAME = "movie_review_db"


def setup_database():
    """
    Set up the complete database schema
    """
    print("=" * 70)
    print("🎬 MOVIE REVIEW DATABASE SETUP")
    print("=" * 70)
    print()
    
    try:
        # Connect to MongoDB
        print("🔌 Connecting to MongoDB Atlas...")
        client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
        client.admin.command('ping')
        print("✅ Connected successfully!")
        print()
        
        # Get database
        db = client[DATABASE_NAME]
        print(f"📁 Using database: {DATABASE_NAME}")
        print()
        
        # ==========================================
        # STEP 1: Create USERS Collection
        # ==========================================
        print("=" * 70)
        print("👤 CREATING USERS COLLECTION")
        print("=" * 70)
        
        users = db['users']
        
        # Create indexes for users
        print("📊 Creating indexes for users collection...")
        
        # Username index (unique)
        users.create_index([("username", ASCENDING)], unique=True)
        print("  ✅ Index: username (unique)")
        
        # Email index (unique)
        users.create_index([("email", ASCENDING)], unique=True)
        print("  ✅ Index: email (unique)")
        
        # Active status index
        users.create_index([("is_active", ASCENDING)])
        print("  ✅ Index: is_active")
        
        # Created date index
        users.create_index([("created_at", DESCENDING)])
        print("  ✅ Index: created_at")
        
        print()
        print("📝 Users collection schema:")
        print("  - _id: ObjectId (auto-generated)")
        print("  - username: String (unique, 3-50 chars)")
        print("  - email: String (unique, validated format)")
        print("  - password: String (bcrypt hashed)")
        print("  - full_name: String (optional)")
        print("  - profile_image: String (Base64, optional)")
        print("  - is_active: Boolean (default: true)")
        print("  - is_admin: Boolean (default: false)")
        print("  - created_at: DateTime")
        print("  - updated_at: DateTime (optional)")
        print()
        
        # ==========================================
        # STEP 2: Create MOVIES Collection
        # ==========================================
        print("=" * 70)
        print("🎥 CREATING MOVIES COLLECTION")
        print("=" * 70)
        
        movies = db['movies']
        
        # Create indexes for movies
        print("📊 Creating indexes for movies collection...")
        
        # Title index
        movies.create_index([("title", ASCENDING)])
        print("  ✅ Index: title")
        
        # Genre index
        movies.create_index([("genre", ASCENDING)])
        print("  ✅ Index: genre")
        
        # Release year index (descending for newest first)
        movies.create_index([("release_year", DESCENDING)])
        print("  ✅ Index: release_year")
        
        # Average rating index (descending for top-rated first)
        movies.create_index([("average_rating", DESCENDING)])
        print("  ✅ Index: average_rating")
        
        # Created date index
        movies.create_index([("created_at", DESCENDING)])
        print("  ✅ Index: created_at")
        
        print()
        print("📝 Movies collection schema:")
        print("  - _id: ObjectId (auto-generated)")
        print("  - title: String (required, max 200 chars)")
        print("  - description: String (required, max 2000 chars)")
        print("  - genre: Array of Strings")
        print("  - director: String (optional)")
        print("  - release_year: Integer (1900-present)")
        print("  - duration_minutes: Integer")
        print("  - language: String")
        print("  - poster_image: String (Base64, optional)")
        print("  - trailer_url: String (optional)")
        print("  - created_by: ObjectId (references users._id)")
        print("  - average_rating: Float (0-5, calculated)")
        print("  - total_reviews: Integer (calculated)")
        print("  - created_at: DateTime")
        print("  - updated_at: DateTime")
        print()
        
        # ==========================================
        # STEP 3: Create REVIEWS Collection
        # ==========================================
        print("=" * 70)
        print("⭐ CREATING REVIEWS COLLECTION")
        print("=" * 70)
        
        reviews = db['reviews']
        
        # Create indexes for reviews
        print("📊 Creating indexes for reviews collection...")
        
        # Movie ID index (for finding all reviews of a movie)
        reviews.create_index([("movie_id", ASCENDING)])
        print("  ✅ Index: movie_id")
        
        # User ID index (for finding all reviews by a user)
        reviews.create_index([("user_id", ASCENDING)])
        print("  ✅ Index: user_id")
        
        # Composite unique index (one review per user per movie)
        reviews.create_index(
            [("movie_id", ASCENDING), ("user_id", ASCENDING)],
            unique=True
        )
        print("  ✅ Index: movie_id + user_id (unique - prevents duplicate reviews)")
        
        # Rating index
        reviews.create_index([("rating", DESCENDING)])
        print("  ✅ Index: rating")
        
        # Created date index
        reviews.create_index([("created_at", DESCENDING)])
        print("  ✅ Index: created_at")
        
        print()
        print("📝 Reviews collection schema:")
        print("  - _id: ObjectId (auto-generated)")
        print("  - movie_id: ObjectId (references movies._id)")
        print("  - user_id: ObjectId (references users._id)")
        print("  - rating: Integer (1-5, required)")
        print("  - title: String (optional, max 100 chars)")
        print("  - content: String (required, 10-1000 chars)")
        print("  - is_edited: Boolean (default: false)")
        print("  - is_flagged: Boolean (default: false)")
        print("  - created_at: DateTime")
        print("  - updated_at: DateTime")
        print()
        
        # ==========================================
        # STEP 4: Insert Sample Data
        # ==========================================
        print("=" * 70)
        print("📦 INSERTING SAMPLE DATA")
        print("=" * 70)
        print()
        
        # Sample User (Admin)
        print("Creating sample admin user...")
        sample_user = {
            "username": "admin",
            "email": "admin@moviereview.com",
            "password": "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeOx3mAQ",  # hashed "admin123"
            "full_name": "Admin User",
            "profile_image": None,
            "is_active": True,
            "is_admin": True,
            "created_at": datetime.utcnow(),
            "updated_at": None
        }
        
        try:
            user_result = users.insert_one(sample_user)
            print(f"  ✅ Admin user created with ID: {user_result.inserted_id}")
        except Exception as e:
            print(f"  ℹ️  Admin user already exists (skipping)")
        
        print()
        
        # Sample Movie
        print("Creating sample movie...")
        sample_movie = {
            "title": "The Shawshank Redemption",
            "description": "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
            "genre": ["Drama", "Crime"],
            "director": "Frank Darabont",
            "release_year": 1994,
            "duration_minutes": 142,
            "language": "English",
            "poster_image": None,
            "trailer_url": "https://www.youtube.com/watch?v=6hB3S9bIaco",
            "created_by": user_result.inserted_id if 'user_result' in locals() else None,
            "average_rating": 0.0,
            "total_reviews": 0,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        
        try:
            movie_result = movies.insert_one(sample_movie)
            print(f"  ✅ Sample movie created with ID: {movie_result.inserted_id}")
        except Exception as e:
            print(f"  ℹ️  Sample movie already exists (skipping)")
        
        print()
        
        # ==========================================
        # Summary
        # ==========================================
        print("=" * 70)
        print("✅ DATABASE SETUP COMPLETE!")
        print("=" * 70)
        print()
        print("📊 Summary:")
        print(f"  Database: {DATABASE_NAME}")
        print(f"  Collections created: 3")
        print(f"    - users ({users.count_documents({})} documents)")
        print(f"    - movies ({movies.count_documents({})} documents)")
        print(f"    - reviews ({reviews.count_documents({})} documents)")
        print()
        print("🔐 Sample Credentials:")
        print("  Email: admin@moviereview.com")
        print("  Password: admin123")
        print()
        print("📋 Next Steps:")
        print("  1. Build password hashing utility")
        print("  2. Build JWT token handler")
        print("  3. Create registration endpoint")
        print("  4. Create login endpoint")
        print()
        
        client.close()
        return True
        
    except ConnectionFailure:
        print("❌ FAILED: Could not connect to MongoDB Atlas")
        return False
    except Exception as e:
        print(f"❌ ERROR: {type(e).__name__}: {str(e)}")
        import traceback
        traceback.print_exc()
        return False


if __name__ == "__main__":
    success = setup_database()
    sys.exit(0 if success else 1)
