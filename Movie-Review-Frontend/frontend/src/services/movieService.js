import api from './api';

// Helper function to handle API errors
const handleError = (error) => {
  console.error('Movie service error:', error);
  
  return {
    success: false,
    error: error.response?.data?.message || error.message || 'An error occurred',
  };
};

// Get all movies with optional filters
export const getMovies = async (params = {}) => {
  try {
    const response = await api.get('/movies', { params });
    // Backend returns: {success: true, data: [...], pagination: {...}}
    // Wrap it to match what components expect
    return {
      success: true,
      data: {
        movies: response.data.data || [],
        pagination: response.data.pagination,
      },
    };
  } catch (error) {
    return handleError(error);
  }
};

// Get featured movie (first movie from the list)
export const getFeaturedMovie = async () => {
  try {
    const response = await api.get('/movies', {
      params: {
        limit: 1,
        sort_by: 'average_rating',
        sort_order: 'desc',
      },
    });

    // Extract the first movie - backend returns data array directly
    const movies = response.data.data || [];
    return {
      success: true,
      data: movies[0] || null,
    };
  } catch (error) {
    return handleError(error);
  }
};

// Get trending movies (sorted by recent and high-rated)
export const getTrendingMovies = async () => {
  try {
    const response = await api.get('/movies', {
      params: {
        limit: 10,
        sort_by: 'created_at',
        sort_order: 'desc',
      },
    });

    return {
      success: true,
      data: response.data.data || [],
    };
  } catch (error) {
    return handleError(error);
  }
};

// Get top rated movies
export const getTopRatedMovies = async () => {
  try {
    const response = await api.get('/movies', {
      params: {
        limit: 10,
        sort_by: 'average_rating',
        sort_order: 'desc',
      },
    });

    return {
      success: true,
      data: response.data.data || [],
    };
  } catch (error) {
    return handleError(error);
  }
};

// Get new releases (sorted by release year)
export const getNewReleases = async () => {
  try {
    const response = await api.get('/movies', {
      params: {
        limit: 10,
        sort_by: 'release_year',
        sort_order: 'desc',
      },
    });

    return {
      success: true,
      data: response.data.data || [],
    };
  } catch (error) {
    return handleError(error);
  }
};

// Get all genres (extract unique genres from movies)
export const getGenres = async () => {
  try {
    const response = await api.get('/movies', {
      params: {
        limit: 100, // Get more movies to extract genres
      },
    });

    // Extract unique genres - backend returns data array directly
    const movies = response.data.data || [];
    const genresSet = new Set();

    movies.forEach((movie) => {
      if (movie.genre && Array.isArray(movie.genre)) {
        movie.genre.forEach((g) => genresSet.add(g));
      }
    });

    // Convert to array of genre objects
    const genres = Array.from(genresSet).map((name, index) => ({
      id: index + 1,
      name: name,
    }));

    return {
      success: true,
      data: genres,
    };
  } catch (error) {
    return handleError(error);
  }
};

// Get movie by ID


export const getMovieById = async (id) => {
  try {
    // eslint-disable-next-line no-undef
    const response = await api.get(`/movies/${id}`);

    return {
      success: true,
      data: response.data.data
    };

  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};



// Search movies
export const searchMovies = async (query) => {
  try {
    const response = await api.get('/movies', {
      params: { search: query },
    });
    return {
      success: true,
      data: {
        movies: response.data.data || [],
        pagination: response.data.pagination,
      },
    };
  } catch (error) {
    return handleError(error);
  }
};

// Alias for getAllMovies (used by useMovies hook)
export const getAllMovies = getMovies;

// Admin: Create movie (requires admin role)
export const createMovie = async (movieData) => {
  try {
    const formData = new FormData();
    formData.append('title', movieData.title);
    formData.append('description', movieData.description || '');
    formData.append('genre', Array.isArray(movieData.genre) 
      ? movieData.genre.join(', ') 
      : movieData.genre || '');
    formData.append('release_year', movieData.release_year || new Date().getFullYear());
    
    if (movieData.image) {
      formData.append('image', movieData.image);
    }

    const response = await api.post('/movies/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return {
      success: true,
      data: response.data.data,
    };
  } catch (error) {
    return handleError(error);
  }
};

// Admin: Update movie (requires admin role)
export const updateMovie = async (id, movieData) => {
  try {
    const formData = new FormData();
    
    if (movieData.title) formData.append('title', movieData.title);
    if (movieData.description) formData.append('description', movieData.description);
    if (movieData.genre) {
      formData.append('genre', Array.isArray(movieData.genre) 
        ? movieData.genre.join(', ') 
        : movieData.genre);
    }
    if (movieData.release_year) formData.append('release_year', movieData.release_year);
    if (movieData.image) formData.append('image', movieData.image);

    const response = await api.put(`/movies/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return {
      success: true,
      data: response.data.data,
    };
  } catch (error) {
    return handleError(error);
  }
};

// Admin: Delete movie (requires admin role)
export const deleteMovie = async (id) => {
  try {
    const response = await api.delete(`/movies/${id}`);
    return {
      success: true,
      message: response.data.message || 'Movie deleted successfully',
    };
  } catch (error) {
    return handleError(error);
  }
};

export default {
  getMovies,
  getAllMovies,
  getFeaturedMovie,
  getTrendingMovies,
  getTopRatedMovies,
  getNewReleases,
  getGenres,
  getMovieById,
  searchMovies,
  createMovie,
  updateMovie,
  deleteMovie,
};
