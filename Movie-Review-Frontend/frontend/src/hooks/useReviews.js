import { useState, useEffect, useRef } from "react";
import {
  getMovieReviews,
  createReview as createReviewApi,
  updateReview as updateReviewApi,
  deleteReview as deleteReviewApi,
} from "../services/reviewService";

/**
 * Custom hook for managing movie reviews
 * Handles fetching, creating, updating, and deleting reviews
 */
const useReviews = (movieId) => {
  // State for reviews data
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Track ongoing requests to prevent duplicates
  const activeRequests = useRef(new Set());

  // Fetch all reviews for a movie
  const fetchReviews = async () => {
    if (!movieId) return;

    const requestId = `reviews-${movieId}`;

    // Skip if already fetching this movie's reviews
    if (activeRequests.current.has(requestId)) {
      return;
    }

    activeRequests.current.add(requestId);
    setLoading(true);
    setError(null);

    try {
      const response = await getMovieReviews(movieId);
      
      if (response.success) {
        setReviews(response.data);
      } else {
        setError("Could not load reviews");
      }
    } catch (err) {
      const errorMessage = err?.response?.data?.detail || "Failed to load reviews";
      setError(errorMessage);
    } finally {
      setLoading(false);
      activeRequests.current.delete(requestId);
    }
  };

  // Add a new review
  const addReview = async ({ rating, comment }) => {
    if (!movieId) return;

    setError(null);

    try {
      const response = await createReviewApi({
        movieId,
        rating,
        comment,
      });

      if (response.success) {
        // Refresh the reviews list to show the new review
        await fetchReviews();
        return response.data;
      } else {
        throw new Error("Failed to create review");
      }
    } catch (err) {
      const errorMessage = err?.response?.data?.detail || "Could not submit review";
      setError(errorMessage);
      throw err;
    }
  };

  // Update an existing review
  const editReview = async (reviewId, { rating, comment }) => {
    setError(null);

    try {
      const response = await updateReviewApi(reviewId, {
        rating,
        comment,
      });

      if (response.success) {
        // Refresh to show updated review
        await fetchReviews();
        return response.data;
      } else {
        throw new Error("Failed to update review");
      }
    } catch (err) {
      const errorMessage = err?.response?.data?.detail || "Could not update review";
      setError(errorMessage);
      throw err;
    }
  };

  // Delete a review
  const removeReview = async (reviewId) => {
    setError(null);

    try {
      const response = await deleteReviewApi(reviewId);

      if (response.success) {
        // Refresh to remove deleted review from list
        await fetchReviews();
        return true;
      } else {
        throw new Error("Failed to delete review");
      }
    } catch (err) {
      const errorMessage = err?.response?.data?.detail || "Could not delete review";
      setError(errorMessage);
      throw err;
    }
  };

  // Load reviews when component mounts or movieId changes
  useEffect(() => {
    fetchReviews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [movieId]);

  return {
    reviews,
    loading,
    error,
    fetchReviews,
    addReview,
    editReview,
    removeReview,
  };
};

export default useReviews;
