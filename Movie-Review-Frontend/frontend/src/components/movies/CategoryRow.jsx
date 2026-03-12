import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

const CategoryRow = ({ title, movies, size = 'medium' }) => {
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = container.offsetWidth * 0.8;
    const newScrollLeft = direction === 'left' 
      ? container.scrollLeft - scrollAmount 
      : container.scrollLeft + scrollAmount;

    container.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    setShowLeftArrow(container.scrollLeft > 0);
    setShowRightArrow(
      container.scrollLeft < container.scrollWidth - container.offsetWidth - 10
    );
  };

  return (
    <div className="mb-8 md:mb-12 group-row">
      {/* Section Title */}
      <div className="flex items-center justify-between mb-4 px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl md:text-2xl font-bold text-white">{title}</h2>
        <button className="text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors hidden md:block">
          See All
        </button>
      </div>

      {/* Scrollable Container */}
      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-20 w-12 md:w-16 bg-gradient-to-r from-dark-500/90 to-transparent flex items-center justify-start pl-2 opacity-0 group-row-hover:opacity-100 transition-opacity duration-300 hover:opacity-100"
          >
            <div className="bg-dark-400/80 backdrop-blur-sm rounded-full p-2 hover:bg-dark-300/80 transition-colors">
              <ChevronLeft className="h-6 w-6 text-white" />
            </div>
          </button>
        )}

        {/* Right Arrow */}
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-20 w-12 md:w-16 bg-gradient-to-l from-dark-500/90 to-transparent flex items-center justify-end pr-2 opacity-0 group-row-hover:opacity-100 transition-opacity duration-300 hover:opacity-100"
          >
            <div className="bg-dark-400/80 backdrop-blur-sm rounded-full p-2 hover:bg-dark-300/80 transition-colors">
              <ChevronRight className="h-6 w-6 text-white" />
            </div>
          </button>
        )}

        {/* Movies Scroll Container - used flex-nowrap and proper sizing */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex flex-nowrap gap-3 md:gap-4 overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-8 pb-2 scroll-smooth"
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none',
          }}
        >
          {movies.map((movie) => (
            <MovieCard 
              key={movie._id || movie.id} 
              movie={movie} 
              size={size} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryRow;
