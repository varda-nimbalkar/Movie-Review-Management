"""
User Schemas - Enhanced with Profile Image Support
--------------------------------------------------
These schemas define the structure of data for API requests and responses.

Why separate schemas from models?
- Security: We don't want to expose sensitive fields (like passwords)
- Flexibility: API structure can differ from database structure
- Validation: Different validation rules for input vs output

Profile Image Handling:
- Stored as Base64 encoded string
- Format: "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
- Validation handled at router level (size, type)
- Included in UserResponse for frontend display
"""

from pydantic import BaseModel, EmailStr, Field, ConfigDict, field_validator
from typing import Optional
from datetime import datetime

class UserRegister(BaseModel):
    """
    Registration Request Schema
    
    When a new user registers, they send this data to the API.
    
    Fields:
    - username: Their chosen username (3-50 characters)
    - email: Their email address (must be valid email format)
    - password: Their chosen password (min 8 characters for security)
    - full_name: Optional full name
    
    Why these validations?
    - min_length ensures data quality
    - EmailStr prevents invalid emails
    - Strong password requirement improves security
    
    Note: Profile image can be added after registration via update endpoint
    """
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(..., min_length=8)
    full_name: Optional[str] = Field(None, max_length=100)

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "username": "john_doe",
                "email": "john@example.com",
                "password": "SecurePass123!",
                "full_name": "John Doe"
            }
        }
    )

class UserLogin(BaseModel):
    """
    Login Request Schema
    
    When a user logs in, they send their credentials.
    
    Fields:
    - email: User's email
    - password: User's password (plain text, will be hashed for comparison)
    
    Note: We could use username OR email for login, but email is more common
    """
    email: EmailStr
    password: str

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "email": "john@example.com",
                "password": "SecurePass123!"
            }
        }
    )

class UserResponse(BaseModel):
    """
    User Response Schema
    
    This is what we send BACK to the client after successful operations.
    
    Important Security Note:
    - NO PASSWORD FIELD! We NEVER send passwords to clients
    - Even hashed passwords shouldn't be exposed
    
    Fields include all user info except password.
    
    Profile Image Handling:
    - profile_image is Base64 string or None
    - Frontend can directly use this in <img> src attribute
    - Format: "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
    """
    id: str  # MongoDB ObjectId as string
    username: str
    email: EmailStr
    full_name: Optional[str] = None
    profile_image: Optional[str] = Field(
        None, 
        description="Base64 encoded profile image with MIME type prefix"
    )
    is_active: bool
    is_admin: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "id": "507f1f77bcf86cd799439011",
                "username": "john_doe",
                "email": "john@example.com",
                "full_name": "John Doe",
                "profile_image": "data:image/jpeg;base64,/9j/4AAQSkZJRg...",
                "is_active": True,
                "is_admin": False,
                "created_at": "2024-01-27T10:30:00",
                "updated_at": "2024-01-28T15:45:00"
            }
        }
    )

class UserUpdate(BaseModel):
    """
    User Update Schema
    
    When a user wants to update their profile, they can change these fields.
    
    All fields are Optional because user might only want to update one thing.
    
    Security Note:
    - Password updates handled separately with proper verification
    - Email changes might require verification in production
    
    Profile Image Notes:
    - Accepts Base64 encoded string
    - Validation (size, format) done at router level
    - Set to None to remove profile image
    """
    username: Optional[str] = Field(None, min_length=3, max_length=50)
    email: Optional[EmailStr] = None
    full_name: Optional[str] = Field(None, max_length=100)
    profile_image: Optional[str] = Field(
        None,
        description="Base64 encoded image string or None to remove"
    )

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "full_name": "John Michael Doe",
                "profile_image": "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
            }
        }
    )

from pydantic import BaseModel

class ProfileImageUpdate(BaseModel):
    """Schema for profile image update with Base64"""
    profile_image: str  # Base64 string with data URI prefix (data:image/jpeg;base64,...)

class TokenResponse(BaseModel):
    """
    JWT Token Response Schema
    
    After successful login, we send back JWT tokens.
    
    Fields:
    - access_token: The JWT access token (contains all user data, expires in 30 min)
    - refresh_token: The JWT refresh token (for getting new access tokens, expires in 7 days)
    - token_type: Always "bearer" (OAuth 2.0 standard)
    - user: Complete user information (including profile_image)
    
    How it works:
    1. User logs in with email/password
    2. We verify credentials
    3. We generate both access and refresh tokens with ALL user information
    4. Client stores both tokens
       - access_token in sessionStorage (short-lived)
       - refresh_token in localStorage (long-lived)
    5. Client sends access token with every request
    6. When access token expires, use refresh token to get new access token
    7. We decode token to get user info (no database lookup needed)
    
    Security Benefits:
    - Access token expires quickly (30 min) - limits damage if stolen
    - Refresh token lasts longer (7 days) - better UX
    - Refresh tokens can be revoked from database
    - Token is signed and cannot be tampered with
    
    Profile Image in Token:
    - User profile image is NOT stored in JWT (too large)
    - Profile image fetched from database when needed
    - Frontend caches profile image separately
    """
    access_token: str
    refresh_token: Optional[str] = None
    token_type: str = "bearer"
    user: UserResponse

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "token_type": "bearer",
                "user": {
                    "id": "507f1f77bcf86cd799439011",
                    "username": "john_doe",
                    "email": "john@example.com",
                    "full_name": "John Doe",
                    "profile_image": "data:image/jpeg;base64,/9j/4AAQSkZJRg...",
                    "is_active": True,
                    "is_admin": False,
                    "created_at": "2024-01-27T10:30:00",
                    "updated_at": None
                }
            }
        }
    )

class ForgotPasswordRequest(BaseModel):
    """
    Forgot Password Request Schema
    
    User provides their email to receive password reset link.
    """
    email: EmailStr

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "email": "john@example.com"
            }
        }
    )

class ResetPasswordRequest(BaseModel):
    """
    Reset Password Request Schema
    
    User provides the reset token and their new password.
    """
    token: str
    new_password: str = Field(..., min_length=8)

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "new_password": "NewSecurePass123!"
            }
        }
    )

class ChangePasswordRequest(BaseModel):
    """
    Change Password Request Schema
    
    User provides old password and new password to change their password.
    Requires authentication.
    """
    old_password: str
    new_password: str = Field(..., min_length=8)

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "old_password": "OldSecurePass123!",
                "new_password": "NewSecurePass123!"
            }
        }
    )

# Response Models for API endpoints
class MessageResponse(BaseModel):
    """Generic message response for success/info messages"""
    message: str
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "message": "Operation completed successfully"
            }
        }
    )

class ErrorResponse(BaseModel):
    """Generic error response"""
    detail: str
    
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "detail": "Error description here"
            }
        }
    )
