# Database Schema Design

This document outlines the relational database schema for the XYZ Movie Booking Platform.

## ER Diagram Entities

### 1. User Management
*   **users**
    *   `id` (UUID, PK)
    *   `email` (VARCHAR, Unique)
    *   `password_hash` (VARCHAR)
    *   `role` (ENUM: 'CUSTOMER', 'PARTNER', 'ADMIN')
    *   `created_at` (TIMESTAMP)

### 2. Theatre Catalog (B2B)
*   **cities**
    *   `id` (INT, PK)
    *   `name` (VARCHAR)
    *   `state` (VARCHAR)

*   **theatres**
    *   `id` (UUID, PK)
    *   `name` (VARCHAR)
    *   `partner_id` (UUID, FK -> users.id)
    *   `city_id` (INT, FK -> cities.id)
    *   `address` (TEXT)
    *   `is_active` (BOOLEAN)

*   **screens**
    *   `id` (UUID, PK)
    *   `theatre_id` (UUID, FK -> theatres.id)
    *   `name` (VARCHAR) (e.g., "Screen 1", "IMAX Screen")
    *   `total_seats` (INT)

*   **seats**
    *   `id` (UUID, PK)
    *   `screen_id` (UUID, FK -> screens.id)
    *   `row_code` (VARCHAR) (e.g., "A", "B")
    *   `seat_number` (INT)
    *   `type` (ENUM: 'REGULAR', 'PREMIUM', 'RECLINER')

### 3. Movie Catalog (B2C Browsing)
*   **movies**
    *   `id` (UUID, PK)
    *   `title` (VARCHAR)
    *   `description` (TEXT)
    *   `duration_minutes` (INT)
    *   `language` (VARCHAR)
    *   `genre` (VARCHAR)
    *   `release_date` (DATE)

*   **shows**
    *   `id` (UUID, PK)
    *   `movie_id` (UUID, FK -> movies.id)
    *   `screen_id` (UUID, FK -> screens.id)
    *   `start_time` (TIMESTAMP)
    *   `end_time` (TIMESTAMP)

### 4. Booking System (Transactional)
*   **bookings**
    *   `id` (UUID, PK)
    *   `user_id` (UUID, FK -> users.id)
    *   `show_id` (UUID, FK -> shows.id)
    *   `total_amount` (DECIMAL)
    *   `status` (ENUM: 'PENDING', 'CONFIRMED', 'CANCELLED')
    *   `created_at` (TIMESTAMP)

*   **booking_seats**
    *   `id` (UUID, PK)
    *   `booking_id` (UUID, FK -> bookings.id)
    *   `seat_id` (UUID, FK -> seats.id)
    *   `price` (DECIMAL)

*   **show_seat_status** (Optional optimization for quick lookup)
    *   `show_id` (UUID)
    *   `seat_id` (UUID)
    *   `status` (ENUM: 'AVAILABLE', 'LOCKED', 'BOOKED')
    *   **(Composite PK: show_id, seat_id)**

## Indexes
1.  `IDX_THEATRE_CITY`: On `theatres(city_id)` for quick filtering by location.
2.  `IDX_SHOW_MOVIE`: On `shows(movie_id)` for movie schedule lookups.
3.  `IDX_SHOW_DATE_CITY`: specific filtered queries.
