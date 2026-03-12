import { useNavigate } from 'react-router-dom';
import { Film } from 'lucide-react';
import './MovieCard.css';
import { getImageUrl } from '../../utils/helpers';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const {
    _id,
    id,
    title,
    description,
    genre = [],
    director,
    release_year,
    average_rating,
    total_reviews,
    poster_image,
  } = movie;

  const movieId = _id || id;
  const imageUrl = getImageUrl(poster_image);
  
  // Navigate to movie detail page
  const handleClick = () => {
    navigate(`/movies/${movieId}`);
  };

  // Handle image error - show gradient placeholder
  const handleImageError = (e) => {
    e.target.style.display = 'none';
    const placeholder = e.target.nextElementSibling;
    if (placeholder) placeholder.style.display = 'flex';
  };

  return (
    <div className="movie-card" onClick={handleClick}>
      {/* Movie Poster */}
      <div className="movie-poster">
        {imageUrl ? (
          <>
            <img
              src={imageUrl}
              alt={title}
              onError={handleImageError}
            />
            {/* Gradient placeholder (hidden by default) */}
            <div className="movie-placeholder" style={{ display: 'none' }}>
              <Film className="movie-icon" size={64} />
            </div>
          </>
        ) : (
          <div className="movie-placeholder">
            <Film className="movie-icon" size={64} />
          </div>
        )}

        {/* Hover Overlay */}
        <div className="movie-overlay">
          <h3 className="movie-title">{title}</h3>
          <div className="movie-meta">
            {release_year && <span className="year">{release_year}</span>}
            {director && <span className="director">Dir: {director}</span>}
          </div>
          {description && (
            <p className="movie-description">
              {description.substring(0, 120)}...
            </p>
          )}
        </div>
      </div>

      {/* Card Content (below poster) */}
      <div className="movie-card-content">
        <h3 className="movie-card-title">{title}</h3>
        
        <div className="movie-card-meta">
          {release_year && <span className="year">{release_year}</span>}
          {director && <span className="director">Dir: {director}</span>}
        </div>

        {description && (
          <p className="movie-card-description">
            {description.substring(0, 80)}...
          </p>
        )}

        {/* Genres */}
        {genre && genre.length > 0 && (
          <div className="movie-card-genres">
            {genre.slice(0, 3).map((g, idx) => (
              <span key={idx} className="genre-tag">{g}</span>
            ))}
          </div>
        )}

        {/* Rating */}
        <div className="movie-card-rating">
          {average_rating ? (
            <>
              <span className="rating-value">★ {average_rating.toFixed(1)}</span>
              <span className="review-count">
                ({total_reviews || 0} {total_reviews === 1 ? 'review' : 'reviews'})
              </span>
            </>
          ) : (
            <span className="no-rating">No ratings yet</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
