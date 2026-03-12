import React from 'react';
import './RatingStars.css';

/**
 * Rating Stars Component
 * Display and interact with star ratings
 * 
 * Props:
 * - rating: Current rating (0-5)
 * - maxRating: Maximum rating (default: 5)
 * - interactive: Whether stars are clickable (default: false)
 * - onChange: Callback when rating changes (rating) => void
 * - size: Star size - 'sm', 'md', 'lg' (default: 'md')
 */
const RatingStars = ({ 
  rating = 0, 
  maxRating = 5, 
  interactive = false, 
  onChange,
  size = 'md' 
}) => {
  const [hoverRating, setHoverRating] = React.useState(0);

  const handleClick = (value) => {
    if (interactive && onChange) {
      onChange(value);
    }
  };

  const handleMouseEnter = (value) => {
    if (interactive) {
      setHoverRating(value);
    }
  };

  const handleMouseLeave = () => {
    if (interactive) {
      setHoverRating(0);
    }
  };

  const displayRating = hoverRating || rating;

  return (
    <div 
      className={`rating-stars rating-stars-${size}`}
      onMouseLeave={handleMouseLeave}
    >
      {[...Array(maxRating)].map((_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= displayRating;

        return (
          <span
            key={starValue}
            onClick={() => handleClick(starValue)}
            onMouseEnter={() => handleMouseEnter(starValue)}
            className={`
              rating-star
              ${interactive ? 'rating-star-interactive' : ''}
              ${isFilled ? 'rating-star-filled' : 'rating-star-empty'}
            `}
            title={`${starValue} star${starValue > 1 ? 's' : ''}`}
          >
            {isFilled ? '★' : '☆'}
          </span>
        );
      })}
      {interactive && (
        <span className="rating-stars-label">
          {displayRating > 0 ? `${displayRating}/5` : 'Select rating'}
        </span>
      )}
    </div>
  );
};

export default RatingStars;
