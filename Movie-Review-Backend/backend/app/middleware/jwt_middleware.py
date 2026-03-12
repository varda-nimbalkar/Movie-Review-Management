"""
JWT Authentication Middleware
------------------------------
This middleware intercepts all incoming requests and validates JWT tokens.

Similar to Django's JWTTenantMiddleware, but adapted for FastAPI.

Features:
- Validates JWT token from Authorization header
- Extracts user information from token payload
- Attaches user data to request state
- Handles public/protected routes
- Provides detailed error messages

How it works:
1. Check if route is public (no auth needed)
2. Extract token from Authorization header
3. Verify and decode JWT token
4. Attach user info to request.state.user
5. Protected routes can access request.state.user
"""

from typing import Optional, Dict
from fastapi import Request, HTTPException, status
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from jose import jwt

from app.config.settings import settings


class JWTAuthMiddleware(BaseHTTPMiddleware):
    """
    JWT Authentication Middleware for FastAPI
    
    This middleware validates JWT tokens and extracts user information.
    Similar to Django's MiddlewareMixin but adapted for FastAPI/Starlette.
    """
    
    # Public routes that don't require authentication
    PUBLIC_PATHS = [
        "/",
        "/docs",
        "/redoc",
        "/openapi.json",
        "/api/auth/register",
        "/api/auth/login",
        "/api/auth/refresh",  # Allow refresh endpoint without access token
        "/api/auth/forgot-password",
        "/api/auth/reset-password",
    ]
    
    async def dispatch(self, request: Request, call_next):
        """
        Process each request before it reaches the endpoint.
        
        Flow:
        1. Check if path is public → Skip authentication
        2. Extract token from Authorization header
        3. Verify and decode token
        4. Attach user data to request.state
        5. Continue to endpoint
        
        Args:
            request: Incoming HTTP request
            call_next: Next middleware/endpoint in chain
            
        Returns:
            Response from endpoint or error response
        """
        
        # STEP 1: Bypass middleware for public paths
        if self._is_public_path(request.url.path):
            return await call_next(request)
        
        # STEP 2: Get authentication details
        payload, error_response = self._get_auth_details(request)
        
        if error_response:
            return error_response
        
        # STEP 3: Attach user info to request state
        request.state.user = payload
        request.state.user_id = payload.get("sub")
        request.state.email = payload.get("email")
        request.state.is_admin = payload.get("is_admin", False)
        
        # STEP 4: Continue to the endpoint
        response = await call_next(request)
        return response
    
    def _is_public_path(self, path: str) -> bool:
        """
        Check if the path is public (doesn't require auth).
        
        Args:
            path: Request path (e.g., "/auth/login")
            
        Returns:
            bool: True if path is public
        """
        # Exact match for public paths
        if path in self.PUBLIC_PATHS:
            return True
        
        # Partial match for paths starting with public prefixes
        for public_path in self.PUBLIC_PATHS:
            if path.startswith(public_path):
                return True
        
        return False
    
    def _get_auth_details(self, request: Request) -> tuple[Optional[Dict], Optional[JSONResponse]]:
        """
        Extract and validate authentication from request headers.
        
        Similar to Django's _get_auth_details method.
        
        Args:
            request: HTTP request
            
        Returns:
            tuple: (payload_dict, error_response)
                - If successful: (user_payload, None)
                - If failed: (None, error_response)
        """
        auth_header = request.headers.get("Authorization")
        
        if not auth_header:
            return None, JSONResponse(
                status_code=status.HTTP_401_UNAUTHORIZED,
                content={"error": "Authorization header required"},
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        # STEP 1: Parse Authorization header
        try:
            scheme, token = auth_header.split(" ")
            
            if scheme.lower() != "bearer":
                return None, JSONResponse(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    content={"error": "Invalid authentication scheme. Use 'Bearer'"},
                    headers={"WWW-Authenticate": "Bearer"},
                )
        
        except ValueError:
            return None, JSONResponse(
                status_code=status.HTTP_401_UNAUTHORIZED,
                content={"error": "Invalid Authorization header format"},
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        # STEP 2: Verify and decode JWT token
        try:
            payload = jwt.decode(
                token,
                settings.JWT_SECRET_KEY,
                algorithms=[settings.JWT_ALGORITHM],
            )
            
            # STEP 3: Validate required claims
            if not payload.get("sub"):
                return None, JSONResponse(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    content={"error": "Invalid token: missing user identifier"},
                )
            
            return payload, None
        
        except jwt.ExpiredSignatureError:
            return None, JSONResponse(
                status_code=status.HTTP_401_UNAUTHORIZED,
                content={"error": "Token has expired. Please login again."},
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        except jwt.JWTError as e:
            return None, JSONResponse(
                status_code=status.HTTP_401_UNAUTHORIZED,
                content={"error": f"Invalid token: {str(e)}"},
                headers={"WWW-Authenticate": "Bearer"},
            )


# Helper function to get user from request state in endpoints
def get_current_user_from_state(request: Request) -> Dict:
    """
    Get current user from request state.
    
    This can be used as a FastAPI dependency in protected routes.
    
    Usage in endpoint:
        @router.get("/profile")
        async def get_profile(request: Request):
            user = get_current_user_from_state(request)
            return {"user": user}
    
    Args:
        request: FastAPI Request object
        
    Returns:
        dict: User payload from JWT
        
    Raises:
        HTTPException: If user not found in request state
    """
    if not hasattr(request.state, "user"):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required"
        )
    
    return request.state.user
