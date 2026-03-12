# Improved Axios Interceptor - Race Condition Fix

## The Problem
When your access token expires, multiple API requests fail simultaneously (all those movie requests). Each one tries to refresh the token at the same time, causing:
- Multiple `/auth/refresh` calls
- Wasted bandwidth
- Potential token conflicts

## The Solution: Queue Pattern

```javascript
import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:8000',
});

// Refresh token state management
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  
  failedQueue = [];
};

// Request interceptor - Add access token to every request
api.interceptors.request.use(
  (config) => {
    const accessToken = sessionStorage.getItem('access_token');
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Auto-refresh on 401 (with queue)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Another request is already refreshing, queue this one
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers['Authorization'] = `Bearer ${token}`;
          return api(originalRequest);
        }).catch(err => {
          return Promise.reject(err);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem('refresh_token');
      
      if (!refreshToken) {
        // No refresh token, redirect to login
        isRefreshing = false;
        processQueue(new Error('No refresh token'), null);
        window.location.href = '/login';
        return Promise.reject(error);
      }

      try {
        // Call refresh endpoint
        const { data } = await axios.post(
          'http://localhost:8000/auth/refresh',
          {},
          {
            headers: {
              'Authorization': `Bearer ${refreshToken}`
            }
          }
        );
        
        // Store new tokens
        sessionStorage.setItem('access_token', data.access_token);
        localStorage.setItem('refresh_token', data.refresh_token);
        
        // Update all queued requests with new token
        api.defaults.headers.common['Authorization'] = `Bearer ${data.access_token}`;
        originalRequest.headers['Authorization'] = `Bearer ${data.access_token}`;
        
        // Process queued requests
        processQueue(null, data.access_token);
        
        isRefreshing = false;
        
        // Retry original request
        return api(originalRequest);
        
      } catch (refreshError) {
        // Refresh failed, clear everything and redirect
        processQueue(refreshError, null);
        isRefreshing = false;
        
        sessionStorage.clear();
        localStorage.clear();
        window.location.href = '/login';
        
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;
```

## How It Works

### Scenario: 5 Movie Requests Fail Simultaneously

**Without Queue (Your Current Setup):**
```
Request 1: 401 → Calls /auth/refresh
Request 2: 401 → Calls /auth/refresh  
Request 3: 401 → Calls /auth/refresh
Request 4: 401 → Calls /auth/refresh
Request 5: 401 → Calls /auth/refresh
Result: 5 refresh calls! 😱
```

**With Queue (Improved):**
```
Request 1: 401 → Calls /auth/refresh, sets isRefreshing = true
Request 2: 401 → Sees isRefreshing = true → Waits in queue
Request 3: 401 → Sees isRefreshing = true → Waits in queue
Request 4: 401 → Sees isRefreshing = true → Waits in queue
Request 5: 401 → Sees isRefreshing = true → Waits in queue

Request 1 finishes: Gets new token
→ All queued requests (2-5) get the new token
→ All queued requests retry automatically

Result: 1 refresh call! ✅
```

## Understanding the 401 on /auth/refresh

When you see:
```
INFO: 127.0.0.1:54369 - "POST /auth/refresh HTTP/1.1" 401 Unauthorized
```

This is **expected** in these cases:

1. **During stress test** - You set access token to gibberish, refresh token might also be invalid
2. **Refresh token expired** - After 7 days
3. **Refresh token revoked** - User changed password or logged out from another device
4. **User not found** - User account was deleted

**What should happen:**
✅ Frontend catches the 401 from `/auth/refresh`  
✅ Clears all tokens  
✅ Redirects to `/login`  
✅ User logs in again with email/password

## Testing the Improved Interceptor

### Test 1: Access Token Expired
```javascript
// Manually expire access token
sessionStorage.setItem('access_token', 'gibberish');

// Make multiple requests
Promise.all([
  api.get('/api/movies?limit=10'),
  api.get('/api/movies?limit=20'),
  api.get('/api/movies?limit=30'),
  api.get('/api/movies?sort=rating'),
  api.get('/api/movies?sort=date')
]);

// Expected in Network Tab:
// 1. Five 401 errors (access token invalid)
// 2. ONE POST /auth/refresh (not five!)
// 3. Five retried GET /api/movies (all succeed)
```

### Test 2: Both Tokens Expired
```javascript
// Set both to gibberish
sessionStorage.setItem('access_token', 'gibberish');
localStorage.setItem('refresh_token', 'gibberish');

// Try to fetch movies
await api.get('/api/movies');

// Expected:
// 1. GET /api/movies → 401
// 2. POST /auth/refresh → 401 (refresh token invalid)
// 3. Redirect to /login
// 4. Tokens cleared
```

### Test 3: Normal Flow (No Errors)
```javascript
// Valid tokens in storage
await api.get('/api/movies');

// Expected:
// 1. GET /api/movies → 200 OK
// 2. No refresh needed
```

## Additional Improvements

### Add Loading State
```javascript
// In your component
const [isRefreshingTokens, setIsRefreshingTokens] = useState(false);

// Update interceptor to set global state
window.addEventListener('token-refreshing', () => setIsRefreshingTokens(true));
window.addEventListener('token-refreshed', () => setIsRefreshingTokens(false));

// In interceptor, before refreshing:
window.dispatchEvent(new Event('token-refreshing'));

// After refresh success:
window.dispatchEvent(new Event('token-refreshed'));
```

### Add Retry Limit
```javascript
const MAX_RETRIES = 1;

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    originalRequest._retryCount = originalRequest._retryCount || 0;
    
    if (error.response?.status === 401 && originalRequest._retryCount < MAX_RETRIES) {
      originalRequest._retryCount++;
      // ... rest of refresh logic
    }
    
    return Promise.reject(error);
  }
);
```

## Summary

✅ **Fixed bcrypt version** - Now using 4.0.1  
✅ **Fixed race condition** - Queue pattern prevents multiple refresh calls  
✅ **Handles refresh failure** - Redirects to login when refresh token is invalid  
✅ **Better user experience** - All pending requests succeed after one refresh

Your logs showing multiple movie requests and one refresh call will now be:
```
GET /api/movies?limit=10 → 401
GET /api/movies?limit=20 → 401
GET /api/movies?sort=rating → 401
POST /auth/refresh → 200 ✅ (only one!)
GET /api/movies?limit=10 → 200 ✅ (retried)
GET /api/movies?limit=20 → 200 ✅ (retried)
GET /api/movies?sort=rating → 200 ✅ (retried)
```
