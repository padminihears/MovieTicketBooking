export interface Movie {
    id: string;
    title: string;
    description: string;
    durationMinutes: number;
    language: string;
    genre: string;
    releaseDate: string;
}

export interface User {
    id: string;
    email: string;
    role: 'CUSTOMER' | 'PARTNER' | 'ADMIN';
    token?: string;
}

export interface Theatre {
    id: string;
    name: string;
    address: string;
    cityId: number;
}
