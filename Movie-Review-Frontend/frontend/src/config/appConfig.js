/**
 * App Configuration
 * General application settings and configuration
 */

export const APP_CONFIG = {
  // App Info
  APP_NAME: 'Movie Review',
  APP_VERSION: '1.0.1',
  APP_DESCRIPTION: 'Your favorite movie review platform',
  LAST_UPDATED: '2026-01-30',

  // Features
  FEATURES: {
    ENABLE_DARK_MODE: true,
    ENABLE_NOTIFICATIONS: true,
    ENABLE_SEARCH: true,
    ENABLE_FILTERS: true,
  },

  // Pagination
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 12,
    PAGE_SIZE_OPTIONS: [12, 24, 48],
    MAX_PAGE_SIZE: 100,
  },

  // Rating
  RATING: {
    MIN: 1,
    MAX: 5,
    STEP: 0.5,
    DEFAULT: 0,
  },

  // Upload
  UPLOAD: {
    MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'],
  },

  // Dates
  DATE_FORMAT: 'MMMM DD, YYYY',
  DATE_TIME_FORMAT: 'MMMM DD, YYYY HH:mm',

  // Validation
  VALIDATION: {
    MIN_PASSWORD_LENGTH: 8,
    MIN_USERNAME_LENGTH: 3,
    MAX_USERNAME_LENGTH: 20,
    MIN_REVIEW_LENGTH: 10,
    MAX_REVIEW_LENGTH: 1000,
  },

  // Local Storage Keys
  STORAGE_KEYS: {
    TOKEN: 'token',
    USER: 'user',
    THEME: 'theme',
  },
};

export default APP_CONFIG;
