/**
 * Route path constants
 * Centralized route definitions for the application
 */

export const ROUTE_PATHS = {
  // Public routes
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  
  // Movie routes
  MOVIES: '/movies',
  MOVIE_DETAIL: '/movies/:id',
  ADD_MOVIE: '/movies/add',
  
  // Profile routes
  PROFILE: '/profile',
  EDIT_PROFILE: '/profile/edit',
  
  // Review routes
  MY_REVIEWS: '/my-reviews',
  
  // Other routes
  GENRES: '/genres',
};

export default ROUTE_PATHS;
