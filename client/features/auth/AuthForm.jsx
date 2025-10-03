import React, { useState } from 'react';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import Loader from '../../components/Loader';

const AuthForm = ({ mode = 'login', onSubmit, loading, error, success }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    otp: '',
    remember: false,
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const isRegister = mode === 'register';

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:to-gray-800 px-4 py-8 transition-all duration-300 ease-in-out relative">
      {loading && (
        <div className="absolute inset-0 bg-white/70 dark:bg-black/70 flex items-center justify-center z-50">
          <Loader type="spinner" />
        </div>
      )}

      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl w-full max-w-md p-6 md:p-8 border border-gray-200 dark:border-gray-700 hover:shadow-blue-200 dark:hover:shadow-purple-700 transition-shadow duration-300">
        {/* Header */}
        <h2 className="text-2xl font-bold text-center text-blue-600 dark:text-blue-400">
          {isRegister ? 'Create Account' : 'Welcome Back'}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-300 text-center mb-4">
          {isRegister ? 'Sign up to start tracking your expenses' : 'Log in to continue'}
        </p>

        {/* Toggle */}
        <p className="text-xs text-center mb-4">
          {isRegister ? 'Already have an account?' : 'New here?'}{' '}
          <span className="text-blue-500 hover:underline cursor-pointer" onClick={() => onSubmit(isRegister ? 'login' : 'register')}>
            {isRegister ? 'Login' : 'Register'}
          </span>
        </p>

        {/* Form Fields */}
        <form onSubmit={(e) => onSubmit(e, formData)} className="space-y-4">
          {isRegister && (
            <InputField
              label="Username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          )}

          <InputField
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />

          <InputField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
          />

          {isRegister && (
            <>
              <InputField
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
              />
              <InputField
                label="Phone Number (optional)"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+254..."
              />
              <InputField
                label="OTP (if enabled)"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                placeholder="Enter OTP"
              />
              <label className="flex items-center text-xs">
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                  className="accent-blue-500 mr-2"
                />
                I agree to the Terms & Privacy Policy
              </label>
            </>
          )}

          {!isRegister && (
            <label className="flex items-center text-xs">
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                className="accent-blue-500 mr-2"
              />
              Remember Me
            </label>
          )}

          {/* Error / Success Messages */}
          {error && (
            <div className="bg-red-100 text-red-800 rounded px-3 py-2 text-sm">{error}</div>
          )}
          {success && (
            <div className="bg-green-100 text-green-800 rounded px-3 py-2 text-sm">{success}</div>
          )}

          {/* Submit Button */}
          <Button type="submit" disabled={loading}>
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="animate-spin border-2 border-t-white rounded-full w-4 h-4" />
                Processing...
              </span>
            ) : isRegister ? 'Register' : 'Login'}
          </Button>
        </form>

        {/* Forgot Password */}
        {!isRegister && (
          <p className="text-xs text-blue-500 hover:underline text-center mt-2 cursor-pointer">
            Forgot Password?
          </p>
        )}

        {/* Social Login */}
        <div className="mt-4 flex justify-center space-x-4">
          {['Google', 'Facebook', 'Apple'].map((provider) => (
            <button
              key={provider}
              className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-3 py-2 rounded hover:scale-105 transition-transform text-xs"
            >
              {provider}
            </button>
          ))}
        </div>

        {/* Decorative Quote */}
        <p className="italic text-gray-400 text-center mt-4 text-xs">
          “Track your money, transform your life.”
        </p>
      </div>
    </div>
  );
};

export default AuthForm;
