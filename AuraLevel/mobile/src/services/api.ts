import axios from 'axios';
import { useAuthStore } from '../store/authStore';
import { Platform } from 'react-native';

// Use localhost for iOS simulator, 10.0.2.2 for Android emulator
// Update this if running on a real device
const API_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000' : 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const accessToken = useAuthStore.getState().accessToken;
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: Add response interceptor to handle token refresh if 401 occurs
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // If we want to automatically refresh, logic goes here
    if (error.response?.status === 401) {
      // useAuthStore.getState().clearAuth(); // Log out on auth failure
    }
    return Promise.reject(error);
  }
);
