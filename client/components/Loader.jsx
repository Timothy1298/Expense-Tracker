import React from 'react';

const Loader = ({ type = 'spinner', theme = 'blue' }) => {
  const colorMap = {
    blue: 'bg-blue-500 border-t-blue-500',
    green: 'bg-green-500 border-t-green-500',
    purple: 'bg-purple-500 border-t-purple-500',
  };

  const colorClass = colorMap[theme] || colorMap.blue;

  return (
    <div
      className="flex items-center justify-center w-full h-full fixed inset-0 z-50 bg-white dark:bg-gray-900 rounded-lg shadow-md transition-all duration-300 ease-in-out"
      role="status"
      aria-label="Loading"
    >
      {type === 'spinner' && (
        <div
          className={`w-8 h-8 border-4 border-gray-300 rounded-full animate-spin shadow-inner ${colorClass}`}
        />
      )}

      {type === 'pulse' && (
        <div className="flex space-x-1">
          <span className="bg-blue-400 w-4 h-4 rounded-full animate-pulse inline-block delay-[100ms]" />
          <span className="bg-blue-400 w-4 h-4 rounded-full animate-pulse inline-block delay-[200ms]" />
          <span className="bg-blue-400 w-4 h-4 rounded-full animate-pulse inline-block delay-[300ms]" />
        </div>
      )}

      {type === 'dots' && (
        <div className="flex space-x-2">
          <span className="w-3 h-3 bg-blue-500 rounded-full animate-bounce delay-100" />
          <span className="w-3 h-3 bg-blue-500 rounded-full animate-bounce delay-200" />
          <span className="w-3 h-3 bg-blue-500 rounded-full animate-bounce delay-300" />
        </div>
      )}

      {type === 'bar' && (
        <div className="w-full h-1 bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400 animate-loading-bar" />
      )}

      {type === 'skeleton' && (
        <div className="w-3/4 h-4 bg-gray-200 dark:bg-gray-700 animate-pulse rounded" />
      )}

      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Loader;
