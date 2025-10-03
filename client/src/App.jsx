import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from '../features/auth/Login'
import Register from '../features/auth/Register';
import Dashboard from '../features/dashboard/Dashboard'
import Expenses from '../features/expenses/Expenses';
import Transactions from '../features/transactions/Transactions';
import Budgets from '../features/budgets/Budgets';
import Categories from '../features/categories/Categories';
import Reports from '../features/reports/Reports';
import Goals from '../features/goals/Goals';
import MonthlySummary from '../features/dashboard/MonthlySummary';
import YearlyOverview from '../features/dashboard/YearlyOverview';
import CustomTags from '../features/tags/CustomTags';
import ArchivedTransactions from '../features/transactions/ArchivedTransactions';
import Settings from '../features/settings/Settings';
import Profile from '../features/profile/Profile';
import authService from '../features/auth/authService';
import React, { useState, useEffect } from 'react';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!authService.getToken());

  useEffect(() => {
    const handleStorage = () => {
      setIsAuthenticated(!!authService.getToken());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Listen for login/logout events from child components
  const handleAuthChange = () => {
    setIsAuthenticated(!!authService.getToken());
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} />} />
        <Route path="/login" element={<Login onAuthChange={handleAuthChange} />} />
        <Route path="/register" element={<Register onAuthChange={handleAuthChange} />} />
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/transactions" element={isAuthenticated ? <Transactions /> : <Navigate to="/login" />} />
          <Route path="/expenses" element={isAuthenticated ? <Expenses /> : <Navigate to="/login" />} />
        <Route path="/budgets" element={isAuthenticated ? <Budgets /> : <Navigate to="/login" />} />
        <Route path="/categories" element={isAuthenticated ? <Categories /> : <Navigate to="/login" />} />
        <Route path="/reports" element={isAuthenticated ? <Reports /> : <Navigate to="/login" />} />
        <Route path="/goals" element={isAuthenticated ? <Goals /> : <Navigate to="/login" />} />
        <Route path="/monthly-summary" element={isAuthenticated ? <MonthlySummary /> : <Navigate to="/login" />} />
        <Route path="/yearly-overview" element={isAuthenticated ? <YearlyOverview /> : <Navigate to="/login" />} />
        <Route path="/tags" element={isAuthenticated ? <CustomTags /> : <Navigate to="/login" />} />
        <Route path="/archived" element={isAuthenticated ? <ArchivedTransactions /> : <Navigate to="/login" />} />
        <Route path="/settings" element={isAuthenticated ? <Settings /> : <Navigate to="/login" />} />
        <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;
