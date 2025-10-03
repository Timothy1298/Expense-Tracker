import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  HomeIcon,
  CreditCardIcon,
  ChartBarIcon,
  FolderIcon,
  DocumentReportIcon,
  FlagIcon,
  CogIcon,
  UserCircleIcon,
  LogoutIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  MenuIcon,
} from '@heroicons/react/outline';

const navItems = [
  { label: 'Dashboard', icon: <HomeIcon className="w-5 h-5 mr-2" />, path: '/dashboard' },
  { label: 'Transactions', icon: <CreditCardIcon className="w-5 h-5 mr-2" />, path: '/transactions' },
  { label: 'Expenses', icon: <CreditCardIcon className="w-5 h-5 mr-2" />, path: '/expenses' },
  { label: 'Budgets', icon: <ChartBarIcon className="w-5 h-5 mr-2" />, path: '/budgets' },
  { label: 'Categories', icon: <FolderIcon className="w-5 h-5 mr-2" />, path: '/categories' },
  { label: 'Reports', icon: <DocumentReportIcon className="w-5 h-5 mr-2" />, path: '/reports' },
  { label: 'Goals', icon: <FlagIcon className="w-5 h-5 mr-2" />, path: '/goals' },
  { label: 'Settings', icon: <CogIcon className="w-5 h-5 mr-2" />, path: '/settings' },
  { label: 'Profile', icon: <UserCircleIcon className="w-5 h-5 mr-2" />, path: '/profile' },
  { label: 'Logout', icon: <LogoutIcon className="w-5 h-5 mr-2" />, path: '/login' },
];

const collapsibleSections = [
  'Monthly Summary',
  'Yearly Overview',
  'Custom Tags',
  'Archived Transactions',
];

const Sidebar = ({ activeTab = 'Dashboard', onTabClick, collapsed, setCollapsed, style, className = '' }) => {
  // collapsed and setCollapsed are now passed as props from parent
  const [expandedSections, setExpandedSections] = useState({});
  const location = useLocation();

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <aside
      className={`bg-gray-900 text-white shadow-lg transition-all duration-300 ease-in-out ${collapsed ? 'w-16' : 'w-64'} ${className}`}
      style={style}
    >
      

      <nav className={`mt-12 space-y-2 ${collapsed ? 'px-1' : 'px-4'}`}>
        {navItems.map(({ label, icon, path }) => (
          <Link
            key={label}
            to={path}
            className={`flex items-center py-3 text-sm font-medium rounded-md cursor-pointer transition-colors duration-200 hover:bg-gray-800 hover:text-blue-400 ${
              location.pathname === path
                ? 'bg-blue-600 text-white font-bold border-l-4 border-blue-400 shadow-inner'
                : ''
            } ${collapsed ? 'justify-center px-0' : 'px-4'}`}
          >
            {icon}
            {!collapsed && <span className="ml-2">{label}</span>}
          </Link>
        ))}

        {!collapsed && <hr className="my-4 border-gray-700" />}
        {!collapsed && collapsibleSections.map((section) => (
          <div key={section} className="space-y-1">
            <div
              onClick={() => toggleSection(section)}
              className="flex items-center justify-between px-4 py-3 text-sm font-medium cursor-pointer rounded-md hover:bg-gray-800 transition-colors duration-200"
            >
              <span>{section}</span>
              {expandedSections[section] ? (
                <ChevronUpIcon className="w-4 h-4" />
              ) : (
                <ChevronDownIcon className="w-4 h-4" />
              )}
            </div>
            <div
              className={`overflow-hidden transition-max-height duration-300 ease-in-out ${
                expandedSections[section] ? 'max-h-screen' : 'max-h-0'
              } px-4 text-xs text-gray-400`}
            >
              <p>Details for {section}...</p>
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
