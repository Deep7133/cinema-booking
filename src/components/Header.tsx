/**
 * Header Component
 *
 * Navigation bar displayed at the top of every page.
 * Contains:
 * - Logo/Brand name
 * - Home button
 * - My Bookings button with booking count badge
 *
 * Props:
 * - onHomeClick: Function to navigate to home page
 * - onBookingsClick: Function to navigate to bookings page
 * - bookingsCount: Number of bookings to display in badge
 */

import { Film, Ticket } from 'lucide-react';

interface HeaderProps {
  onHomeClick: () => void;
  onBookingsClick: () => void;
  bookingsCount: number;
}

function Header({ onHomeClick, onBookingsClick, bookingsCount }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Brand Name - Click to go home */}
          <button
            onClick={onHomeClick}
            className="flex items-center space-x-2 hover:opacity-90 transition-opacity"
          >
            <Film className="w-8 h-8" />
            <span className="text-2xl font-bold">CineBook</span>
          </button>

          {/* Navigation Buttons */}
          <div className="flex items-center space-x-4">
            {/* Home Button */}
            <button
              onClick={onHomeClick}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors font-medium"
            >
              Home
            </button>

            {/* My Bookings Button with Badge */}
            <button
              onClick={onBookingsClick}
              className="relative px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors font-medium flex items-center space-x-2"
            >
              <Ticket className="w-5 h-5" />
              <span>My Bookings</span>

              {/* Badge showing number of bookings */}
              {bookingsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-700 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {bookingsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
