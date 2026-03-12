from fastapi import APIRouter, Depends, HTTPException, status, Request
from app.api.auth.auth_service import AuthService
from app.database.repositories.user_repository import UserRepository
from app.schemas.user_schema import (
    UserRegister, 
    UserLogin, 
    TokenResponse,
    ForgotPasswordRequest,
    ResetPasswordRequest,
    ProfileImageUpdate
)
from app.utils.jwt_utils import get_current_user
from pydantic import BaseModel

router = APIRouter()

# Dependency to get AuthService
def get_auth_service():
    return AuthService(UserRepository())


# ---------------- REGISTER ----------------
@router.post("/register", response_model=TokenResponse)
async def register(
    user_data: UserRegister,
    auth_service: AuthService = Depends(get_auth_service),
):
    """Register a new user"""
    return await auth_service.register_user(user_data)


# ---------------- LOGIN ----------------
@router.post("/login", response_model=TokenResponse)
async def login(
    login_data: UserLogin,
    auth_service: AuthService = Depends(get_auth_service),
):
    """Login user"""
    return await auth_service.login_user(login_data)


# ---------------- FORGOT PASSWORD ----------------
@router.post("/forgot-password")
async def forgot_password(
    request: ForgotPasswordRequest,
    auth_service: AuthService = Depends(get_auth_service),
):
    """Request password reset email"""
    return await auth_service.forgot_password(request)


# ---------------- RESET PASSWORD ----------------
@router.post("/reset-password")
async def reset_password(
    request: ResetPasswordRequest,
    auth_service: AuthService = Depends(get_auth_service),
):
    """Reset password using token from email"""
    return await auth_service.reset_password(request)


# ---------------- REFRESH TOKEN ----------------
@router.post("/refresh")
async def refresh_token(
    request: Request,
    auth_service: AuthService = Depends(get_auth_service),
):
    """
    Refresh access and refresh tokens
    
    Accepts refresh token via Authorization header and returns new tokens.
    Frontend should replace both tokens in localStorage.
    
    Request Header:
        Authorization: Bearer {refresh_token}
    
    Response:
        {
            "access_token": "new_access_token",
            "refresh_token": "new_refresh_token"
        }
    """
    # Extract token from Authorization header
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing or invalid Authorization header"
        )
    
    refresh_token = auth_header.split(" ")[1]
    return await auth_service.refresh_access_token(refresh_token)


# ---------------- GET CURRENT USER PROFILE ----------------
@router.get("/profile")
async def get_current_user_profile(
    current_user: dict = Depends(get_current_user),
    auth_service: AuthService = Depends(get_auth_service),
):
    """
    Get current authenticated user's profile
    
    Returns user data from JWT token payload.
    Frontend calls this to get user info without storing it in localStorage.
    """
    return await auth_service.get_user_profile(current_user.get("sub"))


# ---------------- GET USER PROFILE REVIEWS ----------------
@router.get("/profile/reviews")
async def get_user_profile_reviews(
    current_user: dict = Depends(get_current_user),
    auth_service: AuthService = Depends(get_auth_service),
):
    """Get all reviews by authenticated user with movie details"""
    return await auth_service.get_user_reviews(current_user.get("sub"))


# ---------------- UPDATE USER PROFILE ----------------
@router.put("/profile")
async def update_user_profile(
    profile_data: ProfileImageUpdate,
    current_user: dict = Depends(get_current_user),
    auth_service: AuthService = Depends(get_auth_service),
):
    """
    Update user profile with Base64 encoded image
    Endpoint: PUT /api/auth/profile
    Body: {"profile_image": "data:image/jpeg;base64,..."}
    """
    return await auth_service.update_profile_image(
        current_user.get("sub"),
        profile_data.profile_image
    )


# ---------------- DELETE PROFILE IMAGE ----------------
@router.delete("/profile/image")
async def delete_profile_image(
    current_user: dict = Depends(get_current_user),
    auth_service: AuthService = Depends(get_auth_service),
):
    """
    Delete user's profile image
    Endpoint: DELETE /api/auth/profile/image
    """
    return await auth_service.delete_profile_image(current_user.get("sub"))
