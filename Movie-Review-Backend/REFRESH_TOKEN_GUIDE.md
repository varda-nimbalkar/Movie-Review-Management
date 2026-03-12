# Refresh Token Implementation Guide

## Overview
This system implements JWT refresh tokens for persistent user sessions. Access tokens expire in 30 minutes, while refresh tokens last 7 days.

## How It Works

### Token Types
1. **Access Token**
   - Contains all user data (id, username, email, etc.)
   - Expires in 30 minutes
   - Used for API requests
   - Stored in `sessionStorage`

2. **Refresh Token**
   - Contains minimal data (user_id, token_type)
   - Expires in 7 days
   - Used to get new access tokens
   - Stored in `localStorage`
   - Stored in database for revocation capability

### Authentication Flow

#### 1. Login/Registration
```javascript
// Client sends credentials
POST /auth/login
{
  "email": "user@example.com",
  "password": "SecurePass123"
}

// Server responds with both tokens
{
  "access_token": "eyJhbGci...",
  "refresh_token": "eyJhbGci...",
  "token_type": "bearer"
}

// Client stores tokens
sessionStorage.setItem('access_token', data.access_token);
localStorage.setItem('refresh_token', data.refresh_token);
```

#### 2. Making API Requests
```javascript
// Use access token for all API calls
const token = sessionStorage.getItem('access_token');
fetch('/api/movies', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

#### 3. Refreshing Access Token
```javascript
// When access token expires (after 30 minutes)
POST /auth/refresh
Headers:
  Authorization: Bearer <refresh_token>

// Server validates refresh token and returns new tokens
{
  "access_token": "eyJhbGci...",  // New access token
  "refresh_token": "eyJhbGci...",  // New refresh token (rotated)
  "token_type": "bearer"
}
```

### Frontend Implementation

#### Basic Refresh Function
```javascript
async function refreshAccessToken() {
  const refreshToken = localStorage.getItem('refresh_token');
  
  try {
    const response = await fetch('/auth/refresh', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${refreshToken}`
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      // Update tokens
      sessionStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
      return data.access_token;
    } else {
      // Refresh token expired or invalid
      // Redirect to login
      window.location.href = '/login';
      return null;
    }
  } catch (error) {
    console.error('Token refresh failed:', error);
    window.location.href = '/login';
    return null;
  }
}
```

#### Automatic Token Refresh with Axios
```javascript
import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:8000'
});

// Request interceptor - attach access token
api.interceptors.request.use(
  config => {
    const token = sessionStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Response interceptor - handle 401 errors
api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;
    
    // If 401 error and haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Try to refresh token
      const newAccessToken = await refreshAccessToken();
      
      if (newAccessToken) {
        // Retry original request with new token
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;
```

#### Automatic Token Refresh with Fetch
```javascript
// Enhanced fetch wrapper with auto-refresh
async function apiFetch(url, options = {}) {
  // Add access token to request
  const token = sessionStorage.getItem('access_token');
  const headers = {
    ...options.headers,
    'Authorization': `Bearer ${token}`
  };
  
  // Make request
  let response = await fetch(url, { ...options, headers });
  
  // If 401, try refreshing token
  if (response.status === 401) {
    const newAccessToken = await refreshAccessToken();
    
    if (newAccessToken) {
      // Retry with new token
      headers.Authorization = `Bearer ${newAccessToken}`;
      response = await fetch(url, { ...options, headers });
    }
  }
  
  return response;
}

// Usage
const response = await apiFetch('/api/movies');
const movies = await response.json();
```

## Backend Implementation Details

### Files Modified

1. **app/config/settings.py**
   - Added `REFRESH_TOKEN_EXPIRE_DAYS = 7`

2. **app/utils/jwt_utils.py**
   - Added `create_refresh_token(user)` function
   - Returns JWT with `token_type="refresh"`, expires in 7 days

3. **app/database/models/user_model.py**
   - Added `refresh_token: Optional[str] = None` field
   - Stores current refresh token for revocation

4. **app/schemas/user_schema.py**
   - Updated `TokenResponse` to include `refresh_token: str`

5. **app/api/auth/auth_service.py**
   - `register_user()` now generates both tokens
   - `login_user()` now generates both tokens
   - Stores refresh token in `user.refresh_token` field

6. **app/api/auth/auth_router.py**
   - Added `POST /auth/refresh` endpoint
   - Validates refresh token
   - Checks token matches stored token (revocation)
   - Returns new access and refresh tokens

7. **app/middleware/jwt_middleware.py**
   - Added `/auth/refresh` to `PUBLIC_PATHS`

### Security Features

#### Token Rotation
- New refresh token issued on each refresh
- Old refresh token becomes invalid
- Prevents replay attacks

#### Token Revocation
- Refresh tokens stored in database
- Can invalidate by changing `user.refresh_token`
- Logout can set `user.refresh_token = None`

#### Token Type Validation
```python
# Refresh endpoint only accepts refresh tokens
if payload.get("token_type") != "refresh":
    raise HTTPException(401, "Invalid token type")
```

#### Database Validation
```python
# Check if refresh token matches stored token
if user.refresh_token != refresh_token:
    raise HTTPException(401, "Refresh token has been revoked")
```

## Testing the Implementation

### 1. Register a User
```bash
curl -X POST "http://localhost:8000/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "TestPass123"
  }'
```

Response:
```json
{
  "access_token": "eyJhbGci...",
  "refresh_token": "eyJhbGci...",
  "token_type": "bearer"
}
```

### 2. Use Access Token
```bash
curl -X GET "http://localhost:8000/auth/me" \
  -H "Authorization: Bearer <access_token>"
```

### 3. Refresh Access Token
```bash
curl -X POST "http://localhost:8000/auth/refresh" \
  -H "Authorization: Bearer <refresh_token>"
```

Response:
```json
{
  "access_token": "eyJhbGci...",  # New token
  "refresh_token": "eyJhbGci...",  # New refresh token
  "token_type": "bearer"
}
```

### 4. Test Revocation
```python
# In Python shell or test script
from app.database.models.user_model import User

# Revoke all tokens for a user
user = await User.find_one(User.email == "test@example.com")
user.refresh_token = None
await user.save()

# Now refresh endpoint will return 401
```

## Common Use Cases

### Logout
```javascript
function logout() {
  // Clear tokens
  sessionStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  
  // Optional: Revoke refresh token on server
  const refreshToken = localStorage.getItem('refresh_token');
  if (refreshToken) {
    fetch('/auth/logout', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${refreshToken}`
      }
    });
  }
  
  // Redirect to login
  window.location.href = '/login';
}
```

### Check Token Expiration
```javascript
function isTokenExpired(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const exp = payload.exp * 1000; // Convert to milliseconds
    return Date.now() >= exp;
  } catch (error) {
    return true;
  }
}

// Refresh if access token is about to expire
const accessToken = sessionStorage.getItem('access_token');
if (isTokenExpired(accessToken)) {
  await refreshAccessToken();
}
```

### Remember Me Feature
```javascript
// If user checks "Remember Me", store refresh token in localStorage
// Otherwise, store in sessionStorage (cleared when browser closes)
function login(email, password, rememberMe) {
  const response = await fetch('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  
  // Always store access token in sessionStorage
  sessionStorage.setItem('access_token', data.access_token);
  
  // Store refresh token based on "Remember Me"
  if (rememberMe) {
    localStorage.setItem('refresh_token', data.refresh_token);
  } else {
    sessionStorage.setItem('refresh_token', data.refresh_token);
  }
}
```

## Error Handling

### Refresh Token Errors
- **401 - Invalid refresh token**: Token signature invalid or tampered
- **401 - Expired refresh token**: Token older than 7 days
- **401 - Revoked refresh token**: Token doesn't match stored token
- **401 - Wrong token type**: Access token sent to refresh endpoint
- **404 - User not found**: User deleted after token issued
- **403 - Account disabled**: User account deactivated

### Frontend Error Handling
```javascript
try {
  const newToken = await refreshAccessToken();
  if (newToken) {
    // Success - continue with request
    return apiFetch(originalUrl, originalOptions);
  } else {
    // Failed - redirect to login
    redirectToLogin();
  }
} catch (error) {
  // Network error or server error
  console.error('Refresh failed:', error);
  redirectToLogin();
}
```

## Best Practices

1. **Token Storage**
   - Access token → `sessionStorage` (cleared on tab close)
   - Refresh token → `localStorage` (persists) OR `httpOnly cookie` (most secure)

2. **Token Rotation**
   - Issue new refresh token on each refresh
   - Invalidates old refresh token
   - Detects token theft

3. **Logout**
   - Clear both tokens from client
   - Optionally revoke refresh token on server

4. **HTTPS Only**
   - Always use HTTPS in production
   - Prevents token interception

5. **XSS Protection**
   - Sanitize user input
   - Use Content Security Policy
   - Consider httpOnly cookies for refresh tokens

6. **Monitor Failed Attempts**
   - Log failed refresh attempts
   - Alert on suspicious patterns
   - Rate limit refresh endpoint

## Next Steps

To make this even more secure, consider:

1. **Add httpOnly Cookies** (Production)
   ```python
   # Store refresh token in httpOnly cookie instead of response body
   response.set_cookie(
       key="refresh_token",
       value=refresh_token,
       httponly=True,
       secure=True,  # HTTPS only
       samesite="strict",
       max_age=7*24*60*60  # 7 days
   )
   ```

2. **Add Logout Endpoint**
   ```python
   @router.post("/logout")
   async def logout(current_user: dict = Depends(get_current_user)):
       user = await User.find_one(User.id == current_user["id"])
       user.refresh_token = None
       await user.save()
       return {"message": "Logged out successfully"}
   ```

3. **Add Token Family Tracking**
   - Store token family ID to detect stolen tokens
   - If old token reused, revoke entire family

4. **Add Rate Limiting**
   ```python
   from slowapi import Limiter
   
   limiter = Limiter(key_func=get_remote_address)
   
   @router.post("/refresh")
   @limiter.limit("5/minute")
   async def refresh_token(...):
       ...
   ```

5. **Add Fingerprinting**
   - Include browser/device info in token
   - Detect if token used from different device

## Summary

✅ Access tokens expire in 30 minutes (short-lived, secure)
✅ Refresh tokens last 7 days (long-lived, convenient)
✅ Refresh tokens stored in database (can be revoked)
✅ Token rotation on each refresh (prevents replay)
✅ Type validation (access vs refresh tokens)
✅ Automatic token refresh in frontend (seamless UX)

Your users now stay logged in for 7 days without re-entering credentials, while maintaining security with short-lived access tokens! 🎉
