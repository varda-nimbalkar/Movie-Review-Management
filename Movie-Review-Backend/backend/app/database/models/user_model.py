"""
User Model - Beanie ODM with Profile Image Support
--------------------------------------------------
This file defines the User model using Beanie ODM (Object-Document Mapper).

What is Beanie?
- Modern async ODM for MongoDB
- Built on top of Pydantic and Motor
- Provides ORM-like features (save, find, update, delete)
- Type-safe and validation built-in

Why Beanie?
- Clean API: user.save() instead of collection.insert_one()
- Automatic validation with Pydantic
- Async/await support (perfect for FastAPI)
- Relationships and indexes support
- Query builder with type hints

Profile Image Implementation:
- Stored as Base64 encoded string in MongoDB
- Format: "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
- Max recommended size: 5MB
- Supported formats: JPEG, PNG, WebP
- Accessible across all devices (no file storage needed)
"""

from beanie import Document
from pydantic import EmailStr, Field
from typing import Optional
from datetime import datetime
from pymongo import IndexModel, ASCENDING


class User(Document):
    """
    User Document - Beanie ODM Model
    
    This class inherits from Beanie's Document class, which provides:
    - Automatic _id field (no need to define it!)
    - Built-in methods: save(), insert(), find(), find_one(), update(), delete()
    - Index management
    - Validation via Pydantic
    
    Fields Explained:
    
    1. username: User's display name
       - min_length=3, max_length=50 ensures valid usernames
       - Indexed for fast lookups
       - Unique constraint prevents duplicates
    
    2. email: User's email address
       - EmailStr automatically validates email format
       - Indexed and unique (enforced at database level)
       - Used for login and notifications
    
    3. password: Hashed password (bcrypt)
       - We NEVER store plain passwords
       - Min 8 characters before hashing
       - Hashed using bcrypt with salt
    
    4. full_name: User's actual name (optional)
       - Can be used for display purposes
       - Max 100 characters
    
    5. profile_image: Base64-encoded image string (optional)
       - Stored as: "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
       - Includes MIME type prefix for proper rendering
       - Recommended max size: 5MB (before encoding)
       - Benefits:
         * No separate file storage needed
         * Works across all devices
         * Stored directly in MongoDB
         * Easy to retrieve with user data
       - Example: "data:image/jpeg;base64,iVBORw0KGgoAAAANSUhEUgA..."
    
    6. is_active: Whether the user account is active
       - default=True for new users
       - Can be set to False to deactivate account
    
    7. is_admin: Whether user has admin privileges
       - default=False for regular users
       - Grants access to admin-only features
    
    8. refresh_token: JWT refresh token (optional)
       - Used for token rotation
       - Stored for revocation purposes
    
    9. created_at: When the user registered
       - Auto-set to current UTC time
       - Immutable after creation
    
    10. updated_at: Last profile update time
        - Updated whenever profile is modified
        - Tracks last changes
    
    Beanie Features Used:
    - Settings class: Configure collection name and indexes
    - Indexes: Unique email and username for performance
    - IndexModel: Proper index definition with unique constraints
    """
    
    # Basic User Information
    username: str = Field(..., min_length=3, max_length=50, description="Unique username for the user")
    email: EmailStr = Field(..., description="User's email address (unique)")
    password: str = Field(..., min_length=8, description="Hashed password (bcrypt)")
    
    # Optional Profile Information
    full_name: Optional[str] = Field(None, max_length=100, description="User's full name")
    profile_image: Optional[str] = Field(
        None, 
        description="Base64 encoded profile image (format: data:image/jpeg;base64,...)"
    )
    
    # Account Status
    is_active: bool = Field(default=True, description="Whether the account is active")
    is_admin: bool = Field(default=False, description="Whether user has admin privileges")
    
    # Token Management
    refresh_token: Optional[str] = Field(None, description="Current refresh token for revocation")
    
    # Timestamps
    created_at: datetime = Field(
        default_factory=datetime.utcnow, 
        description="Account creation timestamp"
    )
    updated_at: Optional[datetime] = Field(None, description="Last update timestamp")

    class Settings:
        """
        Beanie Document Settings
        
        Configuration:
        - name: MongoDB collection name ("users")
        - indexes: Database indexes for performance and constraints
        
        Indexes Explained:
        1. Email Index (unique=True):
           - Prevents duplicate email addresses
           - Speeds up login queries
           - Name: "email_1"
        
        2. Username Index (unique=True):
           - Prevents duplicate usernames
           - Speeds up profile lookups
           - Name: "username_1"
        
        Note: Unique indexes are enforced at the database level,
              providing data integrity even outside the application.
        """
        name = "users"  # Collection name in MongoDB
        indexes = [
            IndexModel(
                [("email", ASCENDING)], 
                unique=True, 
                name="email_1"
            ),
            IndexModel(
                [("username", ASCENDING)], 
                unique=True, 
                name="username_1"
            ),
        ]
    
    class Config:
        """
        Pydantic configuration for JSON schema
        
        Provides example data for API documentation (Swagger/ReDoc)
        """
        json_schema_extra = {
            "example": {
                "username": "john_doe",
                "email": "john@example.com",
                "password": "hashedpassword123",
                "full_name": "John Doe",
                "profile_image": "data:image/jpeg;base64,/9j/4AAQSkZJRg...",
                "is_active": True,
                "is_admin": False,
                "created_at": "2026-02-11T07:30:00Z",
                "updated_at": "2026-02-11T07:30:00Z"
            }
        }
    
    def dict(self, *args, **kwargs):
        """
        Override dict method to include _id as string
        Useful for API responses
        """
        data = super().dict(*args, **kwargs)
        if hasattr(self, 'id'):
            data['id'] = str(self.id)
        return data
