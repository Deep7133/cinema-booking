/**
 * TypeScript Type Definitions for Cinema Booking System
 *
 * This file contains all the type definitions used throughout the application.
 * Modify these types if you need to add/remove fields from your data structures.
 */

/**
 * Movie Type
 * Represents a movie in the cinema
 */
export interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string;
  duration: number; // in minutes
  rating: string; // e.g., "U", "U/A", "A"
  language: string;
  releaseDate: string;
  posterUrl: string;
}

/**
 * Theater Type
 * Represents a cinema theater/location
 */
export interface Theater {
  id: string;
  name: string;
  location: string;
  city: string;
}

/**
 * Show Type
 * Represents a movie screening/show at a specific time and theater
 */
export interface Show {
  id: string;
  movieId: string;
  theaterId: string;
  theaterName: string;
  theaterLocation: string;
  showTime: string; // ISO datetime string
  price: number;
  totalSeats: number;
  availableSeats: number;
}

/**
 * Seat Type
 * Represents a seat in the theater
 */
export interface Seat {
  id: string; // e.g., "A1", "B5"
  row: string; // e.g., "A", "B", "C"
  number: number; // seat number in row
  isBooked: boolean; // whether seat is already booked
  isSelected: boolean; // whether user has selected this seat
}

/**
 * Booking Type
 * Represents a completed ticket booking
 */
export interface Booking {
  id: string;
  movieTitle: string;
  theaterName: string;
  theaterLocation: string;
  showTime: string;
  seats: string[]; // array of seat IDs like ["A1", "A2"]
  totalAmount: number;
  userName: string;
  userEmail: string;
  userPhone: string;
  bookingTime: string; // ISO datetime string
}
