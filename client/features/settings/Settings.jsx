import React, { useState, useEffect } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Loader from '../../components/Loader';
import {
  UserCircleIcon,
  LockClosedIcon,
  GlobeAltIcon,
  BellIcon,
  SunIcon,
  MoonIcon,
  EyeIcon,
  EyeOffIcon,
  CreditCardIcon,
  LinkIcon,
} from '@heroicons/react/outline';

const Settings = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [loading, setLoading] = useState(false);

  // User Profile State
  const [profileForm, setProfileForm] = useState({ name: 'John Doe', email: 'john.doe@example.com' });

  // Password Change State
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  useEffect(() => {
    // Check local storage for theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      console.log('Profile updated:', profileForm);
      alert('Profile updated successfully!');
      setLoading(false);
    }, 1500);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert("New passwords don't match!");
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      console.log('Password changed.');
      alert('Password changed successfully!');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setLoading(false);
    }, 1500);
  };

  const handleDeactivateAccount = () => {
    if (window.confirm('Are you sure you want to deactivate your account? This action cannot be undone.')) {
      setLoading(true);
      setTimeout(() => {
        alert('Account deactivated.');
        // Redirect or handle logout
        setLoading(false);
      }, 2000);
    }
  };

  return (
    <div className={`relative min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'} transition-all duration-300 ease-in-out`}>
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-40">
        <Header onLogout={() => console.log('Logout')} />
      </div>

      {/* Sidebar */}
      <div
        className="fixed left-0 z-30 bg-gray-900 text-white shadow-lg transition-all duration-300 ease-in-out"
        style={{ top: '4rem', bottom: '4rem', width: '16rem', overflowY: 'auto' }}
      >
        <Sidebar className="h-full" />
      </div>

      {/* Main Content */}
      <main
        className="transition-all duration-300 ease-in-out"
        style={{ marginLeft: '16rem', marginTop: '4rem', marginBottom: '4rem', minHeight: 'calc(100vh - 8rem)' }}
      >
        <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-in">
          <h2 className="col-span-full text-2xl font-bold text-gray-800 dark:text-white mb-2">Settings</h2>

          {loading && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50">
              <Loader />
            </div>
          )}

          {/* Profile & Account Management */}
          <Card className="col-span-full md:col-span-1">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <UserCircleIcon className="w-5 h-5" /> Profile & Account
            </h3>
            <form onSubmit={handleProfileUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
                />
              </div>
              <Button type="submit" variant="primary" className="w-full">Update Profile</Button>
            </form>
            <div className="mt-6 border-t pt-4 dark:border-gray-700">
              <Button onClick={handleDeactivateAccount} variant="danger" className="w-full">Deactivate Account</Button>
            </div>
          </Card>

          {/* Password Management */}
          <Card className="col-span-full md:col-span-1">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <LockClosedIcon className="w-5 h-5" /> Password Management
            </h3>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Current Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5"
                  >
                    {showPassword ? <EyeOffIcon className="h-5 w-5 text-gray-500" /> : <EyeIcon className="h-5 w-5 text-gray-500" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">New Password</label>
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Confirm Password</label>
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white"
                />
              </div>
              <Button type="submit" variant="primary" className="w-full">Change Password</Button>
            </form>
          </Card>

          {/* Security & Privacy */}
          <Card className="col-span-full md:col-span-1">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <LockClosedIcon className="w-5 h-5" /> Security & Privacy
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                <span className="font-semibold text-gray-700 dark:text-gray-300">Two-Factor Authentication (2FA)</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{twoFactorEnabled ? 'Enabled' : 'Disabled'}</span>
                  <button
                    onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                    className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${twoFactorEnabled ? 'bg-green-600' : 'bg-gray-300'}`}
                  >
                    <span className={`block w-4 h-4 rounded-full transform transition-transform duration-300 ${twoFactorEnabled ? 'translate-x-6 bg-white' : 'translate-x-0 bg-white'}`} />
                  </button>
                </div>
              </div>
              <div className="mt-6 border-t pt-4 dark:border-gray-700">
                <h4 className="text-lg font-medium text-gray-800 dark:text-white mb-2">Active Sessions</h4>
                <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <div className="flex justify-between items-center p-2 rounded bg-gray-50 dark:bg-gray-700">
                    <span>Desktop (Chrome on Windows) - Active</span>
                    <Button variant="danger" className="px-2 py-1">Logout</Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 border-t pt-4 dark:border-gray-700">
              <h4 className="text-lg font-medium text-gray-800 dark:text-white mb-2">Policies</h4>
              <div className="flex flex-wrap gap-4 text-sm">
                <a href="#" className="text-blue-500 hover:underline">Privacy Policy</a>
                <a href="#" className="text-blue-500 hover:underline">Terms of Service</a>
              </div>
            </div>
          </Card>
          
          {/* App & Display Settings */}
          <Card className="col-span-1">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <GlobeAltIcon className="w-5 h-5" /> App Preferences
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Theme</span>
                <Button onClick={toggleTheme} className={`flex items-center gap-2 ${isDarkMode ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-800'}`}>
                  {isDarkMode ? <MoonIcon className="w-4 h-4" /> : <SunIcon className="w-4 h-4" />}
                  {isDarkMode ? 'Dark' : 'Light'}
                </Button>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Currency</label>
                <select className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-white">
                  <option>KES - Kenyan Shilling</option>
                  <option>USD - U.S. Dollar</option>
                  <option>EUR - Euro</option>
                </select>
              </div>
            </div>
          </Card>
          
          {/* Linked Accounts */}
          <Card className="col-span-1">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <CreditCardIcon className="w-5 h-5" /> Linked Accounts
            </h3>
            <div className="space-y-2">
              <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 flex justify-between items-center">
                <span className="text-sm font-medium">Bank of Kenya</span>
                <Button variant="danger" className="text-xs">Unlink</Button>
              </div>
              <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 flex justify-between items-center">
                <span className="text-sm font-medium">M-Pesa Account</span>
                <Button variant="danger" className="text-xs">Unlink</Button>
              </div>
            </div>
            <Button variant="secondary" className="w-full mt-4 flex items-center justify-center gap-2">
              <LinkIcon className="w-4 h-4" /> Link New Account
            </Button>
          </Card>

          {/* Notification Preferences */}
          <Card className="col-span-1">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <BellIcon className="w-5 h-5" /> Notification Preferences
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Budget Alerts</label>
                <input type="checkbox" className="h-4 w-4 text-blue-600 rounded" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Goal Progress Updates</label>
                <input type="checkbox" className="h-4 w-4 text-blue-600 rounded" />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Weekly Summary Email</label>
                <input type="checkbox" className="h-4 w-4 text-blue-600 rounded" defaultChecked />
              </div>
            </div>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <Footer />
      </div>
    </div>
  );
};

export default Settings;