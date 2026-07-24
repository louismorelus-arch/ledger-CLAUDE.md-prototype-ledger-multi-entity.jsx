import axios from 'axios';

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

export const entityService = {
  async getAll() {
    const response = await apiClient.get('/entities');
    return response.data;
  },

  async getById(id: string) {
    const response = await apiClient.get(`/entities/${id}`);
    return response.data;
  },

  async create(data: any) {
    const response = await apiClient.post('/entities', data);
    return response.data;
  },

  async update(id: string, data: any) {
    const response = await apiClient.put(`/entities/${id}`, data);
    return response.data;
  },
};
