/**
 * MovieDetails Component
 *
 * Displays detailed information about a selected movie and available show times.
 * Features:
 * - Movie poster and full details
 * - Available show times grouped by date and theater
 * - Seat availability indicator
 * - Select show time to proceed to seat selection
 *
 * Props:
 * - movie: The selected movie object
 * - onShowSelect: Callback when user selects a show time
 * - onBack: Callback to go back to movies list
 *
 * CUSTOMIZATION:
 * - Modify show time card styling
 * - Change date grouping format
 * - Add filters for theaters or time slots
 */

import { ArrowLeft, Clock, MapPin, Calendar, Users } from 'lucide-react';
import { Movie, Show } from '../types';
import { getShowsForMovie } from '../data/mockData';

interface MovieDetailsProps {
  movie: Movie;
  onShowSelect: (show: Show) => void;
  onBack: () => void;
}

function MovieDetails({ movie, onShowSelect, onBack }: MovieDetailsProps) {
  // Get all shows for this movie
  const shows = getShowsForMovie(movie.id);

  /**
   * Group shows by date for better organization
   * Returns an object where keys are dates and values are arrays of shows
   */
  const groupShowsByDate = () => {
    const grouped: { [key: string]: Show[] } = {};

    shows.forEach((show) => {
      const showDate = new Date(show.showTime);
      const dateKey = showDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      });

      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(show);
    });

    return grouped;
  };

  const groupedShows = groupShowsByDate();

  /**
   * Format time from ISO string to readable format
   */
  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back to Movies</span>
      </button>

      {/* Movie Details Section */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* Movie Poster */}
          <div className="md:w-1/3">
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Movie Information */}
          <div className="md:w-2/3 p-8 space-y-4">
            <h1 className="text-4xl font-bold text-gray-800">{movie.title}</h1>

            {/* Movie Metadata */}
            <div className="flex flex-wrap gap-4 text-gray-600">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>{movie.duration} min</span>
              </div>
              <span className="px-3 py-1 bg-yellow-400 text-gray-900 rounded-full font-semibold">
                {movie.rating}
              </span>
              <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full font-medium">
                {movie.genre}
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                {movie.language}
              </span>
            </div>

            {/* Release Date */}
            <div className="flex items-center space-x-2 text-gray-600">
              <Calendar className="w-5 h-5" />
              <span>
                Release Date:{' '}
                {new Date(movie.releaseDate).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">About the Movie</h3>
              <p className="text-gray-600 leading-relaxed">{movie.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Show Times Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">Select Show Time</h2>

        {/* Shows grouped by date */}
        {Object.entries(groupedShows).map(([date, dateShows]) => (
          <div key={date} className="space-y-4">
            {/* Date Header */}
            <h3 className="text-xl font-semibold text-gray-700 border-b-2 border-gray-200 pb-2">
              {date}
            </h3>

            {/* Group shows by theater for this date */}
            {(() => {
              // Group shows by theater
              const theaterGroups: { [key: string]: Show[] } = {};
              dateShows.forEach((show) => {
                if (!theaterGroups[show.theaterName]) {
                  theaterGroups[show.theaterName] = [];
                }
                theaterGroups[show.theaterName].push(show);
              });

              return Object.entries(theaterGroups).map(([theaterName, theaterShows]) => (
                <div key={theaterName} className="bg-white rounded-lg shadow p-6 space-y-4">
                  {/* Theater Info */}
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-5 h-5 text-red-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-800">{theaterName}</h4>
                      <p className="text-sm text-gray-600">{theaterShows[0].theaterLocation}</p>
                    </div>
                  </div>

                  {/* Show Times for this theater */}
                  <div className="flex flex-wrap gap-3">
                    {theaterShows.map((show) => (
                      <button
                        key={show.id}
                        onClick={() => onShowSelect(show)}
                        disabled={show.availableSeats === 0}
                        className={`px-6 py-3 rounded-lg border-2 transition-all ${
                          show.availableSeats === 0
                            ? 'bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed'
                            : 'bg-white border-red-600 text-red-600 hover:bg-red-600 hover:text-white'
                        }`}
                      >
                        <div className="flex flex-col items-center">
                          <span className="font-semibold text-lg">{formatTime(show.showTime)}</span>
                          <div className="flex items-center space-x-1 text-xs mt-1">
                            <Users className="w-3 h-3" />
                            <span>
                              {show.availableSeats === 0
                                ? 'Sold Out'
                                : `${show.availableSeats} seats`}
                            </span>
                          </div>
                          <span className="text-xs font-medium mt-1">₹{show.price}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ));
            })()}
          </div>
        ))}

        {/* Empty State */}
        {shows.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg">No shows available for this movie.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MovieDetails;
