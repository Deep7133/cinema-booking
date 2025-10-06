/**
 * MyBookings Component
 *
 * Displays all bookings made by the user.
 * Features:
 * - List of all bookings with details
 * - Booking ID, movie name, theater, show time
 * - Seat numbers and total amount
 * - Empty state when no bookings exist
 *
 * Props:
 * - bookings: Array of all user bookings
 * - onBack: Callback to go back to movies list
 *
 * CUSTOMIZATION:
 * - Modify booking card layout
 * - Add filters or search functionality
 * - Add cancel booking feature
 */

import { ArrowLeft, Calendar, MapPin, Ticket, CreditCard } from 'lucide-react';
import { Booking } from '../types';

interface MyBookingsProps {
  bookings: Booking[];
  onBack: () => void;
  onCancelBooking: (id: string) => void
}

function MyBookings({ bookings, onBack, onCancelBooking}: MyBookingsProps) {
  /**
   * Format date and time from ISO string
   */
  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);
    return {
      date: date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      time: date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      })
    };
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back to Movies</span>
      </button>

      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">My Bookings</h1>
        <p className="text-gray-600">
          {bookings.length === 0
            ? 'You have no bookings yet'
            : `You have ${bookings.length} booking${bookings.length > 1 ? 's' : ''}`}
        </p>
      </div>

      {/* Bookings List */}
      {bookings.length > 0 ? (
        <div className="space-y-6">
          {bookings.map((booking) => {
            const showDateTime = formatDateTime(booking.showTime);
            const bookingDateTime = formatDateTime(booking.bookingTime);

            return (
              <div
                key={booking.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6 space-y-4">
                  {/* Header with Movie Title and Booking ID */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{booking.movieTitle}</h3>
                      <p className="text-sm text-gray-500 mt-1">Booking ID: {booking.id}</p>
                    </div>
                    <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold text-sm">
                      Confirmed
                    </div>
                  </div>

                  {/* Booking Details Grid */}
                  <div className="grid md:grid-cols-2 gap-4 pt-4 border-t">
                    {/* Theater Info */}
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-800">{booking.theaterName}</p>
                        <p className="text-sm text-gray-600">{booking.theaterLocation}</p>
                      </div>
                    </div>

                    {/* Show Date & Time */}
                    <div className="flex items-start space-x-3">
                      <Calendar className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-800">{showDateTime.date}</p>
                        <p className="text-sm text-gray-600">{showDateTime.time}</p>
                      </div>
                    </div>

                    {/* Seats */}
                    <div className="flex items-start space-x-3">
                      <Ticket className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-800">
                          {booking.seats.length} Ticket{booking.seats.length > 1 ? 's' : ''}
                        </p>
                        <p className="text-sm text-gray-600">Seats: {booking.seats.join(', ')}</p>
                      </div>
                    </div>

                    {/* Total Amount */}
                    <div className="flex items-start space-x-3">
                      <CreditCard className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-800">Total Paid</p>
                        <p className="text-sm text-gray-600">₹{booking.totalAmount}</p>
                      </div>
                    </div>
                  </div>

                  {/* User Details */}
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <h4 className="font-semibold text-gray-800 text-sm">Contact Information</h4>
                    <div className="grid md:grid-cols-3 gap-2 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Name:</span> {booking.userName}
                      </div>
                      <div>
                        <span className="font-medium">Email:</span> {booking.userEmail}
                      </div>
                      <div>
                        <span className="font-medium">Phone:</span> {booking.userPhone}
                      </div>
                    </div>
                  </div>

                  {/* Booking Time */}
                  <div className="text-xs text-gray-500 text-right">
                    Booked on {bookingDateTime.date} at {bookingDateTime.time}
                  </div>
                </div>

                {/* Action Buttons - You can add more actions here */}
                <div className="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
                  <button
                    className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors"
                  >
                    Download Ticket
                  </button>

                  <button
                    className="px-4 py-2 text-red-600 hover:text-red-700 font-medium transition-colors"
                    onClick={() => {
                      const confirmCancel = window.confirm(
                        "Are you sure you want to cancel this booking? Refund is not available."
                      );

                      if (confirmCancel) {
                        alert("Booking cancelled successfully.");
                        onCancelBooking(booking.id); // ✅ this line triggers parent update
                      }
                    }}
                  >
                    Cancel Booking
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        // Empty State
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Ticket className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">No Bookings Yet</h3>
          <p className="text-gray-600 mb-6">
            Start by booking your favorite movies and your tickets will appear here.
          </p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Browse Movies
          </button>
        </div>
      )}
    </div>
  );
}

export default MyBookings;
