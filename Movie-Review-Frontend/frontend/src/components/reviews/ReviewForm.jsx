import { useState, useEffect } from 'react';
import RatingStars from './RatingStars';
import './ReviewForm.css';  // Import our CSS file

const ReviewForm = ({ review = null, onSubmit, onCancel }) => {
  const [rating, setRating] = useState(review?.rating || 0);
  const [comment, setComment] = useState(review?.comment || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (review) {
      setRating(review.rating);
      setComment(review.comment || '');
    }
  }, [review]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (rating === 0) {
      setError('Please select a rating');
      return;
    }

    if (!comment.trim()) {
      setError('Please write a comment');
      return;
    }

    if (comment.length < 10) {
      setError('Comment must be at least 10 characters');
      return;
    }

    if (comment.length > 2000) {
      setError('Comment must be less than 2000 characters');
      return;
    }

    setLoading(true);
    try {
      await onSubmit({ rating, comment });
      
      // Reset form if creating new review
      if (!review) {
        setRating(0);
        setComment('');
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="review-form-container">
      <h3 className="review-form-title">
        <span>✍️</span>
        {review ? 'Edit Your Review' : 'Write a Review'}
      </h3>

      <form onSubmit={handleSubmit}>
        {/* Rating Selection */}
        <div className="review-form-field">
          <label className="review-form-label">
            Your Rating <span className="review-form-required">*</span>
          </label>
          <div className="review-form-rating-box">
            <RatingStars
              rating={rating}
              interactive
              onChange={setRating}
              size="lg"
            />
          </div>
        </div>

        {/* Comment Input */}
        <div className="review-form-field">
          <label htmlFor="comment" className="review-form-label">
            Your Review <span className="review-form-required">*</span>
            <span className="review-form-char-count">
              ({comment.length}/2000 characters)
            </span>
          </label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts about this movie... What did you like? What could be better?"
            className="review-form-textarea"
            maxLength="2000"
          />
          <p className="review-form-tip">
            💡 Tip: Write at least 10 characters for a meaningful review
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="review-form-error">
            <span>⚠️</span>
            {error}
          </div>
        )}

        {/* Buttons */}
        <div className="review-form-buttons">
          <button
            type="submit"
            disabled={loading}
            className="review-form-submit"
          >
            {loading ? (
              <span className="review-form-loading">
                <span className="review-form-spinner">⏳</span>
                Submitting...
              </span>
            ) : (
              <>✓ {review ? 'Update Review' : 'Submit Review'}</>
            )}
          </button>

          {(review || onCancel) && (
            <button
              type="button"
              onClick={onCancel}
              className="review-form-cancel"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ReviewForm;
