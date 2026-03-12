/**
 * API Configuration
 * API endpoints and configuration
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

// API Endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    REFRESH: `${API_BASE_URL}/auth/refresh`,
    FORGOT_PASSWORD: `${API_BASE_URL}/auth/forgot-password`,
    RESET_PASSWORD: `${API_BASE_URL}/auth/reset-password`,
  },

  // User endpoints
  USERS: {
    PROFILE: `${API_BASE_URL}/users/profile`,
    UPDATE_PROFILE: `${API_BASE_URL}/users/profile`,
    CHANGE_PASSWORD: `${API_BASE_URL}/users/change-password`,
    DELETE_ACCOUNT: `${API_BASE_URL}/users/account`,
  },

  // Movie endpoints
  MOVIES: {
    LIST: `${API_BASE_URL}/movies`,
    DETAIL: (id) => `${API_BASE_URL}/movies/${id}`,
    CREATE: `${API_BASE_URL}/movies`,
    UPDATE: (id) => `${API_BASE_URL}/movies/${id}`,
    DELETE: (id) => `${API_BASE_URL}/movies/${id}`,
    BY_GENRE: (genre) => `${API_BASE_URL}/movies/genre/${genre}`,
    SEARCH: `${API_BASE_URL}/movies/search`,
  },

  // Review endpoints
  REVIEWS: {
    LIST: `${API_BASE_URL}/reviews`,
    DETAIL: (id) => `${API_BASE_URL}/reviews/${id}`,
    CREATE: `${API_BASE_URL}/reviews`,
    UPDATE: (id) => `${API_BASE_URL}/reviews/${id}`,
    DELETE: (id) => `${API_BASE_URL}/reviews/${id}`,
    BY_MOVIE: (movieId) => `${API_BASE_URL}/reviews/movie/${movieId}`,
    MY_REVIEWS: `${API_BASE_URL}/auth/profile/reviews`,
  },
};

// API Configuration
export const API_CONFIG = {
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
};

export default {
  API_BASE_URL,
  API_ENDPOINTS,
  API_CONFIG,
};
