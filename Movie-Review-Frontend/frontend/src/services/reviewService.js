import api from './api';
/**
 * Review Service
 * Handles all review-related API calls
 * Returns format: { success: boolean, data: any }
 */

/**
 * Create a new review for a movie
 * @param {Object} reviewData - Review data
 * @param {string} reviewData.movieId - Movie ID
 * @param {number} reviewData.rating - Rating (1-5)
 * @param {string} reviewData.comment - Review comment
 * @returns {Promise<Object>} Created review
 */
export const createReview = async ({ movieId, rating, comment }) => {
  try {
    const response = await api.post('/reviews', {
      movie_id: movieId,
      rating: rating,
      comment: comment,
    });
    
    console.log('✅ Create review response:', response.data);
    
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Create review error:', error.response?.data);
    throw error;
  }
};

/**
 * Get all reviews for a specific movie
 * @param {string} movieId - Movie ID
 * @returns {Promise<Object>} Array of reviews for the movie
 */
export const getMovieReviews = async (movieId) => {
  try {
    const response = await api.get(`/reviews/movie/${movieId}`);
    
    console.log('✅ Raw backend response:', response.data);
    console.log('✅ Response type:', Array.isArray(response.data) ? 'ARRAY' : 'OBJECT');
    
    let reviewsData = [];
    
    if (Array.isArray(response.data)) {
      // Direct array
      reviewsData = response.data;
      console.log('✅ Using direct array, count:', reviewsData.length);
    } else if (response.data.reviews && Array.isArray(response.data.reviews)) {
      // Object with reviews field
      reviewsData = response.data.reviews;
      console.log('✅ Extracted from .reviews field, count:', reviewsData.length);
    } else if (response.data.data && Array.isArray(response.data.data)) {
      // Object with data field
      reviewsData = response.data.data;
      console.log('✅ Extracted from .data field, count:', reviewsData.length);
    } else {
      console.warn('⚠️ Unknown response format, returning empty array');
      reviewsData = [];
    }
    
    console.log('✅ Final reviews array:', reviewsData);
    
    return {
      success: true,
      data: reviewsData,
    };
  } catch (error) {
    console.error('❌ Get movie reviews error:', error.response?.data);
    return {
      success: true,
      data: [], // Return empty array on error
    };
  }
};

/**
 * Get current user's reviews (for profile page)
 * @returns {Promise<Object>} Array of user's reviews with movie details
 */
export const getUserReviews = async () => {
  try {
    // Use the correct backend endpoint
    const response = await api.get('/auth/profile/reviews');
    
    console.log('✅ Get user reviews response:', response.data);
    
    // Handle different response formats
    let reviewsData = [];
    if (Array.isArray(response.data)) {
      reviewsData = response.data;
    } else if (response.data.reviews && Array.isArray(response.data.reviews)) {
      reviewsData = response.data.reviews;
    } else if (response.data.data && Array.isArray(response.data.data)) {
      reviewsData = response.data.data;
    }
    
    console.log('✅ User reviews count:', reviewsData.length);
    
    return {
      success: true,
      data: reviewsData,
    };
  } catch (error) {
    console.error('❌ Get user reviews error:', error.response?.data);
    return {
      success: false,
      data: [],
      error: error.response?.data?.detail || 'Failed to fetch user reviews',
    };
  }
};

/**
 * Update a review
 * @param {string} reviewId - Review ID
 * @param {Object} reviewData - Updated review data
 * @param {number} reviewData.rating - New rating (1-5)
 * @param {string} reviewData.comment - New comment
 * @returns {Promise<Object>} Updated review
 */
export const updateReview = async (reviewId, { rating, comment }) => {
  try {
    const response = await api.put(`/reviews/${reviewId}`, {
      rating: rating,
      comment: comment,
    });
    
    console.log('✅ Update review response:', response.data);
    
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Update review error:', error.response?.data);
    throw error;
  }
};

/**
 * Delete a review
 * @param {string} reviewId - Review ID
 * @returns {Promise<Object>} Success message
 */
export const deleteReview = async (reviewId) => {
  try {
    const response = await api.delete(`/reviews/${reviewId}`);
    
    console.log('✅ Delete review response:', response.data);
    
    return {
      success: true,
      message: response.data.message || 'Review deleted successfully',
    };
  } catch (error) {
    console.error('❌ Delete review error:', error.response?.data);
    throw error;
  }
};

/**
 * Get review by ID
 * @param {string} reviewId - Review ID
 * @returns {Promise<Object>} Review details
 */
export const getReviewById = async (reviewId) => {
  try {
    const response = await api.get(`/reviews/${reviewId}`);
    
    console.log('✅ Get review response:', response.data);
    
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('❌ Get review error:', error.response?.data);
    return {
      success: false,
      error: error.response?.data?.detail || 'Failed to fetch review',
    };
  }
};

export default {
  createReview,
  getMovieReviews,
  getUserReviews,
  updateReview,
  deleteReview,
  getReviewById,
};
