/**
 * Mock Data for Cinema Booking System
 *
 * This file contains sample data for movies, theaters, and shows.
 * In a real application, this data would come from a database.
 *
 * TO CUSTOMIZE:
 * - Add/remove movies by editing the MOVIES array
 * - Add/remove theaters by editing the THEATERS array
 * - Show times are generated dynamically based on current date
 */

import { Movie, Theater, Show } from '../types';

/**
 * Sample Movies Data
 * You can add more movies here or modify existing ones
 */
export const MOVIES: Movie[] = [
  {
    id: '1',
    title: 'The Great Adventure',
    description: 'An epic journey across uncharted territories where a group of explorers discovers ancient mysteries and faces incredible challenges. A thrilling adventure that will keep you on the edge of your seat.',
    genre: 'Action',
    duration: 148,
    rating: 'U/A',
    language: 'English',
    releaseDate: '2024-01-15',
    posterUrl: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    title: 'Love in Paris',
    description: 'A heartwarming romantic tale of two strangers who meet by chance in the streets of Paris and discover a connection that transcends time and distance.',
    genre: 'Romance',
    duration: 120,
    rating: 'U',
    language: 'English',
    releaseDate: '2024-02-14',
    posterUrl: 'https://images.pexels.com/photos/2774571/pexels-photo-2774571.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    title: 'The Dark Mystery',
    description: 'A psychological thriller that follows a detective investigating a series of mysterious disappearances in a small town. Dark secrets are unveiled as the investigation deepens.',
    genre: 'Thriller',
    duration: 135,
    rating: 'A',
    language: 'English',
    releaseDate: '2024-03-01',
    posterUrl: 'https://images.pexels.com/photos/2873486/pexels-photo-2873486.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '4',
    title: 'Laugh Out Loud',
    description: 'A hilarious comedy about a group of friends who embark on a road trip that goes hilariously wrong at every turn. Non-stop laughter guaranteed!',
    genre: 'Comedy',
    duration: 105,
    rating: 'U/A',
    language: 'English',
    releaseDate: '2024-03-15',
    posterUrl: 'https://images.pexels.com/photos/1117132/pexels-photo-1117132.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '5',
    title: 'Space Odyssey',
    description: 'A stunning sci-fi epic that takes viewers on an interstellar journey to save humanity. Incredible visual effects and a gripping storyline make this a must-watch.',
    genre: 'Sci-Fi',
    duration: 162,
    rating: 'U/A',
    language: 'English',
    releaseDate: '2024-04-01',
    posterUrl: 'https://images.pexels.com/photos/2156881/pexels-photo-2156881.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '6',
    title: 'Family Reunion',
    description: 'A touching family drama about three siblings who reunite after years apart to fulfill their late mothers final wish. A story of love, forgiveness, and new beginnings.',
    genre: 'Drama',
    duration: 128,
    rating: 'U',
    language: 'English',
    releaseDate: '2024-04-20',
    posterUrl: 'https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

/**
 * Sample Theaters Data
 * Add more theaters or modify existing ones here
 */
export const THEATERS: Theater[] = [
  {
    id: 't1',
    name: 'PVR Cinemas',
    location: 'Phoenix Mall, Lower Parel',
    city: 'Mumbai'
  },
  {
    id: 't2',
    name: 'INOX Megaplex',
    location: 'Inorbit Mall, Malad',
    city: 'Mumbai'
  },
  {
    id: 't3',
    name: 'Cinepolis',
    location: 'Viviana Mall, Thane',
    city: 'Mumbai'
  },
  {
    id: 't4',
    name: 'MovieMax',
    location: 'Sion Circle',
    city: 'Mumbai'
  }
];

/**
 * Generate Shows for Movies
 * Creates show times for the next 3 days across different theaters
 *
 * @param movieId - The movie ID to generate shows for
 * @returns Array of Show objects
 */
export const generateShows = (movieId: string): Show[] => {
  const shows: Show[] = [];
  const today = new Date();

  // Generate shows for next 3 days
  for (let day = 0; day < 3; day++) {
    const showDate = new Date(today);
    showDate.setDate(today.getDate() + day);

    // Create shows at different times for each theater
    THEATERS.forEach((theater, theaterIndex) => {
      // Different show times: morning, afternoon, evening, night
      const times = ['10:00', '13:30', '17:00', '20:30'];

      times.forEach((time, timeIndex) => {
        const [hours, minutes] = time.split(':');
        const showTime = new Date(showDate);
        showTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

        // Generate a unique show ID
        const showId = `${movieId}-${theater.id}-${day}-${timeIndex}`;

        // Vary prices between 150-350
        const basePrice = 200;
        const priceVariation = theaterIndex * 30 + timeIndex * 20;
        const price = basePrice + priceVariation;

        // Random available seats (simulate some bookings)
        const totalSeats = 100;
        const bookedSeats = Math.floor(Math.random() * 30); // 0-30 seats already booked
        const availableSeats = totalSeats - bookedSeats;

        shows.push({
          id: showId,
          movieId,
          theaterId: theater.id,
          theaterName: theater.name,
          theaterLocation: theater.location,
          showTime: showTime.toISOString(),
          price,
          totalSeats,
          availableSeats
        });
      });
    });
  }

  return shows;
};

/**
 * Get all shows for a specific movie
 *
 * @param movieId - The movie ID
 * @returns Array of shows sorted by date and time
 */
export const getShowsForMovie = (movieId: string): Show[] => {
  return generateShows(movieId).sort((a, b) =>
    new Date(a.showTime).getTime() - new Date(b.showTime).getTime()
  );
};
