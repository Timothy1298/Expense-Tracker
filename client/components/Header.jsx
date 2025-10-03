import React, { useState } from 'react';
import {
  BellIcon,
  CogIcon,
  MenuIcon,
  LogoutIcon,
} from '@heroicons/react/outline';

const Header = ({ onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 flex items-center justify-between px-4 md:px-6 shadow-md z-40 transition-all duration-300 ease-in-out backdrop-blur-md bg-opacity-80 sticky">
      {/* Left Section: Branding */}
      <div
        className="text-xl font-bold text-blue-600 dark:text-blue-400 tracking-wide uppercase cursor-pointer hover:opacity-90 transform hover:rotate-x-2 perspective-1000"
      >
        Expensee
      </div>

      {/* Center Section: Search */}
      <div className="hidden md:flex w-full max-w-md mx-6 border border-gray-300 rounded-md px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 transition-shadow">
        <input
          type="text"
          placeholder="Search transactions..."
          className="w-full bg-transparent outline-none text-sm text-gray-700 dark:text-white"
        />
      </div>

      {/* Right Section: User Actions */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <div className="relative cursor-pointer hover:text-blue-500 transition-all">
          <BellIcon className="w-6 h-6" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </div>

        {/* Settings */}
        <div className="cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition-all">
          <CogIcon className="w-6 h-6" />
        </div>

        {/* Profile Avatar */}
        <img
          src="https://i.pravatar.cc/300"
          alt="User"
          className="w-8 h-8 rounded-full cursor-pointer hover:ring-2 hover:ring-blue-400 transition-all"
        />

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="text-sm px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-blue-400 active:scale-95 transition-all"
        >
          Logout
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="block md:hidden focus:outline-none transition-transform"
        >
          <MenuIcon
            className={`w-6 h-6 ${mobileMenuOpen ? 'rotate-90' : ''}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white dark:bg-gray-900 shadow-md p-4 md:hidden">
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-100">
            <li className="hover:text-blue-500 cursor-pointer">Dashboard</li>
            <li className="hover:text-blue-500 cursor-pointer">Transactions</li>
            <li className="hover:text-blue-500 cursor-pointer">Budgets</li>
            <li className="hover:text-blue-500 cursor-pointer">Settings</li>
            <li className="hover:text-blue-500 cursor-pointer">Logout</li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
