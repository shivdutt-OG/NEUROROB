import axios from 'axios';
import API_URL from '../config/api';

const apiClient = axios.create({
  baseURL: API_URL,
});

let isRefreshing = false;
let failedQueue = [];

const clearSession = () => {
  localStorage.removeItem('neurorob_token');
  localStorage.removeItem('neurorob_refresh_token');
  localStorage.removeItem('neurorob_user');
  localStorage.removeItem('auth-storage');
  localStorage.removeItem('neurorob-store');
  window.dispatchEvent(new Event('neurorob:logout'));
};

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  
  failedQueue = [];
};

apiClient.interceptors.request.use((config) => {
  try {
    // Strategy 1: standalone neurorob_token key (this is where your token actually lives)
    let token = localStorage.getItem('neurorob_token');

    // Strategy 2: fallback — check auth-storage Zustand store
    if (!token) {
      const authStore = localStorage.getItem('auth-storage');
      if (authStore) {
        token = JSON.parse(authStore)?.state?.token;
      }
    }

    // Strategy 3: fallback — check neurorob-store
    if (!token) {
      const mainStore = localStorage.getItem('neurorob-store');
      if (mainStore) {
        token = JSON.parse(mainStore)?.state?.token;
      }
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (e) {
    if (import.meta.env.DEV) console.error('[apiClient] Token read error:', e);
  }
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const url = originalRequest?.url ?? '';

    if (status === 401 && !url.includes('/auth/login') && !url.includes('/auth/refresh') && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise(function(resolve, reject) {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers['Authorization'] = 'Bearer ' + token;
          return apiClient(originalRequest);
        }).catch(err => {
          return Promise.reject(err);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem('neurorob_refresh_token');
      if (!refreshToken) {
        clearSession();
        window.location.href = '/';
        return Promise.reject(error);
      }

      try {
        // Direct axios call to avoid interceptor loops
        const { data } = await axios.post(`${API_URL}/auth/refresh`, { refresh_token: refreshToken });
        
        localStorage.setItem('neurorob_token', data.token);
        if (data.refresh_token) {
          localStorage.setItem('neurorob_refresh_token', data.refresh_token);
        }
        
        processQueue(null, data.token);
        
        originalRequest.headers['Authorization'] = 'Bearer ' + data.token;
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        
        clearSession();
        window.location.href = '/';
        
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // Only clear session on 401 from auth routes if it's an explicit failure (excluding login/register)
    if (status === 401 && url.includes('/auth/') && !url.includes('/auth/refresh') && !url.includes('/auth/login') && !url.includes('/auth/register')) {
      clearSession();
      window.location.href = '/';
    }

    return Promise.reject(error);
  }
);

export default apiClient;
