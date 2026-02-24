import React from 'react';

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-brand-950 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block w-10 h-10 border-4 border-gray-300 dark:border-brand-500 border-t-blue-600 rounded-full animate-spin" />
        <p className="mt-4 text-sm text-gray-500 dark:text-brand-400">
          {message}
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
