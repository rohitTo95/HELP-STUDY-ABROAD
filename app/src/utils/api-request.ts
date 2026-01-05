import axios, { AxiosRequestConfig, AxiosError } from 'axios';

interface RequestConfig {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    headers?: Record<string, string>;
    body?: any;
    params?: Record<string, string>;
    timeout?: number;
}

interface ApiResponse<T = any> {
    data: T;
    status: number;
    statusText: string;
}

class ApiRequestError extends Error {
    constructor(
        message: string,
        public status?: number,
        public statusText?: string
    ) {
        super(message);
        this.name = 'ApiRequestError';
    }
}

/**
 * Axios instance with interceptor to automatically attach token to all requests.
 * The token is retrieved from Zustand auth store on each request to ensure
 * it's always up-to-date and cleared on logout.
 */
const axiosInstance = axios.create();

// Request interceptor to attach token
axiosInstance.interceptors.request.use(
    (config) => {
        // Dynamically get token from Zustand store to handle logout/token updates
        try {
            // We import here to avoid circular dependencies
            const { useAuthStore } = require('../store/useAuthStore');
            const token = useAuthStore.getState().token;
            
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            // Store not available yet, continue without token
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export async function apiRequest<T = any>(
    url: string,
    config: RequestConfig = {}
): Promise<ApiResponse<T>> {
    const {
        method = 'GET',
        headers = {},
        body,
        params,
        timeout = 30000,
    } = config;

    const axiosConfig: AxiosRequestConfig = {
        url,
        method,
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
        data: body,
        params,
        timeout,
    };

    try {
        const response = await axiosInstance(axiosConfig);

        return {
            data: response.data,
            status: response.status,
            statusText: response.statusText,
        };
    } catch (error) {
        if (axios.isAxiosError(error)) {
            const axiosError = error as AxiosError;
            
            if (axiosError.code === 'ECONNABORTED') {
                throw new ApiRequestError('Request timeout');
            }

            throw new ApiRequestError(
                axiosError.message,
                axiosError.response?.status,
                axiosError.response?.statusText
            );
        }

        if (error instanceof Error) {
            throw new ApiRequestError(error.message);
        }

        throw new ApiRequestError('An unknown error occurred');
    }
}

// Convenience methods
export const get = <T = any>(url: string, config?: Omit<RequestConfig, 'method' | 'body'>) =>
    apiRequest<T>(url, { ...config, method: 'GET' });

export const post = <T = any>(url: string, body?: any, config?: Omit<RequestConfig, 'method' | 'body'>) =>
    apiRequest<T>(url, { ...config, body, method: 'POST' });

export const put = <T = any>(url: string, body?: any, config?: Omit<RequestConfig, 'method' | 'body'>) =>
    apiRequest<T>(url, { ...config, body, method: 'PUT' });

export const del = <T = any>(url: string, config?: Omit<RequestConfig, 'method' | 'body'>) =>
    apiRequest<T>(url, { ...config, method: 'DELETE' });
