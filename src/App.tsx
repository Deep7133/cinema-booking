/**
 * Main App Component - Cinema Booking System
 *
 * This is the root component that manages the application state and routing.
 * It handles navigation between different pages: Movies List, Movie Details, Seat Selection, and Bookings.
 *
 * State Management:
 * - currentPage: Controls which page to display
 * - selectedMovie: Stores the movie selected by user
 * - selectedShow: Stores the show/screening selected by user
 * - bookings: Stores all completed bookings
 */

import { useState } from 'react';
import MoviesList from './components/MoviesList';
import MovieDetails from './components/MovieDetails';
import SeatSelection from './components/SeatSelection';
import MyBookings from './components/MyBookings';
import Header from './components/Header';
import { Movie, Show, Booking } from './types';

function App() {
  // Page navigation state - controls which component to render
  const [currentPage, setCurrentPage] = useState<'movies' | 'details' | 'seats' | 'bookings'>('movies');

  // Selected movie and show state - passed between components
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedShow, setSelectedShow] = useState<Show | null>(null);

  // Bookings storage - in a real app, this would be in a database
  const [bookings, setBookings] = useState<Booking[]>([]);

  /**
   * Handler: Navigate to movie details page
   * Called when user clicks on a movie card
   */
  const handleMovieSelect = (movie: Movie) => {
    setSelectedMovie(movie);
    setCurrentPage('details');
  };

  /**
   * Handler: Navigate to seat selection page
   * Called when user selects a show time
   */
  const handleShowSelect = (show: Show) => {
    setSelectedShow(show);
    setCurrentPage('seats');
  };

  /**
   * Handler: Complete booking and return to movies list
   * Called after successful seat booking
   */
  const handleBookingComplete = (booking: Booking) => {
    setBookings([...bookings, booking]);
    setCurrentPage('movies');
    // Reset selections
    setSelectedMovie(null);
    setSelectedShow(null);
  };


  const handleCancelBooking = (id: string) => {
  setBookings((prevBookings) => prevBookings.filter((b) => b.id !== id));
};

  /**
   * Handler: Navigate back to movies list
   */
  const handleBackToMovies = () => {
    setCurrentPage('movies');
    setSelectedMovie(null);
    setSelectedShow(null);
  };

  /**
   * Handler: Navigate back to movie details from seat selection
   */
  const handleBackToDetails = () => {
    setCurrentPage('details');
    setSelectedShow(null);
  };

  /**
   * Handler: Open bookings page
   */
  const handleViewBookings = () => {
    setCurrentPage('bookings');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header component - shown on all pages */}
      <Header
        onHomeClick={handleBackToMovies}
        onBookingsClick={handleViewBookings}
        bookingsCount={bookings.length}
      />

      {/* Main content area - conditionally renders based on currentPage */}
      <main className="container mx-auto px-4 py-8">
        {/* Movies List Page - Browse all available movies */}
        {currentPage === 'movies' && (
          <MoviesList onMovieSelect={handleMovieSelect} />
        )}

        {/* Movie Details Page - View show times for selected movie */}
        {currentPage === 'details' && selectedMovie && (
          <MovieDetails
            movie={selectedMovie}
            onShowSelect={handleShowSelect}
            onBack={handleBackToMovies}
          />
        )}

        {/* Seat Selection Page - Choose seats for selected show */}
        {currentPage === 'seats' && selectedMovie && selectedShow && (
          <SeatSelection
            movie={selectedMovie}
            show={selectedShow}
            onBookingComplete={handleBookingComplete}
            onBack={handleBackToDetails}
          />
        )}

        {/* My Bookings Page - View all user's bookings */}
        {currentPage === 'bookings' && (
          <MyBookings
            bookings={bookings}
            onBack={handleBackToMovies}
            onCancelBooking={handleCancelBooking}
          />
        )}
      </main>
    </div>
  );
}

export default App;
