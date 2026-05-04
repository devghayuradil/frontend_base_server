const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/v1';

export async function apiClient<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const url = `${BASE_URL}${endpoint}`;
    
    const defaultOptions: RequestInit = {
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        ...options,
    };

    try {
        const response = await fetch(url, defaultOptions);
        
        // Try to parse JSON response
        let data: any;
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            data = await response.json();
        } else {
            // Handle non-JSON response
            const text = await response.text();
            if (!response.ok) {
                throw new Error(text || `Server error: ${response.status}`);
            }
            data = text;
        }

        if (!response.ok) {
            // If data is an object and has a message, use it
            const errorMessage = (data && typeof data === 'object' && data.message) 
                ? data.message 
                : 'Something went wrong';
            throw new Error(errorMessage);
        }

        return data as T;
    } catch (error: any) {
        if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
            throw new Error('Unable to connect to the server. Please check if the backend is running.');
        }
        // Re-throw if it's already an Error with a message we want to keep
        throw error;
    }
}
