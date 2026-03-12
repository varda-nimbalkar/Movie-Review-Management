"""
Authentication Service
----------------------
Handles:
- User registration
- User login
- Password verification
- JWT token generation
- Role-based access (User / Admin)

Business Rules:
- Email must be unique
- Username must be unique
- Password must be hashed before storage
- JWT token contains role info (is_admin)
"""

from datetime import datetime, timedelta
import time
from fastapi import HTTPException, status, Depends
from fastapi.security import OAuth2PasswordBearer
from app.utils.jwt_utils import create_access_token, create_refresh_token, verify_access_token
from app.database.repositories.user_repository import UserRepository
from app.schemas.user_schema import (
    UserRegister,
    UserLogin,
    TokenResponse,
    UserResponse,
    ForgotPasswordRequest,
    ResetPasswordRequest,
)
from app.database.models.user_model import User
from app.utils.password_utils import hash_password, verify_password
from app.utils.email_utils import send_password_reset_email
from app.config.settings import settings
from jose import jwt, JWTError
from bson import ObjectId  
from app.database.connection import get_database 


# OAuth2 scheme (used to extract token from Authorization header)
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


class AuthService:
    """
    Authentication Service - Business logic for auth operations
    """

    def __init__(self, user_repository: UserRepository):
        self.user_repo = user_repository

    # ==========================================================
    # REGISTER USER
    # ==========================================================
    async def register_user(self, user_data: UserRegister) -> TokenResponse:
        """
        Register a new normal user (NOT admin)
        """

        # 1. Check email uniqueness
        if await self.user_repo.email_exists(user_data.email):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered",
            )

        # 2. Check username uniqueness
        if await self.user_repo.username_exists(user_data.username):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already taken",
            )

        # 3. Hash password
        hashed_password = hash_password(user_data.password)

        # 4. Create User object
        new_user = User(
            username=user_data.username,
            email=user_data.email,
            password=hashed_password,
            full_name=user_data.full_name,
            is_active=True,
            is_admin=False,  # 🔒 NORMAL USER
            created_at=datetime.utcnow(),
        )

        # 5. Save to DB (returns User object)
        created_user = await self.user_repo.create_user(new_user)

        # 6. Create JWT (dict passed)
        token_data = {
            "sub": str(created_user.id),
            "email": created_user.email,
            "username": created_user.username,
            "is_admin": created_user.is_admin,
        }
        access_token = create_access_token(token_data)
        
        # Add login_time to refresh token for absolute session timeout
        current_time = time.time()  # Use time.time() for correct UTC timestamp
        refresh_data = {
            "sub": str(created_user.id),
            "login_time": current_time  # Track original login
        }
        refresh_token = create_refresh_token(refresh_data)

        # 7. Prepare user response
        user_response = UserResponse(
            id=str(created_user.id),
            username=created_user.username,
            email=created_user.email,
            full_name=created_user.full_name,
            profile_image=created_user.profile_image,
            is_active=created_user.is_active,
            is_admin=created_user.is_admin,
            created_at=created_user.created_at,
            updated_at=created_user.updated_at,
        )

        return TokenResponse(
            access_token=access_token,
            refresh_token=refresh_token,
            token_type="bearer",
            user=user_response,
        )

    # ==========================================================
    # LOGIN USER / ADMIN
    # ==========================================================
    async def login_user(self, login_data: UserLogin) -> TokenResponse:
        """
        Login user or admin using email + password
        """

        # 1. Find user by email
        user: User = await self.user_repo.find_by_email(login_data.email)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        # 2. Verify password
        if not verify_password(login_data.password, user.password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        # 3. Check account status
        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Account disabled",
            )

        # 4. Create JWT (dict passed)
        token_data = {
            "sub": str(user.id),
            "email": user.email,
            "username": user.username,
            "is_admin": user.is_admin,
        }
        access_token = create_access_token(token_data)
        
        # Add login_time to refresh token for absolute session timeout
        current_time = time.time()  # Use time.time() for correct UTC timestamp
        print(f"LOGIN: User {user.email} - login_time set to {current_time}")
        refresh_data = {
            "sub": str(user.id),
            "login_time": current_time  # Track original login
        }
        refresh_token = create_refresh_token(refresh_data)

        # 5. Prepare response
        user_response = UserResponse(
            id=str(user.id),
            username=user.username,
            email=user.email,
            full_name=user.full_name,
            profile_image=user.profile_image,
            is_active=user.is_active,
            is_admin=user.is_admin,
            created_at=user.created_at,
            updated_at=user.updated_at,
        )

        return TokenResponse(
            access_token=access_token,
            refresh_token=refresh_token,
            token_type="bearer",
            user=user_response,
        )

    # ==========================================================
    # FORGOT PASSWORD
    # ==========================================================
    async def forgot_password(self, request: ForgotPasswordRequest) -> dict:
        """
        Send password reset email if user exists
        
        Security: Always return success to prevent email enumeration attacks
        """
        # Check if user exists
        user = await self.user_repo.find_by_email(request.email)
        
        if user:
            # Create password reset token (valid for 30 minutes)
            reset_token_data = {
                "sub": str(user.id),
                "email": user.email,
                "type": "password_reset"
            }
            
            # Create special token for password reset
            reset_token = jwt.encode(
                reset_token_data,
                settings.JWT_SECRET_KEY,
                algorithm=settings.JWT_ALGORITHM
            )
            
            # Send email
            email_sent = await send_password_reset_email(user.email, reset_token)
            
            if not email_sent:
                # Log the error but don't expose it to user
                print(f"⚠️ Failed to send reset email to {user.email}")
        else:
            # User doesn't exist, but don't reveal this for security
            print(f"⚠️ Password reset requested for non-existent email: {request.email}")
        
        # Always return success to prevent email enumeration
        return {
            "success": True,
            "message": "If an account exists with this email, a password reset link has been sent."
        }

    # ==========================================================
    # RESET PASSWORD
    # ==========================================================
    async def reset_password(self, request: ResetPasswordRequest) -> dict:
        """
        Reset user password using the reset token
        """
        try:
            # Verify and decode the reset token
            payload = jwt.decode(
                request.token,
                settings.JWT_SECRET_KEY,
                algorithms=[settings.JWT_ALGORITHM]
            )
            
            # Verify it's a password reset token
            if payload.get("type") != "password_reset":
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid token type"
                )
            
            user_id = payload.get("sub")
            email = payload.get("email")
            
            if not user_id or not email:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid token"
                )
            
        except JWTError:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid or expired reset token"
            )
        
        # Find user
        user = await self.user_repo.find_by_email(email)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )
        
        # Hash new password
        hashed_password = hash_password(request.new_password)
        
        # Update password in database
        updated = await self.user_repo.update_password(str(user.id), hashed_password)
        
        if not updated:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to update password"
            )
        
        return {
            "success": True,
            "message": "Password has been reset successfully. You can now login with your new password."
        }

    # ==========================================================
    # REFRESH TOKEN
    # ==========================================================
    async def refresh_access_token(self, refresh_token: str) -> dict:
        """
        Generate new access and refresh tokens using a valid refresh token
        
        Token Rotation:
        - Validates the provided refresh token
        - Issues new access and refresh tokens
        - Frontend stores both tokens in localStorage
        """
        try:
            # Decode and verify refresh token
            payload = jwt.decode(
                refresh_token,
                settings.JWT_SECRET_KEY,
                algorithms=[settings.JWT_ALGORITHM]
            )
            
            # Verify token type
            if payload.get("token_type") != "refresh":
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid token type. Expected refresh token."
                )
            
            user_id = payload.get("sub")
            if not user_id:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid token payload"
                )
            
        except jwt.ExpiredSignatureError:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Refresh token has expired. Please login again."
            )
        except JWTError:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid refresh token"
            )
        
        # Get user from database
        user = await self.user_repo.find_by_id(user_id)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )
        
        # Check if user is active
        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Account is disabled"
            )
        
        # Check absolute session timeout
        login_time = payload.get("login_time")
        if login_time:
            # Calculate session age using timestamps (avoid timezone issues)
            current_time = time.time()
            session_age_seconds = current_time - login_time
            
            # Calculate absolute timeout based on REFRESH_TOKEN settings
            if settings.REFRESH_TOKEN_EXPIRE_MINUTES > 0:
                max_session_seconds = settings.REFRESH_TOKEN_EXPIRE_MINUTES * 60
            else:
                max_session_seconds = settings.REFRESH_TOKEN_EXPIRE_DAYS * 24 * 60 * 60
            
            if session_age_seconds >= max_session_seconds:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Session expired. Please login again."
                )
            
            # Calculate remaining session time for new refresh token
            remaining_seconds = max_session_seconds - session_age_seconds
            remaining_session_time = timedelta(seconds=remaining_seconds)
        else:
            # No login_time found (old token), use default
            if settings.REFRESH_TOKEN_EXPIRE_MINUTES > 0:
                remaining_session_time = timedelta(minutes=settings.REFRESH_TOKEN_EXPIRE_MINUTES)
            else:
                remaining_session_time = timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
        
        # Generate new tokens
        token_data = {
            "sub": str(user.id),
            "email": user.email,
            "username": user.username,
            "is_admin": user.is_admin,
        }
        new_access_token = create_access_token(token_data)
        
        # New refresh token keeps original login_time and expires at session end
        new_refresh_data = {
            "sub": str(user.id),
            "login_time": login_time  # Preserve original login time
        }
        # Pass remaining time so exp matches actual session end
        new_refresh_token = create_refresh_token(new_refresh_data, expires_delta=remaining_session_time)
        
        return {
            "access_token": new_access_token,
            "refresh_token": new_refresh_token
        }
    # ==========================================================
    # GET USER PROFILE
    # ==========================================================
    async def get_user_profile(self, user_id: str) -> dict:
        """
        Get user profile by user ID
        
        Args:
            user_id: User ID from JWT token
            
        Returns:
            User profile data
        """
        try:
            if not user_id:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid token"
                )
            
            # Get user from database
            user = await User.get(ObjectId(user_id))
            
            if not user:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="User not found"
                )
            
            # Prepare response
            user_data = user.dict()
            user_data.pop("password", None)
            user_data.pop("hashed_password", None)
            
            if "_id" in user_data:
                user_data["id"] = str(user_data["_id"])
                user_data.pop("_id", None)
            
            return {
                "success": True,
                "data": user_data
            }
            
        except HTTPException:
            raise
        except Exception as e:
            print(f"❌ Error fetching profile: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,detail=str(e)
            )
    # ==========================================================
    # GET USER REVIEWS
    # ==========================================================
    async def get_user_reviews(self, user_id: str) -> dict:
        """
        Get all reviews by user with movie details
        
        Args:
            user_id: User ID from JWT token
            
        Returns:
            List of reviews with movie details
        """
        try:
            if not user_id:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid token"
                )
            
            db = await get_database()
            
            # Try to match user_id as both string and ObjectId
            try:
                user_obj_id = ObjectId(user_id)
                match_query = {
                    "$or": [
                        {"user_id": user_id},
                        {"user_id": user_obj_id}
                    ]
                }
            except:
                match_query = {"user_id": user_id}
            
            # Aggregation pipeline to join reviews with movies
            pipeline = [
                {"$match": match_query},
                {
                    "$addFields": {
                        "movie_obj_id": {
                            "$cond": {
                                "if": {"$eq": [{"$type": "$movie_id"}, "string"]},
                                "then": {"$toObjectId": "$movie_id"},
                                "else": "$movie_id"
                            }
                        }
                    }
                },
                {
                    "$lookup": {
                        "from": "movies",
                        "localField": "movie_obj_id",
                        "foreignField": "_id",
                        "as": "movie"
                    }
                },
                {"$unwind": {"path": "$movie", "preserveNullAndEmptyArrays": True}},
                {"$sort": {"created_at": -1}},
                {
                    "$project": {
                        "_id": {
                            "$cond": {
                                "if": {"$eq": [{"$type": "$_id"}, "objectId"]},
                                "then": {"$toString": "$_id"},
                                "else": "$_id"
                            }
                        },
                        "movie_id": {
                            "$cond": {
                                "if": {"$eq": [{"$type": "$movie_obj_id"}, "objectId"]},
                                "then": {"$toString": "$movie_obj_id"},
                                "else": {"$toString": "$movie_id"}
                            }
                        },
                        "user_id": {
                            "$cond": {
                                "if": {"$eq": [{"$type": "$user_id"}, "objectId"]},
                                "then": {"$toString": "$user_id"},
                                "else": "$user_id"
                            }
                        },
                        "rating": 1,
                        "comment": 1,
                        "review_text": "$comment",
                        "created_at": 1,
                        "updated_at": 1,
                        "movie": {
                            "_id": {
                                "$cond": {
                                    "if": {"$eq": [{"$type": "$movie._id"}, "objectId"]},
                                    "then": {"$toString": "$movie._id"},
                                    "else": "$movie._id"
                                }
                            },
                            "title": "$movie.title",
                            "poster_url": "$movie.poster_url",
                            "release_year": "$movie.release_year"
                        }
                    }
                }
            ]
            
            reviews = await db.reviews.aggregate(pipeline).to_list(length=None)
            
            # Additional safety: Convert any remaining ObjectIds to strings
            for review in reviews:
                for key, value in review.items():
                    if isinstance(value, ObjectId):
                        review[key] = str(value)
                    elif isinstance(value, dict):
                        for nested_key, nested_value in value.items():
                            if isinstance(nested_value, ObjectId):
                                value[nested_key] = str(nested_value)
            
            print(f"🔍 Found {len(reviews)} reviews for user {user_id}")
            
            return {
                "success": True,
                "data": reviews,
                "message": f"Retrieved {len(reviews)} reviews"
            }
            
        except Exception as e:
            print(f"❌ Error fetching reviews: {str(e)}")
            import traceback
            traceback.print_exc()
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=str(e)
            )

    # ==========================================================
    # UPDATE PROFILE IMAGE
    # ==========================================================
    async def update_profile_image(self, user_id: str, profile_image: str) -> dict:
        """
        Update user profile image with Base64 encoded data
        
        Args:
            user_id: User ID from JWT token
            profile_image: Base64 encoded image with data URI prefix
            
        Returns:
            Updated user profile data
        """
        try:
            if not user_id:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid token"
                )
            
            # Get user from database
            user = await User.get(ObjectId(user_id))
            
            if not user:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="User not found"
                )
            
            # Validate Base64 image format
            if not profile_image.startswith('data:image'):
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid image format. Must be a data URI with Base64."
                )
            
            # Extract MIME type and validate
            try:
                mime_part = profile_image.split(';')[0].split(':')[1]
                allowed_types = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
                if mime_part not in allowed_types:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail=f"Invalid image type: {mime_part}. Allowed: JPEG, PNG, WebP"
                    )
            except (IndexError, ValueError):
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid data URI format"
                )
            
            # Estimate file size from Base64 (Base64 is ~33% larger than binary)
            base64_data = profile_image.split(',')[1] if ',' in profile_image else profile_image
            estimated_size_mb = (len(base64_data) * 3 / 4) / (1024 * 1024)
            
            if estimated_size_mb > 5:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"File size ({estimated_size_mb:.2f}MB) exceeds 5MB limit"
                )
            
            # Update user profile image
            user.profile_image = profile_image
            user.updated_at = datetime.utcnow()
            await user.save()
            
            print(f"✅ Profile image updated for user {user_id} (Base64, {estimated_size_mb:.2f}MB)")
            
            # Prepare response
            user_data = user.dict()
            user_data.pop('password', None)
            user_data.pop('hashed_password', None)
            if '_id' in user_data:
                user_data['id'] = str(user_data['_id'])
                user_data.pop('_id', None)
            
            return {
                "success": True,
                "data": user_data,
                "message": "Profile updated successfully"
            }
            
        except HTTPException:
            raise
        except Exception as e:
            print(f"❌ Error updating profile: {str(e)}")
            import traceback
            traceback.print_exc()
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to update profile: {str(e)}"
            )

    # ==========================================================
    # DELETE PROFILE IMAGE
    # ==========================================================
    async def delete_profile_image(self, user_id: str) -> dict:
        """
        Delete user's profile image
        
        Args:
            user_id: User ID from JWT token
            
        Returns:
            Success message
        """
        try:
            if not user_id:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid token"
                )
            
            user = await User.get(ObjectId(user_id))
            
            if not user:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="User not found"
                )
            
            # Remove profile image (Base64 data)
            user.profile_image = None
            user.updated_at = datetime.utcnow()
            await user.save()
            
            print(f"🗑️ Profile image deleted for user {user_id}")
            
            return {
                "success": True,
                "message": "Profile image deleted successfully"
            }
            
        except HTTPException:
            raise
        except Exception as e:
            print(f"❌ Error deleting image: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=str(e)
            )


# ==========================================================
# TOKEN → CURRENT USER
# ==========================================================
def get_current_user(token: str = Depends(oauth2_scheme)) -> dict:
    """
    Decode JWT and return payload
    """
    payload = verify_access_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )
    return payload


# ==========================================================
# ADMIN AUTHORIZATION DEPENDENCY
# ==========================================================
def admin_required(current_user: dict = Depends(get_current_user)):
    """
    Allow only admin users
    """
    if not current_user.get("is_admin"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required",
        )
    return current_user
