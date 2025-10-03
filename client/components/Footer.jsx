import React from 'react';
import {
  GlobeAltIcon,
  MoonIcon,
  SunIcon,
} from '@heroicons/react/outline';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = ({
  user = 'John Doe',
  systemStatus = 'Online',
  lastSync = 'Sep 29, 2025 23:45',
  theme = 'light',
  onToggleTheme,
}) => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 h-16 bg-gray-900 text-white flex flex-col md:flex-row items-center justify-between px-4 md:px-8 shadow-inner z-30 transition-all duration-300 ease-in-out backdrop-blur-sm bg-opacity-80 space-y-2 md:space-y-0 md:space-x-6 hidden sm:flex">
      {/* Left Section: Branding / Info */}
      <div className="text-sm font-medium text-gray-400 tracking-wide cursor-default hover:text-white transform hover:rotate-x-2 perspective-1000 transition-all">
        © 2025 Expensee Tracker
      </div>

      {/* Center Section: Navigation Links */}
      <div className="flex space-x-4 text-xs md:text-sm text-gray-300">
        {['About', 'Privacy Policy', 'Terms of Service', 'Support', 'Contact Us'].map((link) => (
          <span
            key={link}
            className="cursor-pointer hover:text-blue-400 hover:underline transition-colors duration-200"
          >
            {link}
          </span>
        ))}
      </div>

      {/* Right Section: User / System Info */}
      <div className="flex items-center space-x-4 text-right">
        <div className="text-sm font-semibold text-blue-300">{user}</div>
        <div className="text-xs italic text-green-400">{systemStatus}</div>
        <div className="text-xs text-gray-500">{`Last Sync: ${lastSync}`}</div>
      </div>

      {/* Optional Add-ons */}
      <div className="flex items-center space-x-4">
        {/* Newsletter Signup */}
        <div className="flex items-center space-x-2">
          <input
            type="email"
            placeholder="Subscribe"
            className="text-xs px-2 py-1 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button className="text-xs px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600 active:scale-95 transition-all">
            Join
          </button>
        </div>

        {/* Social Media Icons */}
        <div className="flex space-x-3">
          {[FaFacebookF, FaTwitter, FaInstagram].map((Icon, idx) => (
            <Icon
              key={idx}
              className="w-4 h-4 cursor-pointer hover:scale-110 transition-transform text-gray-400 hover:text-white"
            />
          ))}
        </div>

        {/* Language Selector */}
        <select className="text-xs bg-gray-800 text-white rounded px-2 py-1 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400">
          <option>EN</option>
          <option>FR</option>
          <option>SW</option>
        </select>

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className="rounded-full p-1 bg-gray-700 hover:bg-gray-600 transition-transform"
        >
          {theme === 'dark' ? (
            <SunIcon className="w-4 h-4 text-yellow-400" />
          ) : (
            <MoonIcon className="w-4 h-4 text-blue-400" />
          )}
        </button>
      </div>
    </footer>
  );
};

export default Footer;
