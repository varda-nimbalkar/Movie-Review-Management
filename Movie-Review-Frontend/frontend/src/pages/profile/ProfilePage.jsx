import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import authService from '../../services/authService';
import reviewService from '../../services/reviewService';
import { Calendar, Star, Edit2, Trash2, Film, Award, Camera, X as XIcon } from 'lucide-react';
import './ProfilePage.css';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const hasFetchedData = useRef(false); // Track if data has been fetched
  
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [stats, setStats] = useState({
    totalReviews: 0,
    averageRating: 0,
  });

  const [profileImage, setProfileImage] = useState(user?.profile_image || null);
  
  // Fetch user profile
  const fetchUserProfile = async () => {
    try {
      const response = await authService.getProfile();
      console.log('🔍 Profile response:', response);
      if (response.success) {
        // Handle both possible response structures
        const userData = response.data.data || response.data;
        const userProfileImage = userData.profile_image;
        
        console.log('✅ Setting profile image:', userProfileImage); 
        
        setProfileImage(userProfileImage);
        
        if (updateUser) {
          updateUser(userData);
        }
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    }
  };

  // Fetch user reviews
  const fetchUserReviews = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await reviewService.getUserReviews();
      
      if (response.success) {
        const userReviews = response.data || [];
        setReviews(userReviews);
        
        const total = userReviews.length;
        const avgRating = total > 0
          ? (userReviews.reduce((sum, review) => sum + review.rating, 0) / total).toFixed(1)
          : 0;
        
        setStats({
          totalReviews: total,
          averageRating: avgRating,
        });
      } else {
        setError('Failed to load reviews');
      }
    } catch (err) {
      console.error('Error fetching reviews:', err);
      setError('Failed to load reviews. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Load data on mount
  useEffect(() => {
    // Prevent duplicate calls in React Strict Mode
    if (hasFetchedData.current) return;
    hasFetchedData.current = true;
    
    fetchUserProfile();
    fetchUserReviews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;


    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB');
      return;
    }


    // Validate file type
    if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
      alert('Only JPEG, PNG, and WebP images are allowed');
      return;
    }

    try {
      setUploading(true);
      
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result; 
        
        try {
          const response = await authService.updateProfile({
            profile_image: base64String
          });
          
          if (response.success) {
            // Handle both possible response structures
            const userData = response.data.data || response.data;
            
            console.log('✅ Upload response userData:', userData); 
            
            // Update local state immediately
            setProfileImage(userData.profile_image);
            
            // Update AuthContext if available
            if (updateUser) {
              updateUser({ ...user, profile_image: userData.profile_image });
            }
            
            // Refresh profile data from backend
            await fetchUserProfile();
            
            alert('Profile image updated successfully!');
          } else {
            alert('Failed to upload image. Please try again.');
          }
        } catch (error) {
          console.error('Upload error:', error);
          alert('Failed to upload image. Please try again.');
        } finally {
          setUploading(false);
        }
      };
      
      reader.onerror = () => {
        alert('Failed to read image file');
        setUploading(false);
      };
      
      // Read file as Base64
      reader.readAsDataURL(file);
      
    } catch (err) {
      console.error('Error uploading image:', err);
      alert('Failed to upload image. Please try again.');
      setUploading(false);
    }
  };

  const handleDeleteImage = async () => {
    if (!window.confirm('Are you sure you want to delete your profile image?')) {
      return;
    }

    try {
      await authService.deleteProfileImage();
      setProfileImage(null);
      if (updateUser) {
        updateUser({ ...user, profile_image: null });
      }
      alert('Profile image deleted successfully!');
    } catch (err) {
      console.error('Error deleting image:', err);
      alert('Failed to delete image. Please try again.');
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      await reviewService.deleteReview(reviewId);
      fetchUserReviews();
    } catch (err) {
      console.error('Error deleting review:', err);
      alert('Failed to delete review');
    }
  };

  const handleEditReview = (movieId) => {
    navigate(`/movies/${movieId}`);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`star ${index < rating ? 'filled' : ''}`}
        fill={index < rating ? '#FFD700' : 'none'}
        stroke={index < rating ? '#FFD700' : '#666'}
      />
    ));
  };

  const getUserInitials = (name) => {
    if (!name) return 'U';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };


  if (loading) {
    return (
      <div className="profile-loading">
        <div className="spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar-container">
          {profileImage ? (
            <img
              src={profileImage}
              alt={user?.username}
              className="profile-avatar-image"
            />
          ) : (
            <div className="profile-avatar-placeholder">
              <span className="avatar-text">{getUserInitials(user?.username)}</span>
            </div>
          )}
          
          {/* Upload/Delete Buttons */}
          <div className="avatar-actions">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="avatar-btn upload-btn"
              disabled={uploading}
              title="Upload profile image"
            >
              <Camera className="btn-icon" />
              {uploading ? 'Uploading...' : 'Upload'}
            </button>
            
            {profileImage && (
              <button
                onClick={handleDeleteImage}
                className="avatar-btn delete-btn"
                title="Delete profile image"
              >
                <XIcon className="btn-icon" />
                Delete
              </button>
            )}
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />
        </div>

        <div className="profile-info">
          <h1 className="profile-name">{user?.username}</h1>
          <p className="profile-email">{user?.email}</p>
          <div className="profile-meta">
            <span className="meta-item">
              <Calendar className="meta-icon" />
              Joined {user?.created_at ? formatDate(user.created_at) : 'Recently'}
            </span>
            <span className={`meta-item role-badge ${user?.is_admin ? 'admin' : 'user'}`}>
              {user?.is_admin ? '👑 Admin' : '🎬 Movie Lover'}
            </span>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Film />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{stats.totalReviews}</h3>
            <p className="stat-label">Total Reviews</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Award />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{stats.averageRating}</h3>
            <p className="stat-label">Average Rating</p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <h2 className="section-title">
          <Star className="title-icon" />
          My Reviews ({stats.totalReviews})
        </h2>

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchUserReviews} className="retry-btn">
              Retry
            </button>
          </div>
        )}

        {!error && reviews.length === 0 ? (
          <div className="no-reviews">
            <Film className="no-reviews-icon" />
            <h3>No reviews yet</h3>
            <p>Start reviewing movies to see them here!</p>
            <button onClick={() => navigate('/movies')} className="browse-btn">
              Browse Movies
            </button>
          </div>
        ) : (
          <div className="reviews-list">
            {reviews.map((review) => (
              <div key={review._id || review.id} className="review-card">
                <div className="review-header">
                  <div className="review-movie">
                    <h3 className="movie-title">
                      {review.movie?.title || 'Unknown Movie'}
                    </h3>
                    <div className="review-rating">
                      {renderStars(review.rating)}
                      <span className="rating-text">{review.rating}/5</span>
                    </div>
                  </div>
                  <div className="review-actions">
                    <button
                      onClick={() => handleEditReview(review.movie?._id || review.movie_id)}
                      className="action-btn edit-btn"
                      title="Edit review"
                    >
                      <Edit2 className="action-icon" />
                    </button>
                    <button
                      onClick={() => handleDeleteReview(review._id || review.id)}
                      className="action-btn delete-btn"
                      title="Delete review"
                    >
                      <Trash2 className="action-icon" />
                    </button>
                  </div>
                </div>

                <p className="review-text">{review.review_text || review.comment}</p>

                <div className="review-footer">
                  <span className="review-date">
                    <Calendar className="date-icon" />
                    {formatDate(review.created_at)}
                  </span>
                  {review.updated_at && review.updated_at !== review.created_at && (
                    <span className="review-edited">(Edited)</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
