import axios from 'axios';
import authService from '../features/auth/authService';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = authService.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const loginUser = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);
export const verifyOtp = (data) => API.post('/auth/verify-otp', data);

// Expense endpoints (coming soon)
export const fetchExpenses = () => API.get('/expenses');
export const addExpense = (data) => API.post('/transactions', data);

// More endpoints can be added here
