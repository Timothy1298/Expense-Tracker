import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from './AuthForm';
import authService from './authService';


const Login = ({ onAuthChange }) => {
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('login');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e, formData) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (!formData.email || !formData.password) {
        throw new Error('Email and password are required');
      }
      // Call backend login and store token
      const result = await authService.login({ email: formData.email, password: formData.password });
      if (result.token) {
        setSuccess('Login successful! Redirecting...');
        if (onAuthChange) onAuthChange();
        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      } else {
        throw new Error('Login failed: No token received');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (mode === 'register') {
      navigate('/register');
    }
  }, [mode, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200 dark:from-gray-900 dark:to-gray-800 px-4 py-8 transition-all duration-300 ease-in-out">
      <AuthForm
        mode="login"
        onSubmit={(e, data) => (typeof e === 'string' ? setMode(e) : handleSubmit(e, data))}
        loading={loading}
        error={error}
        success={success}
      />
    </div>
  );
};

export default Login;
