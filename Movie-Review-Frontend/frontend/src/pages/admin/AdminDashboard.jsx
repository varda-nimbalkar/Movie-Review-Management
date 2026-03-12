import { useState, useEffect } from 'react';
import movieService from '../../services/movieService';
import { Film, Plus, Edit, Trash2, Shield } from 'lucide-react';
import MovieFormModal from '../../components/admin/MovieFormModal';
import Swal from 'sweetalert2';

const AdminDashboard = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  // ================= FETCH ALL MOVIES =================
  const fetchMovies = async () => {
    try {
      const result = await movieService.getMovies();
      if (result.success) {
        setMovies(result.data.movies || []);
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  // ================= ADD MOVIE =================
  const handleAddMovie = () => {
    setEditingMovie(null);
    setIsModalOpen(true);
  };

  // ================= EDIT MOVIE (FIXED) =================
  const handleEditMovie = async (movieId) => {
  try {
    const result = await movieService.getMovieById(movieId);

    console.log("Movie received:", result);

    if (result && result.success) {
      setEditingMovie(result.data);   // 🔥 correct
      setIsModalOpen(true);
    }

  } catch (error) {
    console.error("Edit error:", error);
  }
};



  // ================= DELETE MOVIE =================
  const handleDeleteMovie = async (movieId) => {
    console.log('Delete movie ID:', movieId);

    const result = await Swal.fire({
      title: 'Delete Movie?',
      text: 'This action cannot be undone',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#FF6B35',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      try {
        await movieService.deleteMovie(movieId);
        fetchMovies();
        await Swal.fire({
          title: 'Deleted!',
          text: 'Movie has been deleted',
          icon: 'success',
          confirmButtonColor: '#FF6B35'
        });
      } catch (error) {
        await Swal.fire({
          title: 'Error!',
          text: 'Failed to delete movie',
          icon: 'error',
          confirmButtonColor: '#FF6B35'
        });
      }
    }
  };

  // ================= MODAL CLOSE =================
  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingMovie(null);
    fetchMovies();
  };

  return (
    <div className="min-h-screen bg-dark-500 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-orange p-3 rounded-xl shadow-glow">
              <Shield className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                Manage your movie collection
              </p>
            </div>
          </div>

          <button
            onClick={handleAddMovie}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Add Movie</span>
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        ) : movies.length === 0 ? (
          <div className="card-glass text-center py-20">
            <Film className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">
              No movies found. Add your first movie!
            </p>
          </div>
        ) : (
          <div className="glass rounded-2xl overflow-hidden shadow-glass">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-700/50">
                <thead className="bg-dark-400/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Movie
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Genre
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Year
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Rating
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-300 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-700/30">
                  {movies.map((movie) => (
                    <tr
                      key={movie._id}
                      className="hover:bg-gray-800/30 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <div className="bg-gradient-orange p-2 rounded-lg shadow-glow">
                            <Film className="h-4 w-4 text-white" />
                          </div>
                          <span className="text-sm font-semibold text-gray-100">
                            {movie.title}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-400">
                          {movie.genre || 'N/A'}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-400">
                          {movie.release_year || 'N/A'}
                        </span>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-1">
                          {movie.average_rating ? (
                            <>
                              <span className="text-gold-500 font-semibold">
                                {movie.average_rating.toFixed(1)}
                              </span>
                              <span className="text-gray-500 text-sm">/10</span>
                            </>
                          ) : (
                            <span className="text-gray-500 text-sm">
                              No ratings
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex justify-end space-x-3">

                          {/* 🔥 FIXED HERE */}
                          <button
                            onClick={() => handleEditMovie(movie._id)}
                            className="text-primary-400 hover:text-primary-300 transition-colors duration-200"
                            title="Edit movie">
                         <Edit className="h-5 w-5" />
                          </button>


                          <button
                            onClick={() => handleDeleteMovie(movie._id)}
                            className="text-red-400 hover:text-red-300 transition-colors duration-200"
                            title="Delete movie"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        )}

        {isModalOpen && (
          <MovieFormModal
            movie={editingMovie}
            onClose={handleModalClose}
          />
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
