import { loginUser, registerUser, verifyOtp } from '../../services/api';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/auth';

const authService = {
  // Register user
  register: async (userData) => {
    try {
      // Optionally use centralized API call
      // const response = await registerUser(userData);
      const response = await axios.post(`${API_BASE_URL}/register`, userData);
      if (response.data?.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Registration failed');
    }
  },

  // Login user
  login: async (credentials) => {
    try {
      // Optionally use centralized API call
      // const response = await loginUser(credentials);
      const response = await axios.post(`${API_BASE_URL}/login`, credentials);
      if (response.data?.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  },

  // Social login (optional)
  socialLogin: async (providerToken, provider) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/social-login`, {
        token: providerToken,
        provider,
      });
      if (response.data?.token) {
        localStorage.setItem('authToken', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Social login failed');
    }
  },

  // OTP verification (optional)
  verifyOtp: async (email, otp) => {
    try {
      // Optionally use centralized API call
      // const response = await verifyOtp({ email, otp });
      const response = await axios.post(`${API_BASE_URL}/verify-otp`, { email, otp });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'OTP verification failed');
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('authToken');
  },

  // Get current token
  getToken: () => {
    return localStorage.getItem('authToken');
  },
};

export default authService;
