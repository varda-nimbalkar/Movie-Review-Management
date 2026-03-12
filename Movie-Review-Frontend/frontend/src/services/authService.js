import api from './api';

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @param {string} userData.username - Username (3-50 chars, unique)
 * @param {string} userData.email - Email address (unique)
 * @param {string} userData.password - Password (min 8 chars)
 * @param {string} [userData.full_name] - Full name (optional)
 * @returns {Promise<Object>} Response with access_token, refresh_token
 */
export const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    const { access_token, refresh_token, user } = response.data;

    console.log('✅ Registration successful');

    // Store only tokens in localStorage (no user data for security)
    localStorage.setItem('access_token', access_token);
    localStorage.setItem('refresh_token', refresh_token);

    return {
      success: true,
      data: {
        access_token,
        refresh_token,
        user,
      },
    };
  } catch (error) {
    return handleAuthError(error);
  }
};

/**
 * Login user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} Response with access_token, refresh_token
 */
export const login = async (email, password) => {
  try {
    const response = await api.post('/auth/login', {
      email,
      password,
    });

    const { access_token, refresh_token, user } = response.data;

    console.log('✅ Login successful, saving tokens');

    // Store only tokens in localStorage (no user data for security)
    localStorage.setItem('access_token', access_token);
    localStorage.setItem('refresh_token', refresh_token);

    console.log('✅ Tokens saved - Access:', !!localStorage.getItem('access_token'), 'Refresh:', !!localStorage.getItem('refresh_token'));
    console.log('✅ User data received:', user);

    return {
      success: true,
      data: {
        access_token,
        refresh_token,
        user,
      },
    };
  } catch (error) {
    return handleAuthError(error);
  }
};

/**
 * Logout user
 */
export const logout = () => {
  console.log('🚪 Logging out, clearing all storage');
  localStorage.clear();
};

// ==================== PROFILE MANAGEMENT ====================

/**
 * Get current user profile with profile image
 * @returns {Promise<Object>} User profile data including profile_image
 */
export const getProfile = async () => {
  try {
    const response = await api.get('/auth/profile');
    
    console.log('✅ Profile fetched successfully');
    
    // Return user data without storing in localStorage
    const user = response.data;
    
    return {
      success: true,
      data: user,
    };
  } catch (error) {
    return handleAuthError(error);
  }
};

/**
 * Update user profile with Base64 image
 * @param {Object} profileData - Profile data to update
 * @param {string} profileData.profile_image - Base64 encoded image string
 * @returns {Promise<Object>} Updated user profile
 */
export const updateProfile = async (profileData) => {
  try {
    // Send as JSON, not FormData
    const response = await api.put('/auth/profile', {
      profile_image: profileData.profile_image  // Send Base64 string directly
    }, {
      headers: {
        'Content-Type': 'application/json'  // ✅ Send as JSON, not multipart/form-data
      }
    });
    
    console.log('✅ Profile updated successfully');
    
    // Backend returns { success: true, data: {...}, message: "..." }
    return response.data;
  } catch (error) {
    return handleAuthError(error);
  }
};

/**
 * Delete profile image
 * @returns {Promise<Object>} Success response
 */
export const deleteProfileImage = async () => {
  try {
    const response = await api.delete('/auth/profile/image');
    
    console.log('✅ Profile image deleted successfully');
    
    return {
      success: true,
      message: response.data.message || 'Profile image deleted successfully',
    };
  } catch (error) {
    return handleAuthError(error);
  }
};

// ==================== PASSWORD MANAGEMENT ====================

/**
 * Request password reset link
 * @param {string} email - User email address
 * @returns {Promise<Object>} Response with success message
 */
export const forgotPassword = async (email) => {
  try {
    const response = await api.post('/auth/forgot-password', { email });
    return {
      success: true,
      message: response.data.message || 'If an account exists with this email, a password reset link has been sent.',
    };
  } catch (error) {
    // Return success message even on error (security best practice)
    return {
      success: true,
      message: 'If an account exists with this email, a password reset link has been sent.',
    };
  }
};

/**
 * Reset password with token
 * @param {string} token - Password reset token from email
 * @param {string} newPassword - New password
 * @returns {Promise<Object>} Response with success/error
 */
export const resetPassword = async (token, newPassword) => {
  try {
    const response = await api.post('/auth/reset-password', {
      token,
      new_password: newPassword,
    });
    return {
      success: true,
      message: response.data.message || 'Password has been reset successfully.',
    };
  } catch (error) {
    return handleAuthError(error);
  }
};

// ==================== TOKEN MANAGEMENT ====================

/**
 * Refresh access token using refresh token
 */
export const refreshAccessToken = async () => {
  try {
    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await api.post('/auth/refresh', {}, {
      headers: {
        'Authorization': `Bearer ${refreshToken}`,
      },
    });

    const { access_token, refresh_token } = response.data;

    // Update tokens
    sessionStorage.setItem('access_token', access_token);
    localStorage.setItem('refresh_token', refresh_token);

    console.log('✅ Token refreshed successfully');

    return {
      success: true,
      data: {
        access_token,
        refresh_token,
      },
    };
  } catch (error) {
    console.error('❌ Token refresh failed:', error);
    // Clear tokens on refresh failure
    sessionStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    return {
      success: false,
      error: 'Session expired. Please login again.',
    };
  }
};

// ==================== UTILITY METHODS ====================

/**
 * Get current user (deprecated)
 * @deprecated User data is now returned in login/register responses
 */
export const getCurrentUser = () => {
  console.warn('getCurrentUser is deprecated. User data is now returned in login/register responses.');
  return null;
};

/**
 * Get current user from /auth/me endpoint
 * @deprecated This endpoint has been removed. User data is now returned in login/register responses.
 */
export const getCurrentUserFromAPI = async () => {
  console.warn('getCurrentUserFromAPI is deprecated. User data is now returned in login/register responses.');
  return {
    success: false,
    error: '/auth/me endpoint has been removed. Use login/register response data.',
  };
};

/**
 * Check if user is authenticated (has valid tokens)
 */
export const isAuthenticated = () => {
  const accessToken = localStorage.getItem('access_token');
  const refreshToken = localStorage.getItem('refresh_token');
  return !!accessToken || !!refreshToken;
};

/**
 * Handle authentication errors
 * @param {Error} error - Axios error object
 * @returns {Object} Formatted error response
 */
const handleAuthError = (error) => {
  if (error.response) {
    // Server responded with error
    const { status, data } = error.response;
    
    let message = 'An error occurred. Please try again.';
    
    switch (status) {
      case 400:
        message = data.detail || 'Bad request. Please check your input.';
        break;
      case 401:
        message = data.detail || 'Invalid credentials.';
        break;
      case 422:
        // Validation errors
        if (Array.isArray(data.detail)) {
          message = data.detail.map(err => err.msg).join(', ');
        } else {
          message = data.detail || 'Validation error. Please check your input.';
        }
        break;
      case 500:
        message = 'Server error. Please try again later.';
        break;
      default:
        message = data.detail || message;
    }
    
    return {
      success: false,
      error: message,
      statusCode: status,
    };
  } else if (error.request) {
    // Request made but no response
    return {
      success: false,
      error: 'Cannot connect to server. Please check if the backend is running.',
    };
  } else {
    // Something else happened
    return {
      success: false,
      error: error.message || 'An unexpected error occurred.',
    };
  }
};

export default {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  deleteProfileImage,
  forgotPassword,
  resetPassword,
  getCurrentUser,
  getCurrentUserFromAPI,
  isAuthenticated,
  refreshAccessToken,
};
