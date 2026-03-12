import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useMovies from "../../hooks/useMovies";
import useReviews from "../../hooks/useReviews";
import { useAuth } from "../../hooks/useAuth";
import ReviewList from "../../components/reviews/ReviewList";
import ReviewForm from "../../components/reviews/ReviewForm";
import Swal from "sweetalert2";
import "./MovieDetailPage.css";

/**
 * Movie Detail Page
 * Shows detailed movie info and its reviews
 */
const MovieDetailPage = () => {
  const { id: movieId } = useParams();
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [userReview, setUserReview] = useState(null);

  // Movie details
  const {
    movie,
    loading: movieLoading,
    error: movieError,
    fetchMovieById,
  } = useMovies();

  // Auth
  const { isAuthenticated, user } = useAuth();

  // Reviews
  const {
    reviews,
    loading: reviewsLoading,
    error: reviewsError,
    addReview,
    editReview,
    removeReview,
  } = useReviews(movieId);

  // Fetch movie on mount
  useEffect(() => {
    if (movieId) {
      fetchMovieById(movieId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [movieId]);

  // Check if current user has already reviewed this movie
  useEffect(() => {
    if (user && reviews && reviews.length > 0) {
      console.log('🔍 Checking for existing review...');
      console.log('Current user:', user);
      console.log('All reviews:', reviews);
      
      // Try multiple ID fields to match
      const userId = user.id || user._id || user.user_id;
      console.log('Looking for user ID:', userId);
      
      const existingReview = reviews.find(r => {
        const reviewUserId = r.user_id || r.userId || r.user?._id || r.user?.id;
        console.log('Comparing:', reviewUserId, '===', userId);
        return String(reviewUserId) === String(userId);
      });
      
      if (existingReview) {
        console.log('✅ Found existing review:', existingReview);
        setUserReview(existingReview);
      } else {
        console.log('❌ No existing review found');
        setUserReview(null);
      }
    } else {
      setUserReview(null);
    }
  }, [reviews, user]);

  // Handle submit review (create OR update)
  const handleSubmitReview = async (values) => {
    try {
      console.log('📝 Submitting review...', { userReview, values });
      
      if (userReview) {
        // UPDATE existing review
        console.log('🔄 UPDATING existing review:', userReview._id);
        await editReview(userReview._id, {
          rating: values.rating,
          comment: values.comment,
        });
        Swal.fire({
          title: 'Success!',
          text: 'Review updated successfully!',
          icon: 'success',
          confirmButtonColor: '#FF6B35'
        });
      } else {
        // CREATE new review
        console.log('➕ CREATING new review');
        await addReview({
          rating: values.rating,
          comment: values.comment,
        });
        Swal.fire({
          title: 'Success!',
          text: 'Review submitted successfully!',
          icon: 'success',
          confirmButtonColor: '#FF6B35'
        });
      }
      
      setShowReviewForm(false);
    } catch (error) {
      console.error('❌ Review submit error:', error);
      const errorMsg = error.response?.data?.detail || error.message || 'Failed to submit review';
      Swal.fire({
        title: 'Error!',
        text: `Error: ${errorMsg}`,
        icon: 'error',
        confirmButtonColor: '#FF6B35'
      });
    }
  };

  // Handle edit review from list (when user clicks edit on their review card)
  const handleEditReview = async (reviewId, values) => {
    try {
      await editReview(reviewId, values);
      Swal.fire({
        title: 'Success!',
        text: 'Review updated successfully!',
        icon: 'success',
        confirmButtonColor: '#FF6B35'
      });
    } catch (error) {
      console.error('Edit error:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to update review',
        icon: 'error',
        confirmButtonColor: '#FF6B35'
      });
    }
  };

  // Handle delete review
  const handleDeleteReview = async (reviewId) => {
    try {
      await removeReview(reviewId);
      Swal.fire({
        title: 'Deleted!',
        text: 'Review deleted successfully!',
        icon: 'success',
        confirmButtonColor: '#FF6B35'
      });
      setUserReview(null);
    } catch (error) {
      console.error('Delete error:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to delete review',
        icon: 'error',
        confirmButtonColor: '#FF6B35'
      });
    }
  };

  // Loading state
  if (movieLoading) {
    return (
      <div className="movie-detail-container">
        <div className="movie-detail-loading">
          <div className="movie-detail-loading-spinner"></div>
          <p className="movie-detail-loading-text">Loading movie...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (movieError) {
    return (
      <div className="movie-detail-container">
        <div className="movie-detail-error">
          {movieError}
        </div>
      </div>
    );
  }

  // Movie not found
  if (!movie) {
    return (
      <div className="movie-detail-container">
        <p className="movie-detail-not-found">Movie not found.</p>
      </div>
    );
  }

  return (
    <div className="movie-detail-container">
      {/* Movie Details Section */}
      <div className="movie-detail-card">
        <h1 className="movie-detail-title">{movie.title}</h1>
        <div className="movie-detail-info">
          <p className="movie-detail-director">
            <span className="movie-detail-label">Director:</span> {movie.director}
          </p>
          <p className="movie-detail-year">
            <span className="movie-detail-label">Year:</span> {movie.release_year}
          </p>
          <p className="movie-detail-genre">
            <span className="movie-detail-label">Genre:</span> {movie.genre?.join(', ')}
          </p>
          <p className="movie-detail-rating">
            <span className="movie-detail-label">Rating:</span> ⭐ {movie.average_rating?.toFixed(1) || 'No ratings'} ({movie.review_count || 0} reviews)
          </p>
        </div>
        <p className="movie-detail-description">{movie.description}</p>
      </div>

      {/* Reviews Section */}
      <div className="movie-detail-reviews-section">
        <div className="movie-detail-reviews-header">
          <h2 className="movie-detail-reviews-title">Reviews</h2>
          {/* Only show "Write a Review" button if user hasn't reviewed yet */}
          {isAuthenticated && !userReview && !showReviewForm && (
            <button
              onClick={() => {
                console.log('🖊️ Opening review form.');
                setShowReviewForm(true);
              }}
              className="movie-detail-write-review-btn"
            >
              ✍️ Write a Review
            </button>
          )}
        </div>

        {/* Review Form - Only for new reviews */}
        {showReviewForm && !userReview && (
          <div className="movie-detail-review-form">
            <div style={{
              backgroundColor: '#dbeafe',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              marginBottom: '1rem',
              fontWeight: 500,
              color: '#1f2937'
            }}>
              ✍️ Writing a new review
            </div>
            <ReviewForm
              movieId={movieId}
              review={null}
              onSubmit={handleSubmitReview}
              onCancel={() => setShowReviewForm(false)}
            />
          </div>
        )}

        {/* Reviews List */}
        <div className="movie-detail-reviews-list">
          <ReviewList
            reviews={reviews}
            loading={reviewsLoading}
            error={reviewsError}
            onEdit={handleEditReview}
            onDelete={handleDeleteReview}
          />
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;
