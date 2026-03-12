import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import movieService from '../../services/movieService';
import MovieCard from '../../components/movies/MovieCard';
import { ChevronLeft, ChevronRight, Search, Filter, X } from 'lucide-react';
import './MovieListPage.css';

const MovieListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [allMoviesForGenres, setAllMoviesForGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState(null);
  
  // Search and filter states
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedGenre, setSelectedGenre] = useState('');
  
  // Pagination state - ONLY for "All Movies" section
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);

  // Prevent duplicate API calls
  const fetchingRef = useRef(false);
  const lastFetchParams = useRef('');

  const genres = ['Action', 'Adventure', 'Sci-Fi', 'Drama', 'Comedy', 'Thriller', 'Superhero'];

  // Fetch movies with search/filter - OPTIMIZED (for top grid only)
  const fetchMovies = useCallback(async () => {
    const searchTerm = searchParams.get('search') || '';
    
    // Create unique key for this request
    const requestKey = `${currentPage}-${itemsPerPage}-${searchTerm}-${selectedGenre}`;
    
    // Prevent duplicate calls
    if (fetchingRef.current || lastFetchParams.current === requestKey) {
      return;
    }

    try {
      fetchingRef.current = true;
      lastFetchParams.current = requestKey;
      
      setLoading(true);
      setError(null);
      
      const response = await movieService.getMovies({ 
        page: currentPage,
        limit: itemsPerPage,
        search: searchTerm,
        genre: selectedGenre
      });
      
      if (response.success) {
        setMovies(response.data.movies || []);
        setPagination(response.data.pagination || response.pagination);
      } else {
        setError('Failed to load movies. Please try again.');
      }
    } catch (err) {
      setError('Failed to load movies. Please try again.');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
      fetchingRef.current = false;
    }
  }, [currentPage, itemsPerPage, searchParams, selectedGenre]);

  // Fetch ALL movies for genre sections (no pagination)
  const fetchAllMoviesForGenreSections = useCallback(async () => {
    try {
      const response = await movieService.getMovies({ 
        page: 1,
        limit: 100 // Get all movies for genre sections
      });
      
      if (response.success) {
        setAllMoviesForGenres(response.data.movies || []);
      }
    } catch (err) {
      console.error('Error fetching genre movies:', err);
    }
  }, []);

  // Load both on mount
  useEffect(() => {
    fetchMovies();
    fetchAllMoviesForGenreSections();
  }, [fetchMovies, fetchAllMoviesForGenreSections]);

  // Handle search submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchParams({ search: searchQuery.trim() });
      setCurrentPage(1);
    } else {
      setSearchParams({});
    }
  };

  // Clear search and filters
  const clearFilters = () => {
    setSearchQuery('');
    setSearchParams({});
    setSelectedGenre('');
    setCurrentPage(1);
  };

  // Filter movies by genre (client-side for current page)
  const displayMovies = selectedGenre
    ? movies.filter((movie) => movie.genre?.includes(selectedGenre))
    : movies;

  // Pagination handlers - ONLY for "All Movies" section
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextPage = () => {
    if (pagination && currentPage < pagination.total_pages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Generate page numbers
  const getPageNumbers = () => {
    if (!pagination) return [];
    
    const totalPages = pagination.total_pages;
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  // Group ALL movies by genre for horizontal scroll sections
  const groupByGenre = () => {
    const genreMap = {};
    
    allMoviesForGenres.forEach(movie => {
      if (movie.genre && Array.isArray(movie.genre)) {
        movie.genre.forEach(g => {
          if (!genreMap[g]) {
            genreMap[g] = [];
          }
          genreMap[g].push(movie);
        });
      }
    });
    
    return genreMap;
  };

  const genreGroups = groupByGenre();

  if (loading && movies.length === 0) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading movies...</p>
      </div>
    );
  }

  if (error && movies.length === 0) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={fetchMovies} className="retry-button">Retry</button>
      </div>
    );
  }

  return (
    <div className="movie-list-page">
      <div className="page-header">
        <h1>Our Movies</h1>
        <p>Discover amazing movies across all genres</p>
      </div>

      {/* Search and Filter Bar */}
      <div className="search-filter-section">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrapper">
            <Search className="search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search movies by title, genre, or description..."
              className="search-input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="clear-search-btn"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>

        {/* Genre Filter */}
        <div className="genre-filter">
          <Filter className="filter-icon" />
          <div className="genre-buttons">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => {
                  setSelectedGenre(selectedGenre === genre ? '' : genre);
                  setCurrentPage(1);
                }}
                className={`genre-btn ${selectedGenre === genre ? 'active' : ''}`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Active Filters Display */}
        {(searchParams.get('search') || selectedGenre) && (
          <div className="active-filters">
            <span className="filter-label">Active filters:</span>
            {searchParams.get('search') && (
              <span className="filter-tag">
                Search: &quot;{searchParams.get('search')}&quot;
              </span>
            )}
            {selectedGenre && (
              <span className="filter-tag">
                Genre: {selectedGenre}
              </span>
            )}
            <button onClick={clearFilters} className="clear-filters-btn">
              <X className="w-4 h-4" />
              Clear all
            </button>
          </div>
        )}

        {/* Search Results Info */}
        {searchParams.get('search') && (
          <div className="search-results-info">
            Found {displayMovies.length} result{displayMovies.length !== 1 ? 's' : ''} for 
            <strong> &quot;{searchParams.get('search')}&quot;</strong>
          </div>
        )}
      </div>

      {/* All Movies Section with Pagination */}
      <section className="movie-section">
        <h2 className="section-title">
          {searchParams.get('search') ? 'Search Results' : selectedGenre ? `${selectedGenre} Movies` : 'All Movies'}
        </h2>
        {displayMovies.length === 0 ? (
          <div className="no-movies">
            <p>No movies found.</p>
            {(searchParams.get('search') || selectedGenre) && (
              <button onClick={clearFilters} className="clear-filters-btn">
                Clear filters and show all movies
              </button>
            )}
          </div>
        ) : (
          <div className="movie-grid">
            {displayMovies.map(movie => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        )}
      </section>

      {/* Pagination Controls - ONLY for All Movies section */}
      {pagination && pagination.total_pages > 1 && !selectedGenre && !searchParams.get('search') && (
        <div className="pagination-container">
          <div className="pagination-info">
            <p>
              Showing {((currentPage - 1) * itemsPerPage) + 1} - {Math.min(currentPage * itemsPerPage, pagination.total_movies)} of {pagination.total_movies} movies
            </p>
          </div>

          <div className="pagination-controls">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className="pagination-btn pagination-prev"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Previous</span>
            </button>

            <div className="pagination-numbers">
              {getPageNumbers().map((page, index) => (
                page === '...' ? (
                  <span key={`ellipsis-${index}`} className="pagination-ellipsis">
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    onClick={() => handlePageClick(page)}
                    className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                    aria-label={`Go to page ${page}`}
                    aria-current={currentPage === page ? 'page' : undefined}
                  >
                    {page}
                  </button>
                )
              ))}
            </div>

            <button
              onClick={handleNextPage}
              disabled={currentPage === pagination.total_pages}
              className="pagination-btn pagination-next"
              aria-label="Next page"
            >
              <span>Next</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Genre Sections with Horizontal Scroll */}
      {!searchParams.get('search') && !selectedGenre && Object.entries(genreGroups).length > 0 && (
        <div className="genre-sections">
          {Object.entries(genreGroups).map(([genre, genreMovies]) => (
            <section key={genre} className="movie-section genre-section">
              <div className="section-header-with-arrows">
                <h2 className="section-title">{genre}</h2>
                <div className="scroll-arrows">
                  <button
                    onClick={() => {
                      const row = document.getElementById(`row-${genre}`);
                      row?.scrollBy({ left: -300, behavior: 'smooth' });
                    }}
                    className="scroll-arrow scroll-left"
                    aria-label="Scroll left"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => {
                      const row = document.getElementById(`row-${genre}`);
                      row?.scrollBy({ left: 300, behavior: 'smooth' });
                    }}
                    className="scroll-arrow scroll-right"
                    aria-label="Scroll right"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="movie-row" id={`row-${genre}`}>
                {genreMovies.map(movie => (
                  <MovieCard key={`${genre}-${movie._id}`} movie={movie} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

export default MovieListPage;
