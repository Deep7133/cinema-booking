/**
 * MoviesList Component
 *
 * Displays all available movies in a grid layout.
 * Each movie is shown as a card with:
 * - Poster image
 * - Title
 * - Genre, Duration, Rating
 * - Short description
 * - "Book Tickets" button
 *
 * Props:
 * - onMovieSelect: Callback function when user clicks on a movie
 *
 * CUSTOMIZATION:
 * - Modify movie card styling in the JSX below
 * - Add filters by editing the filter buttons section
 * - Change grid layout by modifying the grid classes
 */

import { Clock, Star } from 'lucide-react';
import { Movie } from '../types';
import { MOVIES } from '../data/mockData';

interface MoviesListProps {
  onMovieSelect: (movie: Movie) => void;
}

function MoviesList({ onMovieSelect }: MoviesListProps) {
  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Now Showing</h1>
        <p className="text-gray-600">Book your favorite movies now!</p>
      </div>

      {/* Movies Grid - Change 'grid-cols-X' to adjust number of columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOVIES.map((movie) => (
          <div
            key={movie.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            {/* Movie Poster - Click to view details */}
            <div
              className="relative h-80 cursor-pointer overflow-hidden"
              onClick={() => onMovieSelect(movie)}
            >
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />

              {/* Rating Badge - Top right corner */}
              <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full font-bold flex items-center space-x-1">
                <Star className="w-4 h-4" fill="currentColor" />
                <span>{movie.rating}</span>
              </div>
            </div>

            {/* Movie Information */}
            <div className="p-5 space-y-3">
              {/* Title */}
              <h3 className="text-xl font-bold text-gray-800 line-clamp-1">
                {movie.title}
              </h3>

              {/* Genre, Duration, Language */}
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span className="bg-gray-100 px-3 py-1 rounded-full">
                  {movie.genre}
                </span>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{movie.duration} min</span>
                </div>
              </div>

              {/* Language */}
              <p className="text-sm text-gray-600">
                Language: <span className="font-medium">{movie.language}</span>
              </p>

              {/* Description - Limited to 2 lines */}
              <p className="text-gray-600 text-sm line-clamp-2">
                {movie.description}
              </p>

              {/* Book Tickets Button */}
              <button
                onClick={() => onMovieSelect(movie)}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition-colors duration-200"
              >
                Book Tickets
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State - Shown when no movies available */}
      {MOVIES.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">No movies available at the moment.</p>
        </div>
      )}
    </div>
  );
}

export default MoviesList;
