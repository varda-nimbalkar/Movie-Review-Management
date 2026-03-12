import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import movieService from '../../services/movieService';
import { X } from 'lucide-react';
import { getImageUrl } from '../../utils/helpers';

const movieSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  genre: z.string().optional(),
  release_year: z.number().optional(),
  image: z.any().optional(),
});

const MovieFormModal = ({ movie, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(
    movie?.poster_image ? getImageUrl(movie.poster_image) : null
  );

  const {
    register,
    handleSubmit,
    reset
  } = useForm({
    resolver: zodResolver(movieSchema),
    defaultValues: {
      title: '',
      description: '',
      genre: '',
      release_year: new Date().getFullYear(),
    },
  });

  // ================= PREFILL FORM FOR EDIT =================
  useEffect(() => {
    if (movie) {
      reset({
        title: movie.title || '',
        description: movie.description || '',
        genre: Array.isArray(movie.genre)
          ? movie.genre.join(', ')
          : movie.genre || '',
        release_year: movie.release_year || new Date().getFullYear(),
      });

      setImagePreview(
        movie.poster_image ? getImageUrl(movie.poster_image) : null
      );
    }
  }, [movie, reset]);

  // ================= IMAGE CHANGE =================
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  // ================= SUBMIT =================
  const onSubmit = async (data) => {
    setLoading(true);
    setError('');

    try {
      const submitData = {
        title: data.title,
        description: data.description || '',
        genre: data.genre || '',
        release_year: data.release_year,
      };

      // only send image if user changed it
      if (imageFile) {
        submitData.image = imageFile;
      }

      if (movie?._id) {
        console.log('Updating movie ID:', movie._id);
        await movieService.updateMovie(movie._id, submitData);
      } else {
        if (!imageFile) {
          setError('Movie poster image is required');
          setLoading(false);
          return;
        }
        await movieService.createMovie({ ...submitData, image: imageFile });
      }

      onClose();
    } catch (err) {
      setError(err?.response?.data?.detail || 'Failed to save movie');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* HEADER */}
        <div className="flex justify-between items-center p-6 border-b border-gray-700/50">
          <h2 className="text-2xl font-bold text-gray-100">
            {movie ? 'Edit Movie' : 'Add New Movie'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-primary-400">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          <input {...register('title')} className="input-dark w-full" placeholder="Title" />
          <textarea {...register('description')} className="input-dark w-full" rows={4} placeholder="Description" />
          <input {...register('genre')} className="input-dark w-full" placeholder="Action, Drama" />
          <input {...register('release_year', { valueAsNumber: true })} type="number" className="input-dark w-full" />

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="input-dark w-full"
          />

          {imagePreview && (
            <img src={imagePreview} alt="Preview" className="h-48 w-32 object-cover rounded-lg mt-2" />
          )}

          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Saving...' : movie ? 'Update Movie' : 'Add Movie'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MovieFormModal;
