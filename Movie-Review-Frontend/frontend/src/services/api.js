import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==================== TOKEN REFRESH QUEUE ====================
// Prevents multiple simultaneous refresh calls (race condition fix)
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

// ==================== REQUEST INTERCEPTOR ====================
api.interceptors.request.use(
  (config) => {
    // Skip adding token for auth endpoints
    if (config.url?.includes('/auth/login') || 
        config.url?.includes('/auth/register') || 
        config.url?.includes('/auth/refresh')) {
      return config;
    }

    const token = localStorage.getItem('access_token');
    console.log('🔑 Access token check:', token ? 'EXISTS ✅' : 'NOT FOUND ❌');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('✅ Authorization header added');
    }
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// ==================== RESPONSE INTERCEPTOR ====================
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    console.error('❌ Response error:', error.response?.status, error.response?.data);
    
    // Only handle 401 errors and avoid infinite loops
    if (error.response?.status === 401 && !originalRequest._retry) {
      
      // Don't try to refresh on auth endpoints
      if (originalRequest.url?.includes('/auth/login') || 
          originalRequest.url?.includes('/auth/register') ||
          originalRequest.url?.includes('/auth/refresh')) {
        return Promise.reject(error);
      }
      
      // If already refreshing, queue this request
      if (isRefreshing) {
        console.log('⏳ Token refresh in progress, queueing request...');
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(token => {
            originalRequest.headers['Authorization'] = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch(err => {
            return Promise.reject(err);
          });
      }

      // Mark this request as retried
      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem('refresh_token');
      
      if (!refreshToken) {
        console.error('❌ No refresh token available');
        isRefreshing = false;
        processQueue(new Error('No refresh token available'), null);
        // Clear all storage and redirect to login
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(error);
      }

      try {
        console.log('🔄 Attempting to refresh access token...');
        
        // Call the refresh endpoint
        const response = await axios.post(
          'http://localhost:8000/api/auth/refresh',
          {},
          {
            headers: {
              'Authorization': `Bearer ${refreshToken}`
            }
          }
        );

        const { access_token, refresh_token } = response.data;

        // Store new tokens in localStorage
        localStorage.setItem('access_token', access_token);
        localStorage.setItem('refresh_token', refresh_token);

        console.log('✅ Token refreshed successfully');
        console.log(`📋 Processing ${failedQueue.length} queued requests...`);

        // Update default header
        api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
        
        // Update current request header
        originalRequest.headers['Authorization'] = `Bearer ${access_token}`;

        // Process all queued requests with new token
        processQueue(null, access_token);

        // Retry the original request
        return api(originalRequest);

      } catch (refreshError) {
        console.error('❌ Token refresh failed, logging out');
        
        // Refresh failed - process queue with error
        processQueue(refreshError, null);
        
        // Clear all storage and redirect to login
        localStorage.clear();
        
        window.location.href = '/login';
        
        return Promise.reject(refreshError);
        
      } finally {
        isRefreshing = false;
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;
