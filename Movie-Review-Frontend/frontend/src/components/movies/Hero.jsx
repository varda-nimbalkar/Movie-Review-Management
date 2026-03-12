import { useState } from 'react';
import { Play, Info, Star, Clock, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getImageUrl } from '../../utils/helpers';

const Hero = ({ movie }) => {
  const navigate = useNavigate();
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!movie) {
    return null;
  }

  // Map backend fields to component fields
  const featuredMovie = {
    title: movie.title || 'Untitled',
    description: movie.description || 'No description available',
    backdrop: getImageUrl(movie.poster_image),
    rating: movie.average_rating ? movie.average_rating.toFixed(1) : 'N/A',
    year: movie.release_year || 'N/A',
    runtime: movie.duration_minutes ? `${movie.duration_minutes} min` : 'N/A',
    genres: movie.genre || [],
  };

  return (
    <div className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0">
        <img
          src={featuredMovie.backdrop}
          alt={featuredMovie.title}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        {/* Gradient overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-500 via-dark-500/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-500 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl space-y-4 md:space-y-6 animate-fade-in">
          {/* Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight drop-shadow-2xl">
            {featuredMovie.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-gray-300">
            <div className="flex items-center space-x-1.5">
              <Star className="h-5 w-5 text-gold-500 fill-gold-500" />
              <span className="text-lg font-semibold text-gold-500">
                {featuredMovie.rating}
              </span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Calendar className="h-4 w-4" />
              <span className="text-sm">{featuredMovie.year}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Clock className="h-4 w-4" />
              <span className="text-sm">{featuredMovie.runtime}</span>
            </div>
          </div>

          {/* Genres */}
          {featuredMovie.genres && featuredMovie.genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {featuredMovie.genres.map((genre, index) => (
                <span
                  key={index}
                  className="glass px-4 py-1.5 rounded-full text-xs md:text-sm font-medium text-gray-200"
                >
                  {genre}
                </span>
              ))}
            </div>
          )}

          {/* Description */}
          <p className="text-sm md:text-base lg:text-lg text-gray-300 leading-relaxed max-w-xl line-clamp-3 md:line-clamp-none">
            {featuredMovie.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 md:gap-4 pt-2">
            <button className="btn-primary flex items-center space-x-2 px-6 md:px-8 py-3 md:py-3.5 text-sm md:text-base">
              <Play className="h-5 w-5 md:h-6 md:w-6 fill-white" />
              <span>Watch Trailer</span>
            </button>
            <button 
              onClick={() => navigate('/movies')}
              className="btn-secondary flex items-center space-x-2 px-6 md:px-8 py-3 md:py-3.5 text-sm md:text-base"
            >
              <Info className="h-5 w-5 md:h-6 md:w-6" />
              <span>More Info</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom fade effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-500 to-transparent" />
    </div>
  );
};

export default Hero;
