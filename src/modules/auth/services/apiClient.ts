import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL_AUTH } from '@/redux/services/ApiPath';
import { toast } from '@/components/ui/use-toast';

/**
 * API Client with automatic token refresh
 * Handles token expiration and automatically refreshes tokens
 */

// Flag to prevent multiple simultaneous refresh calls
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (error?: any) => void;
}> = [];

/**
 * Process queued requests after token refresh
 */
const processQueue = (error: any = null, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  
  failedQueue = [];
};

/**
 * Call logout API to invalidate refresh token on server
 * This clears the refresh token cookie on server side
 */
const callLogoutAPI = async (): Promise<void> => {
  try {
    // Get refresh token from localStorage if available
    const refreshTokenFromStorage = localStorage.getItem('rtf_refresh_token');
    
    // Prepare request body
    const requestBody: { refreshToken?: string } = {};
    if (refreshTokenFromStorage) {
      requestBody.refreshToken = refreshTokenFromStorage;
    }

    // Call logout endpoint to invalidate refresh token on server
    // Use axios directly (not apiClient) to avoid interceptor
    await axios.post(
      `${API_BASE_URL_AUTH}/auth/logout`,
      Object.keys(requestBody).length > 0 ? requestBody : {},
      {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true, // Send httpOnly cookie so server can clear it
      }
    );
  } catch (error) {
    // Ignore logout API errors - we'll still clear localStorage
    // console.warn('Logout API call failed:', error);
    throw error; // Re-throw so caller knows it failed
  }
};

/**
 * Refresh access token using refresh token
 * According to API docs: refresh token can be sent via:
 * 1. Cookie: rtf_refresh_token (httpOnly) - sent automatically with withCredentials: true
 * 2. Request body: refreshToken field - if not in cookie
 */
const refreshAccessToken = async (): Promise<string> => {
  try {
    // Get refresh token from localStorage (if server sends it in response body)
    // Note: httpOnly cookies cannot be read via JavaScript, but will be sent automatically
    const refreshTokenFromStorage = localStorage.getItem('rtf_refresh_token');
    
    // Prepare request body
    // If refreshToken is in localStorage, send it in body
    // If it's only in httpOnly cookie, browser will send it automatically via withCredentials
    const requestBody: { refreshToken?: string } = {};
    if (refreshTokenFromStorage) {
      requestBody.refreshToken = refreshTokenFromStorage;
    }

    // Call refresh endpoint
    // withCredentials: true ensures httpOnly cookies (rtf_refresh_token) are sent automatically
    const response = await axios.post(
      `${API_BASE_URL_AUTH}/auth/refresh`,
      Object.keys(requestBody).length > 0 ? requestBody : {}, // Send empty object if no refreshToken in localStorage
      {
        // Don't use the interceptor for refresh call to avoid infinite loop
        // Don't add Authorization header as this is a public endpoint
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true, // CRITICAL: Include httpOnly cookies (rtf_refresh_token)
      }
    );

    const { accessToken } = response.data?.data || {};
    
    if (!accessToken) {
      throw new Error('Failed to refresh token: No access token in response');
    }

    // Update access token in localStorage
    localStorage.setItem('rtf_token', accessToken);

    return accessToken;
  } catch (error: any) {
    console.error('Token refresh failed:', error);
    
    // If refresh fails, clear tokens and redirect to login
    localStorage.removeItem('rtf_token');
    localStorage.removeItem('rtf_user');
    localStorage.removeItem('rtf_refresh_token');
    
    // Clear refresh token cookie if exists (though httpOnly cookies can't be cleared via JS)
    document.cookie = 'rtf_refresh_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    
    throw error;
  }
};

/**
 * Create axios instance with interceptors
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL_AUTH,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Include cookies in requests (for httpOnly refresh token)
});

/**
 * Request Interceptor
 * Adds Authorization header to all requests
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('rtf_token');
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Handles token expiration and automatic refresh
 */
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Check error type
    const errorData = error.response?.data as any;
    const errorCode = errorData?.error?.code;
    const statusCode = error.response?.status;
    
    // Check if error is due to invalid token
    const isTokenInvalid = 
      statusCode === 401 &&
      errorCode === 'TOKEN_INVALID';

    // Handle TOKEN_INVALID - call logout API first, then clear localStorage
    // Cookies will be cleared by server via logout API
    if (isTokenInvalid) {
      // Call logout API to invalidate refresh token on server (clears cookies server-side)
      callLogoutAPI()
        .then(() => {
          // After logout API succeeds, clear all localStorage
          localStorage.clear();
          
          // Show toast notification
          toast({
            variant: 'destructive',
            title: 'Invalid Token',
            description: 'Your session is invalid. Please login again.',
          });
          
          // Redirect to home page
          if (window.location.pathname !== '/') {
            window.location.href = '/';
          }
        })
        .catch((err) => {
          // Even if logout API fails, clear localStorage and redirect
          console.warn('Logout API failed, clearing localStorage anyway:', err);
          localStorage.clear();
          
          toast({
            variant: 'destructive',
            title: 'Invalid Token',
            description: 'Your session is invalid. Please login again.',
          });
          
          if (window.location.pathname !== '/') {
            window.location.href = '/';
          }
        });
      
      return Promise.reject(error);
    }

    // Check if error is due to token expiration - check status 401 and error code TOKEN_EXPIRED
    const isTokenExpired = 
      statusCode === 401 &&
      errorCode === 'TOKEN_EXPIRED';

    // If token expired and request hasn't been retried
    if (isTokenExpired && originalRequest && !originalRequest._retry) {
      // If already refreshing, queue this request
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return apiClient(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      // Mark request as retried
      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Refresh the token
        const newToken = await refreshAccessToken();
        
        // Process queued requests
        processQueue(null, newToken);
        isRefreshing = false;

        // Retry original request with new token
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
        }
        
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Refresh failed, reject all queued requests
        processQueue(refreshError, null);
        isRefreshing = false;

        // Redirect to login or handle error
        if (window.location.pathname !== '/signin') {
          window.location.href = '/signin';
        }

        return Promise.reject(refreshError);
      }
    }

    // For other errors, just reject
    return Promise.reject(error);
  }
);

export default apiClient;

