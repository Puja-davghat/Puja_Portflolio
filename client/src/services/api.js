import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Event listeners for server wake status
const serverListeners = new Set();
export const subscribeServerWake = (callback) => {
  serverListeners.add(callback);
  return () => serverListeners.delete(callback);
};

const notifyServerStatus = (isWaking) => {
  serverListeners.forEach((cb) => cb(isWaking));
};

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('puja_admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Set a timer to notify if server is cold / waking up (> 2.5s)
    config._wakeTimer = setTimeout(() => {
      notifyServerStatus(true);
    }, 2500);

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    if (response.config._wakeTimer) {
      clearTimeout(response.config._wakeTimer);
    }
    notifyServerStatus(false);
    return response.data;
  },
  (error) => {
    if (error.config && error.config._wakeTimer) {
      clearTimeout(error.config._wakeTimer);
    }
    notifyServerStatus(false);
    return Promise.reject(error.response?.data || error);
  }
);

export default api;
