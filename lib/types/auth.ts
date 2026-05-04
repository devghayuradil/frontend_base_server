export interface User {
    _id: string;
    name: string;
    email: string;
    phoneNumber?: {
        countryCode: string;
        isoCode: string;
        internationalNumber: string;
    };
    role: string;
    accountConfimation: {
        status: boolean;
    };
    lastLoginAt: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    data: {
        user: User;
        accessToken: string;
        refreshToken: string;
    };
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}
