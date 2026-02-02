# API Contract

This document defines the REST API endpoints for the XYZ Platform. All responses utilize JSON.

## Base URL
`/api/v1`

## 1. Authentication
*   **POST** `/auth/register`: Register as Customer or Partner.
*   **POST** `/auth/login`: Authenticate and receive JWT.

## 2. Theatre Management (B2B)
*   **POST** `/partners/theatres`: Onboard a new theatre.
    *   *Payload*: `{ "name": "PVR Icon", "cityId": 1, "address": "..." }`
*   **POST** `/partners/theatres/{theatreId}/screens`: Add a screen layout.
*   **POST** `/partners/shows`: Create a show for a movie on a screen.

## 3. Movie Discovery (B2C)
*   **GET** `/movies`: List movies with filters (city, language, genre).
    *   *Query Params*: `?city=Bangalore&lang=English`
*   **GET** `/movies/{movieId}`: Get details.
*   **GET** `/theatres`: Find theatres in a city.

## 4. Booking Flow (B2C)
*   **GET** `/shows/{showId}/seats`: Get seat layout and availability.
    *   *Response*: List of seats with status (AVAILABLE, BOOKED, LOCKED).
*   **POST** `/bookings/lock`: Temporarily lock seats (prevents race conditions).
    *   *Payload*: `{ "showId": "uuid", "seatIds": ["uuid1", "uuid2"] }`
    *   *TTL*: 5-10 minutes.
*   **POST** `/bookings/confirm`: Finalize booking after payment.
    *   *Payload*: `{ "lockId": "uuid", "paymentToken": "..." }`

## Error Handling
Standard HTTP Codes:
*   `200 OK`: Success.
*   `400 Bad Request`: Validation error.
*   `401 Unauthorized`: Invalid/Missing Token.
*   `403 Forbidden`: Access denied (e.g., Customer trying to add Theatre).
*   `409 Conflict`: Seat already booked (Optimistic Locking failure).
