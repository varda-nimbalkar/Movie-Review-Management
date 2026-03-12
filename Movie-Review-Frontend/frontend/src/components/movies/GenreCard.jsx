import { useNavigate } from 'react-router-dom';
import { Film, Zap, Drama, Laugh, Ghost, Heart, Sparkles, Swords, Rocket } from 'lucide-react';

const GenreCard = ({ genre }) => {
  const navigate = useNavigate();

  // Genre-specific gradient backgrounds (used when image fails or doesn't exist)
  const genreStyles = {
    'action': {
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      icon: Zap,
      color: '#f5576c'
    },
    'adventure': {
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      icon: Rocket,
      color: '#00f2fe'
    },
    'sci-fi': {
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      icon: Sparkles,
      color: '#764ba2'
    },
    'science fiction': {
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      icon: Sparkles,
      color: '#764ba2'
    },
    'drama': {
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      icon: Drama,
      color: '#fa709a'
    },
    'comedy': {
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      icon: Laugh,
      color: '#fed6e3'
    },
    'thriller': {
      gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      icon: Ghost,
      color: '#30cfd0'
    },
    'superhero': {
      gradient: 'linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)',
      icon: Swords,
      color: '#ff6b6b'
    },
    'romance': {
      gradient: 'linear-gradient(135deg, #ff6a88 0%, #ff99ac 100%)',
      icon: Heart,
      color: '#ff99ac'
    },
    'horror': {
      gradient: 'linear-gradient(135deg, #000000 0%, #434343 100%)',
      icon: Ghost,
      color: '#666'
    },
    'default': {
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      icon: Film,
      color: '#764ba2'
    }
  };

  // Get genre slug or name in lowercase
  const genreKey = (genre.slug || genre.name || '').toLowerCase().trim();
  const genreStyle = genreStyles[genreKey] || genreStyles['default'];
  const IconComponent = genreStyle.icon;

  // Check if genre.image exists and is valid
  const hasValidImage = genre.image && 
                        genre.image !== '' && 
                        !genre.image.includes('undefined') &&
                        !genre.image.includes('null');

  return (
    <div
      onClick={() => navigate(`/movies?genre=${genre.slug || genreKey}`)}
      className="relative h-32 md:h-40 rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 hover:shadow-2xl"
      style={{ background: hasValidImage ? 'transparent' : genreStyle.gradient }}
    >
      {/* Background Image (only if valid) */}
      {hasValidImage ? (
        <img
          src={genre.image}
          alt={genre.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            // If image fails to load, hide it and show gradient
            e.target.style.display = 'none';
            e.target.parentElement.style.background = genreStyle.gradient;
          }}
        />
      ) : (
        // Icon background for genres without images
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <IconComponent className="w-20 h-20 md:w-24 md:h-24 text-white" strokeWidth={1.5} />
        </div>
      )}
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-500/90 via-dark-500/50 to-transparent" />
      
      {/* Genre Name */}
      <div className="absolute inset-0 flex items-center justify-center">
        <h3 className="text-white font-bold text-lg md:text-xl text-center px-4 drop-shadow-2xl group-hover:scale-110 transition-transform duration-300">
          {genre.name}
        </h3>
      </div>

      {/* Hover Glow Effect */}
      <div 
        className="absolute inset-0 border-2 border-transparent group-hover:border-primary-500/70 rounded-2xl transition-all duration-300"
        style={{ boxShadow: `0 0 20px ${genreStyle.color}40` }}
      />

      {/* Subtle shine effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent transform -skew-x-12" />
      </div>
    </div>
  );
};

export default GenreCard;
