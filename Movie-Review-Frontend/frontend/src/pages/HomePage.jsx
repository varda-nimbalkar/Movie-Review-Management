import { useState, useEffect, useRef } from 'react';
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from 'react-router-dom';
import Hero from '../components/movies/Hero';
import CategoryRow from '../components/movies/CategoryRow';
import GenreCard from '../components/movies/GenreCard';
import { TrendingUp, Star, Clock, Users, Loader2, AlertCircle } from 'lucide-react';
import {
  getFeaturedMovie,
  getTrendingMovies,
  getTopRatedMovies,
  getNewReleases,
  getGenres,
  getMovies,
} from '../services/movieService';

const Home = () => {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const hasFetchedData = useRef(false); // Track if data has been fetched

  // State for data
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [genres, setGenres] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all data on mount
  useEffect(() => {
    
    const fetchData = async () => {
      // Wait for auth to finish initializing
      if (authLoading) {
        console.log('⏳ Waiting for auth initialization...');
        return;
      }

      // Prevent duplicate calls in React Strict Mode
      if (hasFetchedData.current) return;
      hasFetchedData.current = true;

      try {
        setLoading(true);
        setError(null);

        console.log('✅ Auth initialized, checking authentication...');

        // Check if user is authenticated before fetching
        if (!isAuthenticated()) {
          console.log('⚠️ User not authenticated - movies require authentication');
          setError('Please login to view movies');
          setLoading(false);
          // Redirect to login after a short delay
          setTimeout(() => {
            navigate('/login');
          }, 1500);
          return;
        }

        console.log('🎬 User authenticated, fetching movies...');

        // Try to fetch all data in parallel
        const [featuredRes, trendingRes, topRatedRes, newReleasesRes, genresRes] = await Promise.all([
          getFeaturedMovie(),
          getTrendingMovies(),
          getTopRatedMovies(),
          getNewReleases(),
          getGenres(),
        ]);

        // Set data if successful
        if (featuredRes.success) setFeaturedMovie(featuredRes.data);
        if (trendingRes.success) setTrendingMovies(trendingRes.data);
        if (topRatedRes.success) setTopRatedMovies(topRatedRes.data);
        if (newReleasesRes.success) setNewReleases(newReleasesRes.data);
        if (genresRes.success) setGenres(genresRes.data);

        // If specific endpoints failed, try to get all movies
        if (!featuredRes.success || !trendingRes.success || !topRatedRes.success) {
          const allMoviesRes = await getMovies({ limit: 10 });
          if (allMoviesRes.success && allMoviesRes.data) {
            const movies = Array.isArray(allMoviesRes.data) ? allMoviesRes.data : allMoviesRes.data.movies || [];
            
            // Use the first movie as featured if not set
            if (!featuredMovie && movies.length > 0) {
              setFeaturedMovie(movies[0]);
            }
            
            // Use all movies for trending if not set
            if (trendingMovies.length === 0 && movies.length > 0) {
              setTrendingMovies(movies);
            }
            
            // Use all movies for top rated if not set
            if (topRatedMovies.length === 0 && movies.length > 0) {
              setTopRatedMovies(movies);
            }
            
            // Use all movies for new releases if not set
            if (newReleases.length === 0 && movies.length > 0) {
              setNewReleases(movies);
            }
          }
        }

        // Check if we still have no data
        const hasData = featuredMovie || trendingMovies.length > 0 || topRatedMovies.length > 0 || newReleases.length > 0;
        if (!hasData) {
          setError('No movies found in the database.');
        }
      } catch (err) {
        setError('Failed to load data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading]);  // Re-run when auth finishes loading

  // Loading state
  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-dark-500 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 animate-spin text-primary-500 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">
            {authLoading ? 'Initializing...' : 'Loading movies...'}
          </p>
        </div>
      </div>
    );
  }

  // Error state - show message but don't block the UI completely
  if (error && !featuredMovie && trendingMovies.length === 0) {
    return (
      <div className="min-h-screen bg-dark-500">
        {/* Navbar space */}
        <div className="h-20"></div>
        
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <AlertCircle className="w-16 h-16 text-primary-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">
            {error.includes('login') ? 'Authentication Required' : 'No Movies Available'}
          </h2>
          <p className="text-gray-400 mb-6">
            {error.includes('login') 
              ? 'You need to be logged in to view movies. Redirecting to login...'
              : 'The movie database is empty or the backend movie endpoints are not implemented yet.'}
          </p>
          {!error.includes('login') && (
            <>
              <div className="glass rounded-xl p-6 text-left max-w-md mx-auto">
                <h3 className="text-white font-semibold mb-3">Backend needs these endpoints:</h3>
                <ul className="text-gray-400 text-sm space-y-2">
                  <li>• GET /movies/ - List all movies</li>
                  <li>• GET /movies/featured - Featured movie</li>
                  <li>• GET /movies/trending - Trending movies</li>
                  <li>• GET /movies/top-rated - Top rated movies</li>
                  <li>• GET /movies/new-releases - New releases</li>
                  <li>• GET /genres - All genres</li>
                </ul>
              </div>
              <button
                onClick={() => window.location.reload()}
                className="btn-primary px-6 py-3 mt-6"
              >
                Retry
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-500">
      {/* Hero Section */}
      {featuredMovie && <Hero movie={featuredMovie} />}

      {/* Main Content */}
      <div className="pb-12 md:pb-20 -mt-32 relative z-10">
        {/* Genres Section */}
        {genres.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 md:mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-white">Browse by Genre</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
              {genres.map((genre) => (
                <GenreCard key={genre.id} genre={genre} />
              ))}
            </div>
          </div>
        )}

        {/* Trending Movies */}
        {trendingMovies.length > 0 && (
          <CategoryRow
            title="🔥 Trending Now"
            movies={trendingMovies}
            size="medium"
          />
        )}

        {/* Top Rated */}
        {topRatedMovies.length > 0 && (
          <CategoryRow
            title="⭐ Top Rated"
            movies={topRatedMovies}
            size="medium"
          />
        )}

        {/* New Releases */}
        {newReleases.length > 0 && (
          <CategoryRow
            title="🎬 New Releases"
            movies={newReleases}
            size="medium"
          />
        )}

        {/* Platform Stats */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 md:mb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <div className="glass p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-4">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">1000+</div>
              <div className="text-gray-400 text-sm">Movies</div>
            </div>
            <div className="glass p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-gold-500 to-gold-600 rounded-2xl mb-4">
                <Star className="w-7 h-7 text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">5000+</div>
              <div className="text-gray-400 text-sm">Reviews</div>
            </div>
            <div className="glass p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-4">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">250+</div>
              <div className="text-gray-400 text-sm">Users</div>
            </div>
            <div className="glass p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-300">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-gold-500 to-gold-600 rounded-2xl mb-4">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">24/7</div>
              <div className="text-gray-400 text-sm">Active</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        {!isAuthenticated() && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 md:mb-16">
            <div className="glass rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-gold-500/10"></div>
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Ready to Start Reviewing?
                </h2>
                <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                  Join our community of movie enthusiasts. Share your thoughts, discover new films, and connect with fellow cinephiles.
                </p>
                <button
                  onClick={() => navigate('/register')}
                  className="btn-primary px-8 py-4 text-lg"
                >
                  Get Started Free
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
