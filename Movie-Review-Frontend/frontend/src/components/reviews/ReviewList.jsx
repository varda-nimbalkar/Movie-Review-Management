import { useState } from 'react';
import ReviewCard from './ReviewCard';
import ReviewForm from './ReviewForm';
import Modal from '../common/Modal';
import Swal from 'sweetalert2';
import './ReviewList.css';

/**
 * Review List Component
 * Display list of reviews with edit/delete functionality
 * 
 * Props:
 * - reviews: Array of review objects
 * - onEdit: Callback when review is edited (reviewId, data) => Promise
 * - onDelete: Callback when review is deleted (reviewId) => Promise
 * - loading: Loading state
 * - error: Error message
 */
const ReviewList = ({ reviews = [], onEdit, onDelete, loading, error }) => {
  const [editingReview, setEditingReview] = useState(null);

  // Handle edit click
  const handleEditClick = (review) => {
    setEditingReview(review);
  };

  // Handle edit submit
  const handleEditSubmit = async (values) => {
    await onEdit(editingReview._id, values);
    setEditingReview(null);
  };

  // Handle delete click
  const handleDeleteClick = async (reviewId) => {
    const result = await Swal.fire({
      title: 'Delete Review?',
      text: 'This action cannot be undone',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#FF6B35',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      try {
        await onDelete(reviewId);
        Swal.fire({
          title: 'Deleted!',
          text: 'Review has been deleted',
          icon: 'success',
          confirmButtonColor: '#FF6B35'
        });
      } catch (err) {
        console.error('Delete failed:', err);
        Swal.fire({
          title: 'Error!',
          text: 'Failed to delete review. Please try again.',
          icon: 'error',
          confirmButtonColor: '#FF6B35'
        });
      }
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="review-list-loading">
        <div className="review-list-spinner"></div>
        <p className="review-list-loading-text">Loading reviews...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="review-list-error">
        <p className="review-list-error-title">Error loading reviews</p>
        <p className="review-list-error-message">{error}</p>
      </div>
    );
  }

  // Empty state
  if (!reviews || reviews.length === 0) {
    return (
      <div className="review-list-empty">
        <p className="review-list-empty-title">No reviews yet</p>
        <p className="review-list-empty-subtitle">Be the first to review this movie!</p>
      </div>
    );
  }

  return (
    <div className="review-list">
      {/* Reviews count */}
      <div className="review-list-header">
        <h3 className="review-list-count">
          {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
        </h3>
      </div>

      {/* Reviews list */}
      <div className="review-list-items">
        {reviews.map((review) => (
          <ReviewCard
            key={review._id || review.id}
            review={review}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        ))}
      </div>

      {/* Edit Modal */}
      {editingReview && (
        <Modal
          isOpen={!!editingReview}
          onClose={() => setEditingReview(null)}
          title="Edit Review"
        >
          <ReviewForm
            movieId={editingReview.movie_id}
            review={editingReview}
            onSubmit={handleEditSubmit}
            onCancel={() => setEditingReview(null)}
          />
        </Modal>
      )}
    </div>
  );
};

export default ReviewList;
