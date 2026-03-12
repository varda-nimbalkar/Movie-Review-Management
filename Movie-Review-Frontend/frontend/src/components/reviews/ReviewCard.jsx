import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import './ReviewCard.css';

/**
 * Review Card Component
 * Displays a single review with edit/delete options for owner
 */
const ReviewCard = ({ review, onEdit, onDelete }) => {
  const { user } = useAuth();
  const [showFullComment, setShowFullComment] = useState(false);

  // Check if current user owns this review
  const userId = user?.id || user?._id;
  const reviewUserId = review.user_id || review.userId;
  const isOwner = userId && String(userId) === String(reviewUserId);

  // Get username - prioritize review.username, then user.email, then "Anonymous"
  const displayName = review.username || (isOwner ? user?.email || user?.username : null) || 'Anonymous';

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown date';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (e) {
      return 'Invalid date';
    }
  };

  // Render stars
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{ color: i <= rating ? '#fbbf24' : '#d1d5db', fontSize: '1.25rem' }}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="review-card">
      <div className="review-card-header">
        <div className="review-card-user">
          <div className="review-card-avatar">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="review-card-username">{displayName}</p>
            <p className="review-card-date">{formatDate(review.created_at)}</p>
          </div>
        </div>
        
        {isOwner && (
          <div className="review-card-actions">
            <button
              onClick={() => onEdit(review)}
              className="review-card-edit-btn"
              title="Edit review"
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => onDelete(review._id)}
              className="review-card-delete-btn"
              title="Delete review"
            >
              🗑️ Delete
            </button>
          </div>
        )}
      </div>

      <div className="review-card-rating">
        {renderStars(review.rating)}
        <span className="review-card-rating-text">
          {review.rating}/5
        </span>
      </div>

      {review.comment && (
        <div className="review-card-comment">
          <p className={showFullComment ? '' : 'review-card-comment-truncated'}>
            {review.comment}
          </p>
          {review.comment.length > 200 && (
            <button
              onClick={() => setShowFullComment(!showFullComment)}
              className="review-card-read-more"
            >
              {showFullComment ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>
      )}

      {review.updated_at && review.updated_at !== review.created_at && (
        <p className="review-card-edited">Edited on {formatDate(review.updated_at)}</p>
      )}
    </div>
  );
};

export default ReviewCard;
