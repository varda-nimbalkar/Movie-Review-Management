"""
User Repository - Beanie ODM
----------------------------
Data access layer using Beanie ODM for MongoDB operations.
Provides type-safe, clean API for user data management.
"""
from app.database.models.user_model import User
from typing import Optional
from beanie import PydanticObjectId
from datetime import datetime

class UserRepository:
    """User Repository using Beanie ODM"""
    
    # ==================== CREATE ====================
    
    async def create_user(self, user: User) -> User:
        """Create new user in database"""
        await user.insert()
        return user
    
    # ==================== READ ====================
    
    async def find_by_email(self, email: str) -> Optional[User]:
        """Find user by email address"""
        return await User.find_one(User.email == email)
    
    async def find_by_username(self, username: str) -> Optional[User]:
        """Find user by username"""
        return await User.find_one(User.username == username)
    
    async def find_by_id(self, user_id: str | PydanticObjectId) -> Optional[User]:
        """
        Find user by ID
        Accepts both string and PydanticObjectId types
        """
        if isinstance(user_id, str):
            user_id = PydanticObjectId(user_id)
        return await User.get(user_id)
    
    async def email_exists(self, email: str) -> bool:
        """Check if email is already registered"""
        user = await self.find_by_email(email)
        return user is not None
    
    async def username_exists(self, username: str) -> bool:
        """Check if username is already taken"""
        user = await self.find_by_username(username)
        return user is not None
    
    # ==================== UPDATE ====================
    
    async def update(self, user: User) -> User:
        """
        Update user document
        Updates updated_at timestamp automatically
        """
        user.updated_at = datetime.utcnow()
        await user.save()
        return user
    
    async def update_profile(
        self, 
        user_id: str | PydanticObjectId,
        username: Optional[str] = None,
        email: Optional[str] = None,
        full_name: Optional[str] = None,
        profile_image: Optional[str] = None
    ) -> Optional[User]:
        """
        Update user profile fields
        Only updates provided fields (partial update)
        """
        user = await self.find_by_id(user_id)
        if not user:
            return None
        
        if username is not None:
            user.username = username
        if email is not None:
            user.email = email
        if full_name is not None:
            user.full_name = full_name
        if profile_image is not None:
            user.profile_image = profile_image
        
        return await self.update(user)
    
    async def update_password(self, user_id: str | PydanticObjectId, hashed_password: str) -> bool:
        """
        Update user password
        Returns True if successful, False otherwise
        """
        try:
            user = await self.find_by_id(user_id)
            if user:
                user.password = hashed_password
                await self.update(user)
                return True
            return False
        except Exception as e:
            print(f"Error updating password: {e}")
            return False
    
    async def update_refresh_token(
        self, 
        user_id: str | PydanticObjectId, 
        refresh_token: Optional[str]
    ) -> bool:
        """
        Update user's refresh token
        Used for token rotation and revocation
        """
        try:
            user = await self.find_by_id(user_id)
            if user:
                user.refresh_token = refresh_token
                await self.update(user)
                return True
            return False
        except Exception as e:
            print(f"Error updating refresh token: {e}")
            return False
    
    # ==================== DELETE ====================
    
    async def delete_profile_image(self, user_id: str | PydanticObjectId) -> bool:
        """
        Remove profile image from user
        Sets profile_image to None
        """
        try:
            user = await self.find_by_id(user_id)
            if user:
                user.profile_image = None
                await self.update(user)
                return True
            return False
        except Exception as e:
            print(f"Error deleting profile image: {e}")
            return False
    
    async def delete_user(self, user_id: str | PydanticObjectId) -> bool:
        """
        Delete user from database
        Returns True if successful, False otherwise
        """
        try:
            user = await self.find_by_id(user_id)
            if user:
                await user.delete()
                return True
            return False
        except Exception as e:
            print(f"Error deleting user: {e}")
            return False
    
    async def deactivate_user(self, user_id: str | PydanticObjectId) -> bool:
        """
        Deactivate user account (soft delete)
        Sets is_active to False
        """
        try:
            user = await self.find_by_id(user_id)
            if user:
                user.is_active = False
                await self.update(user)
                return True
            return False
        except Exception as e:
            print(f"Error deactivating user: {e}")
            return False
    
    async def activate_user(self, user_id: str | PydanticObjectId) -> bool:
        """
        Activate user account
        Sets is_active to True
        """
        try:
            user = await self.find_by_id(user_id)
            if user:
                user.is_active = True
                await self.update(user)
                return True
            return False
        except Exception as e:
            print(f"Error activating user: {e}")
            return False
