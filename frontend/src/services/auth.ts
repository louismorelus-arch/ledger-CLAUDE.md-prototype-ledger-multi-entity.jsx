import axios from 'axios';
import { store } from '@/store';
import { setAuth } from '@/store/slices/authSlice';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const apiClient = axios.create({
  baseURL: API_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  async register(data: any) {
    const response = await apiClient.post('/auth/register', data);
    return response.data;
  },

  async login(data: any) {
    const response = await apiClient.post('/auth/login', data);
    store.dispatch(setAuth(response.data));
    return response.data;
  },
};
