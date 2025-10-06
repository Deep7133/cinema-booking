/**
 * SeatSelection Component
 *
 * Interactive seat selection interface for booking movie tickets.
 * Features:
 * - Visual seat layout (10 rows x 10 columns grid)
 * - Color-coded seats (available, selected, booked)
 * - Real-time price calculation
 * - User information form
 * - Booking confirmation
 *
 * Props:
 * - movie: The selected movie
 * - show: The selected show time
 * - onBookingComplete: Callback when booking is confirmed
 * - onBack: Callback to go back to movie details
 *
 * CUSTOMIZATION:
 * - Change seat layout by modifying ROWS and SEATS_PER_ROW
 * - Adjust seat colors in the legend and seat button classes
 * - Modify form fields in the user information section
 */

import { useState } from 'react';
import { ArrowLeft, Info } from 'lucide-react';
import { Movie, Show, Seat, Booking } from '../types';

interface SeatSelectionProps {
  movie: Movie;
  show: Show;
  onBookingComplete: (booking: Booking) => void;
  onBack: () => void;
}

function SeatSelection({ movie, show, onBookingComplete, onBack }: SeatSelectionProps) {
  // Seat layout configuration - Modify these to change theater layout
  const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const SEATS_PER_ROW = 10;

  // User form state
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [showBookingForm, setShowBookingForm] = useState(false);

  /**
   * Generate initial seat layout
   * In a real app, booked seats would come from the database
   */
  const generateSeats = (): Seat[] => {
    const seats: Seat[] = [];

    ROWS.forEach((row) => {
      for (let i = 1; i <= SEATS_PER_ROW; i++) {
        const seatId = `${row}${i}`;

        // Simulate some randomly booked seats (in production, fetch from database)
        const isBooked = Math.random() < 0.2; // 20% seats are pre-booked

        seats.push({
          id: seatId,
          row: row,
          number: i,
          isBooked: isBooked,
          isSelected: false
        });
      }
    });

    return seats;
  };

  const [seats, setSeats] = useState<Seat[]>(generateSeats());

  /**
   * Handle seat click - toggle seat selection
   */
  const handleSeatClick = (seatId: string) => {
    setSeats(
      seats.map((seat) =>
        seat.id === seatId && !seat.isBooked
          ? { ...seat, isSelected: !seat.isSelected }
          : seat
      )
    );
  };

  /**
   * Get selected seats
   */
  const selectedSeats = seats.filter((seat) => seat.isSelected);

  // Function to get seat price based on row
  const getSeatPrice = (seatId: string) => {
    const row = seatId.charAt(0);
    if (["A", "B", "C"].includes(row)) return 150; // Silver
    if (["D", "E", "F", "G"].includes(row)) return 250; // Gold
    if (["H", "I", "J"].includes(row)) return 350; // Platinum
    return 200; // Default fallback
  };

  // Calculate total dynamically
  const totalAmount = selectedSeats.reduce(
    (sum, seat) => sum + getSeatPrice(seat.id),
    0
  );

  /**
   * Proceed to booking form
   */
  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    setShowBookingForm(true);
  };

  /**
   * Confirm booking
   */
  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();

    if (!userName || !userEmail || !userPhone) {
      alert('Please fill in all details');
      return;
    }

    // Create booking object
    const booking: Booking = {
      id: `BK${Date.now()}`,
      movieTitle: movie.title,
      theaterName: show.theaterName,
      theaterLocation: show.theaterLocation,
      showTime: show.showTime,
      seats: selectedSeats.map((s) => s.id),
      totalAmount,
      userName,
      userEmail,
      userPhone,
      bookingTime: new Date().toISOString()
    };

    // Show confirmation message
    alert(
      `Booking Confirmed!\n\nBooking ID: ${booking.id}\nSeats: ${booking.seats.join(', ')}\nTotal: ₹${totalAmount}`
    );

    onBookingComplete(booking);
  };

  /**
   * Format show time
   */
  const formatShowTime = () => {
    const date = new Date(show.showTime);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back to Show Times</span>
      </button>

      {/* Movie & Show Info */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{movie.title}</h1>
        <div className="flex flex-wrap gap-4 text-gray-600">
          <span className="font-medium">{show.theaterName}</span>
          <span>•</span>
          <span>{show.theaterLocation}</span>
          <span>•</span>
          <span>{formatShowTime()}</span>
        </div>
      </div>

      {!showBookingForm ? (
        <>
          {/* Legend */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-center space-x-8 flex-wrap gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-500 rounded border-2 border-green-600"></div>
                <span className="text-sm text-gray-700">Available</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-500 rounded border-2 border-blue-600"></div>
                <span className="text-sm text-gray-700">Selected</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-400 rounded border-2 border-gray-500"></div>
                <span className="text-sm text-gray-700">Booked</span>
              </div>
            </div>
          </div>

          {/* Seat Layout */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            {/* Screen */}
            <div className="mb-8">
              <div className="bg-gradient-to-b from-gray-300 to-gray-200 rounded-t-3xl h-2 mb-2"></div>
              <p className="text-center text-gray-600 text-sm font-semibold tracking-widest">
                SCREEN THIS WAY
              </p>
            </div>

            {/* Seat Categories */}
            <div className="space-y-10">
              {/* Silver Section */}
              <div>
                <h3 className="text-center text-gray-700 font-semibold mb-2">🎟 Silver - ₹150</h3>
                <div className="space-y-4">
                  {['A', 'B', 'C'].map((row) => (
                    <div key={row} className="flex items-center justify-center space-x-6">
                      <span className="w-6 text-center font-semibold text-gray-700">{row}</span>

                      {/* Left Block */}
                      <div className="flex space-x-2">
                        {seats
                          .filter((seat) => seat.row === row && seat.number <= 5)
                          .map((seat) => (
                            <button
                              key={seat.id}
                              onClick={() => handleSeatClick(seat.id)}
                              disabled={seat.isBooked}
                              className={`w-8 h-8 rounded-md border-2 text-xs font-medium transition-all ${seat.isBooked
                                ? 'bg-gray-400 border-gray-500 cursor-not-allowed'
                                : seat.isSelected
                                  ? 'bg-blue-500 border-blue-600 text-white hover:bg-blue-600'
                                  : 'bg-green-500 border-green-600 text-white hover:bg-green-600 hover:scale-110'
                                }`}
                              title={seat.id}
                            >
                              {seat.number}
                            </button>
                          ))}
                      </div>

                      {/* Aisle Gap */}
                      <div className="w-10"></div>

                      {/* Right Block */}
                      <div className="flex space-x-2">
                        {seats
                          .filter((seat) => seat.row === row && seat.number > 5)
                          .map((seat) => (
                            <button
                              key={seat.id}
                              onClick={() => handleSeatClick(seat.id)}
                              disabled={seat.isBooked}
                              className={`w-8 h-8 rounded-md border-2 text-xs font-medium transition-all ${seat.isBooked
                                ? 'bg-gray-400 border-gray-500 cursor-not-allowed'
                                : seat.isSelected
                                  ? 'bg-blue-500 border-blue-600 text-white hover:bg-blue-600'
                                  : 'bg-green-500 border-green-600 text-white hover:bg-green-600 hover:scale-110'
                                }`}
                              title={seat.id}
                            >
                              {seat.number}
                            </button>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gold Section */}
              <div>
                <h3 className="text-center text-gray-700 font-semibold mb-2">🏅 Gold - ₹250</h3>
                <div className="space-y-4">
                  {['D', 'E', 'F', 'G'].map((row) => (
                    <div key={row} className="flex items-center justify-center space-x-6">
                      <span className="w-6 text-center font-semibold text-gray-700">{row}</span>

                      <div className="flex space-x-2">
                        {seats
                          .filter((seat) => seat.row === row && seat.number <= 5)
                          .map((seat) => (
                            <button
                              key={seat.id}
                              onClick={() => handleSeatClick(seat.id)}
                              disabled={seat.isBooked}
                              className={`w-8 h-8 rounded-md border-2 text-xs font-medium transition-all ${seat.isBooked
                                ? 'bg-gray-400 border-gray-500 cursor-not-allowed'
                                : seat.isSelected
                                  ? 'bg-blue-500 border-blue-600 text-white hover:bg-blue-600'
                                  : 'bg-green-500 border-green-600 text-white hover:bg-green-600 hover:scale-110'
                                }`}
                              title={seat.id}
                            >
                              {seat.number}
                            </button>
                          ))}
                      </div>

                      <div className="w-10"></div>

                      <div className="flex space-x-2">
                        {seats
                          .filter((seat) => seat.row === row && seat.number > 5)
                          .map((seat) => (
                            <button
                              key={seat.id}
                              onClick={() => handleSeatClick(seat.id)}
                              disabled={seat.isBooked}
                              className={`w-8 h-8 rounded-md border-2 text-xs font-medium transition-all ${seat.isBooked
                                ? 'bg-gray-400 border-gray-500 cursor-not-allowed'
                                : seat.isSelected
                                  ? 'bg-blue-500 border-blue-600 text-white hover:bg-blue-600'
                                  : 'bg-green-500 border-green-600 text-white hover:bg-green-600 hover:scale-110'
                                }`}
                              title={seat.id}
                            >
                              {seat.number}
                            </button>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Platinum Section */}
              <div>
                <h3 className="text-center text-gray-700 font-semibold mb-2">💎 Platinum - ₹350</h3>
                <div className="space-y-4">
                  {['H', 'I', 'J'].map((row) => (
                    <div key={row} className="flex items-center justify-center space-x-6">
                      <span className="w-6 text-center font-semibold text-gray-700">{row}</span>

                      <div className="flex space-x-2">
                        {seats
                          .filter((seat) => seat.row === row && seat.number <= 5)
                          .map((seat) => (
                            <button
                              key={seat.id}
                              onClick={() => handleSeatClick(seat.id)}
                              disabled={seat.isBooked}
                              className={`w-8 h-8 rounded-md border-2 text-xs font-medium transition-all ${seat.isBooked
                                ? 'bg-gray-400 border-gray-500 cursor-not-allowed'
                                : seat.isSelected
                                  ? 'bg-blue-600 border-blue-700 text-white hover:bg-blue-700'
                                  : 'bg-green-500 border-green-600 text-white hover:bg-green-600 hover:scale-110'
                                }`}
                              title={seat.id}
                            >
                              {seat.number}
                            </button>
                          ))}
                      </div>

                      <div className="w-10"></div>

                      <div className="flex space-x-2">
                        {seats
                          .filter((seat) => seat.row === row && seat.number > 5)
                          .map((seat) => (
                            <button
                              key={seat.id}
                              onClick={() => handleSeatClick(seat.id)}
                              disabled={seat.isBooked}
                              className={`w-8 h-8 rounded-md border-2 text-xs font-medium transition-all ${seat.isBooked
                                ? 'bg-gray-400 border-gray-500 cursor-not-allowed'
                                : seat.isSelected
                                  ? 'bg-blue-600 border-blue-700 text-white hover:bg-blue-700'
                                  : 'bg-green-500 border-green-600 text-white hover:bg-green-600 hover:scale-110'
                                }`}
                              title={seat.id}
                            >
                              {seat.number}
                            </button>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>


          {/* Booking Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-gray-600">Selected Seats:</p>
                <p className="text-2xl font-bold text-gray-800">
                  {selectedSeats.length > 0
                    ? selectedSeats.map((s) => s.id).join(', ')
                    : 'None'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-gray-600">Total Amount:</p>
                <p className="text-3xl font-bold text-red-600">₹{totalAmount}</p>
              </div>
            </div>

            <button
              onClick={handleProceed}
              disabled={selectedSeats.length === 0}
              className={`w-full py-4 rounded-lg font-semibold text-lg transition-colors ${selectedSeats.length === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-red-600 text-white hover:bg-red-700'
                }`}
            >
              Proceed to Pay ₹{totalAmount}
            </button>
          </div>
        </>
      ) : (
        // Booking Form
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Booking Details</h2>

          {/* Back to Seat Selection */}
            <div className="flex items-center mb-4">
              <button
                onClick={() => setShowBookingForm(false)} // ensures form is hidden
                className="flex items-center text-gray-600 hover:text-gray-800 font-medium"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Seat Selection
              </button>
            </div>

          {/* Booking Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Booking Summary</h2>

            {/* Selected Seats Table */}
            {selectedSeats.length > 0 ? (
              <div className="space-y-2">
                {selectedSeats.map((seat) => {
                  const row = seat.id.charAt(0);
                  let price = 0;
                  if (["A", "B", "C"].includes(row)) price = 150;
                  else if (["D", "E", "F", "G"].includes(row)) price = 250;
                  else if (["H", "I", "J"].includes(row)) price = 350;

                  return (
                    <div key={seat.id} className="flex justify-between bg-gray-50 rounded p-2">
                      <span className="font-medium">Seat {seat.id}</span>
                      <span className="font-semibold text-red-600">₹{price}</span>
                    </div>
                  );
                })}

                <div className="flex justify-between text-lg border-t pt-2 mt-2 font-bold">
                  <span>Total Amount:</span>
                  <span className="text-red-600">₹{totalAmount}</span>
                </div>
              </div>
            ) : (
              <p className="text-gray-600 text-center">No seats selected</p>
            )}
          </div>


          {/* User Information Form */}
          <form onSubmit={handleConfirmBooking} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                required
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                value={userPhone}
                onChange={(e) => {
                  // Allow only numbers and limit to 10 digits
                  const value = e.target.value.replace(/\D/g, ''); // Remove non-digit characters
                  if (value.length <= 10) setUserPhone(value);
                }}
                required
                placeholder="Enter your 10-digit phone number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                pattern="\d{10}" // HTML5 validation: exactly 10 digits
                title="Phone number must be 10 digits"
              />
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start space-x-3">
              <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-blue-800">
                Your ticket will be sent to the email address provided. Please ensure all details
                are correct before confirming.
              </p>
            </div>

            <div className="flex space-x-4 pt-4">
              <button
                type="button"
                onClick={() => setShowBookingForm(false)}
                className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-4 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Confirm Booking
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default SeatSelection;
