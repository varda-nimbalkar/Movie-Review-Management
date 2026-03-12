import { useState, useRef } from "react";
import { getAllMovies, getMovieById } from "../services/movieService";

/**
 * Custom hook for managing movies
 * Handles fetching movie data and prevents duplicate API calls
 */
const useMovies = () => {
  // State for storing movies data
  const [movies, setMovies] = useState([]);
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Keep track of ongoing API requests to avoid duplicates
  const activeRequests = useRef(new Set());

  // Fetch all movies
  const fetchMovies = async () => {
    // Don't make the same request if it's already running
    if (activeRequests.current.has('all-movies')) {
      return;
    }

    activeRequests.current.add('all-movies');
    setLoading(true);
    setError(null);

    try {
      const data = await getAllMovies();
      setMovies(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      activeRequests.current.delete('all-movies');
    }
  };

  // Fetch a single movie by ID
  const fetchMovieById = async (id) => {
    // Create a unique identifier for this specific movie request
    const requestId = `movie-${id}`;

    // Skip if we're already fetching this movie
    if (activeRequests.current.has(requestId)) {
      return;
    }

    activeRequests.current.add(requestId);
    setLoading(true);
    setError(null);

    try {
      const data = await getMovieById(id);
      setMovie(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
      activeRequests.current.delete(requestId);
    }
  };

  return {
    movies,
    movie,
    loading,
    error,
    fetchMovies,
    fetchMovieById,
  };
};

export default useMovies;
