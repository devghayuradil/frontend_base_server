import { apiClient } from '../api-client';
import { AuthResponse, ApiResponse, User } from '../types/auth';

export const authService = {
    async login(payload: any): Promise<AuthResponse> {
        return apiClient<AuthResponse>('/login', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    },

    async register(payload: any): Promise<ApiResponse<any>> {
        return apiClient<ApiResponse<any>>('/register', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    },

    async logout(): Promise<ApiResponse<null>> {
        return apiClient<ApiResponse<null>>('/logout', {
            method: 'PUT',
        });
    },

    async getMe(): Promise<ApiResponse<User>> {
        return apiClient<ApiResponse<User>>('/user/me', {
            method: 'GET',
        });
    },

    async verifyOTP(payload: { email: string; code: string }): Promise<AuthResponse> {
        return apiClient<AuthResponse>('/verify-otp', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    },
};
