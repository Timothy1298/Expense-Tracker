import React, { useState } from 'react';
import AuthForm from './AuthForm';
import authService from './authService';

const Register = ({ onAuthChange }) => {
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('register');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e, formData) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (!formData.email || !formData.password || !formData.confirmPassword || !formData.username) {
        throw new Error('All required fields must be filled');
      }
      if (formData.password !== formData.confirmPassword) {
        throw new Error('Passwords do not match');
      }
      if (!formData.terms) {
        throw new Error('You must agree to the Terms & Privacy Policy');
      }
      // Call backend registration
      const result = await authService.register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
      });
      if (result.token) {
        setSuccess('Account created successfully! Redirecting...');
        if (onAuthChange) onAuthChange();
        setTimeout(() => {
          window.location.href = '/login';
        }, 1000);
      } else {
        throw new Error('Registration failed: No token received');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (mode === 'login') {
    window.location.href = '/login';
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 to-yellow-200 dark:from-gray-900 dark:to-gray-800 px-4 py-8 transition-all duration-300 ease-in-out">
      <AuthForm
        mode="register"
        onSubmit={(e, data) => (typeof e === 'string' ? setMode(e) : handleSubmit(e, data))}
        loading={loading}
        error={error}
        success={success}
      />
    </div>
  );
};

export default Register;
