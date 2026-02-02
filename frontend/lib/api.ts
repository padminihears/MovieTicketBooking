const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

async function handleResponse(response: Response) {
    if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'An unknown error occurred' }));
        throw new Error(error.error || `HTTP error! status: ${response.status}`);
    }
    return response.json();
}

export const api = {
    // Auth
    register: (data: any) =>
        fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            cache: 'no-store',
        }).then(handleResponse),

    login: (data: any) =>
        fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            cache: 'no-store',
        }).then(handleResponse),

    // Movies
    getMovies: () =>
        fetch(`${API_BASE_URL}/movies`, { cache: 'no-store' }).then(handleResponse),

    getMovie: (id: string) =>
        fetch(`${API_BASE_URL}/movies/${id}`, { cache: 'no-store' }).then(handleResponse),

    // Theatres
    getTheatres: (cityId?: number) => {
        const url = cityId
            ? `${API_BASE_URL}/partners/theatres?cityId=${cityId}`
            : `${API_BASE_URL}/partners/theatres`;
        return fetch(url, { cache: 'no-store' }).then(handleResponse);
    },

    getCities: () =>
        fetch(`${API_BASE_URL}/partners/theatres/cities`, { cache: 'no-store' }).then(handleResponse),

    // Shows
    getShows: () =>
        fetch(`${API_BASE_URL}/shows`, { cache: 'no-store' }).then(handleResponse),

    getShowsByTheatre: (theatreId: string) =>
        fetch(`${API_BASE_URL}/shows/theatre/${theatreId}`, { cache: 'no-store' }).then(handleResponse),

    // Bookings
    lockSeats: (data: any) =>
        fetch(`${API_BASE_URL}/bookings/lock`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            cache: 'no-store',
        }).then(handleResponse),

    confirmBooking: (id: string) =>
        fetch(`${API_BASE_URL}/bookings/${id}/confirm`, {
            method: 'POST',
            cache: 'no-store',
        }).then(handleResponse),

    // Seats
    getAvailableSeats: (showId: string) =>
        fetch(`${API_BASE_URL}/bookings/seats/${showId}`, { cache: 'no-store' }).then(handleResponse),
};
