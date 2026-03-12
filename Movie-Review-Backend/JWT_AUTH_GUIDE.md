# JWT Authentication Guide

## Overview

This project now implements **stateless JWT authentication** where all user information is embedded in the JWT token. The frontend only stores the token, not the user object.

## Changes Made

### 1. **Updated JWT Token Creation** (`app/utils/jwt_utils.py`)

**Before:**
```python
token_data = {
    "sub": str(user.id),
    "email": user.email,
    "username": user.username
}
access_token = create_access_token(token_data)
```

**After:**
```python
# All user information is now embedded in the JWT token
access_token = create_access_token(user)  # Pass entire user object
```

**JWT Payload Now Contains:**
- `sub` - User ID (standard JWT claim)
- `id` - User ID (duplicate for convenience)
- `username` - Username
- `email` - Email address
- `full_name` - Full name
- `profile_image` - Profile image URL
- `is_active` - Account status
- `is_admin` - Admin role
- `created_at` - Account creation date
- `updated_at` - Last update date
- `exp` - Token expiration time
- `iat` - Token issued at time

### 2. **Updated Authentication Response** (`app/schemas/user_schema.py`)

**Before:**
```json
{
  "access_token": "eyJhbGci...",
  "token_type": "bearer",
  "user": {
    "id": "...",
    "username": "...",
    "email": "...",
    ...
  }
}
```

**After:**
```json
{
  "access_token": "eyJhbGci...",
  "token_type": "bearer"
}
```

**⚠️ Important:** User data is now **inside** the JWT token, not returned separately.

### 3. **Created JWT Middleware** (`app/middleware/jwt_middleware.py`)

A FastAPI middleware similar to Django's `JWTTenantMiddleware` that:
- Intercepts all requests
- Validates JWT tokens from Authorization header
- Extracts user information from token payload
- Attaches user data to `request.state`
- Handles public/protected routes
- Provides detailed error messages

**Public Routes (No Auth Required):**
- `/` - API root
- `/docs` - Swagger documentation
- `/redoc` - ReDoc documentation
- `/openapi.json` - OpenAPI schema
- `/auth/register` - User registration
- `/auth/login` - User login

**All other routes require authentication.**

### 4. **Added `/auth/me` Endpoint** (`app/api/auth/auth_router.py`)

New endpoint to get current user information from the JWT token:

```python
GET /auth/me
Headers:
    Authorization: Bearer <token>

Response:
{
    "id": "...",
    "username": "...",
    "email": "...",
    "full_name": "...",
    "is_active": true,
    "is_admin": false,
    ...
}
```

## Frontend Integration

### Old Way ❌ (Don't do this)

```javascript
// Login
const response = await fetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
});
const data = await response.json();

// ❌ Storing user object separately
sessionStorage.setItem('token', data.access_token);
sessionStorage.setItem('user', JSON.stringify(data.user));  // DON'T DO THIS
```

### New Way ✅ (Correct)

```javascript
// Login
const response = await fetch('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
});
const data = await response.json();

// ✅ Store ONLY the token
sessionStorage.setItem('token', data.access_token);

// To get user data, call /auth/me endpoint
const getUserData = async () => {
    const token = sessionStorage.getItem('token');
    const response = await fetch('/auth/me', {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    return await response.json();
};

// Or decode the token client-side (requires jwt-decode library)
import jwtDecode from 'jwt-decode';
const token = sessionStorage.getItem('token');
const userData = jwtDecode(token);
console.log(userData);
```

### Making Authenticated Requests

```javascript
const token = sessionStorage.getItem('token');

const response = await fetch('/api/movies', {
    headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    }
});
```

## How It Works

### 1. Registration/Login Flow

```
User → POST /auth/login
       ↓
       ┌─────────────────────────────┐
       │ 1. Verify credentials       │
       │ 2. Create JWT with user data│
       │ 3. Sign token with secret   │
       └─────────────────────────────┘
       ↓
       {"access_token": "eyJ...", "token_type": "bearer"}
       ↓
User stores token in sessionStorage
```

### 2. Protected Request Flow

```
User → GET /api/movies with Authorization: Bearer <token>
       ↓
       ┌─────────────────────────────────┐
       │ JWT Middleware (Runs First)     │
       │ 1. Extract token from header    │
       │ 2. Verify signature             │
       │ 3. Decode payload               │
       │ 4. Attach to request.state.user │
       └─────────────────────────────────┘
       ↓
       ┌─────────────────────────────────┐
       │ Route Handler                    │
       │ 1. Access user via dependency   │
       │ 2. Process request              │
       │ 3. Return response              │
       └─────────────────────────────────┘
       ↓
       Response sent to user
```

### 3. Accessing User in Endpoints

**Method 1: Using Dependency Injection**

```python
from fastapi import Depends
from app.utils.jwt_utils import get_current_user

@router.get("/profile")
async def get_profile(current_user: dict = Depends(get_current_user)):
    return {
        "message": f"Hello, {current_user['username']}!",
        "email": current_user['email'],
        "is_admin": current_user['is_admin']
    }
```

**Method 2: Using Request State**

```python
from fastapi import Request
from app.middleware.jwt_middleware import get_current_user_from_state

@router.get("/profile")
async def get_profile(request: Request):
    user = get_current_user_from_state(request)
    return {"user": user}
```

**Method 3: Direct Access to Request State**

```python
from fastapi import Request

@router.get("/profile")
async def get_profile(request: Request):
    # Middleware attaches these to request.state
    user_id = request.state.user_id
    email = request.state.email
    is_admin = request.state.is_admin
    full_user = request.state.user  # Complete user object
    
    return {"user_id": user_id, "email": email}
```

## Security Benefits

1. **Stateless Authentication**
   - No session storage on server
   - Horizontally scalable
   - No database lookup on every request

2. **Single Source of Truth**
   - User data is in the token
   - Frontend doesn't maintain separate user state
   - Token expiration forces re-authentication

3. **Reduced Attack Surface**
   - No session hijacking risk
   - Token is signed (can't be tampered)
   - Short expiration time (30 minutes default)

4. **Better User Experience**
   - Automatic logout when token expires
   - Clear authentication state
   - Easier to implement token refresh

## Token Expiration

**Default:** 30 minutes (configured in `settings.py`)

When token expires:
1. Request fails with 401 Unauthorized
2. Frontend detects expired token
3. User is redirected to login page
4. User logs in again
5. New token is issued

## Testing the Changes

### 1. Register a New User

```bash
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "full_name": "Test User"
  }'
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

### 2. Decode the Token (for verification)

Go to [jwt.io](https://jwt.io) and paste the token to see the payload:

```json
{
  "sub": "6979f48430c9bc49168d744a",
  "id": "6979f48430c9bc49168d744a",
  "username": "testuser",
  "email": "test@example.com",
  "full_name": "Test User",
  "profile_image": null,
  "is_active": true,
  "is_admin": false,
  "created_at": "2026-01-31T12:00:00",
  "updated_at": null,
  "exp": 1738329600,
  "iat": 1738327800
}
```

### 3. Get Current User

```bash
curl -X GET http://localhost:8000/auth/me \
  -H "Authorization: Bearer <your_token>"
```

**Response:**
```json
{
  "id": "6979f48430c9bc49168d744a",
  "username": "testuser",
  "email": "test@example.com",
  "full_name": "Test User",
  "profile_image": null,
  "is_active": true,
  "is_admin": false,
  "created_at": "2026-01-31T12:00:00",
  "updated_at": null
}
```

### 4. Access Protected Route

```bash
curl -X GET http://localhost:8000/api/movies \
  -H "Authorization: Bearer <your_token>"
```

## Migration Notes for Frontend Developers

### What Changed?

1. **Login/Register Response**
   - No longer returns `user` object
   - Only returns `access_token` and `token_type`

2. **User Data Storage**
   - Don't store user object in sessionStorage
   - Only store the token
   - Get user data by calling `/auth/me` or decoding token

3. **User Data Access**
   - Call `/auth/me` when you need user info
   - Or decode token client-side with `jwt-decode`

### Update Your Code

**Before:**
```javascript
// Login
const { access_token, user } = await loginAPI(email, password);
sessionStorage.setItem('token', access_token);
sessionStorage.setItem('user', JSON.stringify(user));  // ❌ Remove this

// Get user
const user = JSON.parse(sessionStorage.getItem('user'));  // ❌ Remove this
```

**After:**
```javascript
// Login
const { access_token } = await loginAPI(email, password);
sessionStorage.setItem('token', access_token);  // ✅ Only store token

// Get user - Option 1: Call API
const user = await fetch('/auth/me', {
    headers: { 'Authorization': `Bearer ${access_token}` }
}).then(r => r.json());

// Get user - Option 2: Decode token
import jwtDecode from 'jwt-decode';
const user = jwtDecode(access_token);
```

## Configuration

### Change Token Expiration Time

Edit `backend/app/config/settings.py`:

```python
ACCESS_TOKEN_EXPIRE_MINUTES = 30  # Change to desired value
```

### Add More Public Routes

Edit `backend/app/middleware/jwt_middleware.py`:

```python
PUBLIC_PATHS = [
    "/",
    "/docs",
    "/redoc",
    "/openapi.json",
    "/auth/register",
    "/auth/login",
    "/public-endpoint",  # Add your public route
]
```

## Troubleshooting

### Error: "Authorization header required"

**Cause:** Missing Authorization header
**Solution:** Add `Authorization: Bearer <token>` to request headers

### Error: "Token has expired. Please login again."

**Cause:** Token expired (default: 30 minutes)
**Solution:** Redirect user to login page

### Error: "Invalid token"

**Cause:** Token signature verification failed
**Solution:** Token might be tampered or wrong secret key used

### Error: "Could not validate credentials"

**Cause:** Token decode failed
**Solution:** Check if token is properly formatted

## Best Practices

1. **Token Storage**
   - Use `sessionStorage` for single-tab sessions
   - Use `localStorage` for persistent login
   - Never store token in cookies without httpOnly flag

2. **Token Refresh**
   - Implement token refresh mechanism for better UX
   - Refresh token before it expires
   - Use refresh tokens for long-lived sessions

3. **Error Handling**
   - Always handle 401 errors globally
   - Redirect to login on authentication errors
   - Clear token on logout

4. **Security**
   - Always use HTTPS in production
   - Never log tokens
   - Set appropriate CORS headers
   - Use short expiration times

## Summary

✅ **What You Get:**
- Stateless authentication
- All user data in JWT token
- No database lookup on every request
- Scalable architecture
- Clear separation of concerns

✅ **What Frontend Does:**
- Store ONLY the token
- Send token in Authorization header
- Call `/auth/me` or decode token to get user data
- Handle token expiration gracefully

✅ **What Backend Does:**
- Validate token on every request (via middleware)
- Extract user data from token
- No session storage needed
- Return user data from token payload
