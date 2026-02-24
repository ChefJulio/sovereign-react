import React, { useId } from 'react';

const Input = ({
  type = 'text',
  label,
  placeholder,
  value,
  onChange,
  error,
  className = '',
  ...props
}) => {
  const autoId = useId();
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={autoId} className="block text-sm font-medium text-gray-700 dark:text-brand-300 mb-1">
          {label}
        </label>
      )}
      <input
        id={autoId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={!label ? placeholder : undefined}
        className={`w-full px-4 py-2 border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-accent-500 ${
          error
            ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
            : 'border-gray-300 dark:border-brand-500 focus:border-accent-500'
        } bg-white dark:bg-brand-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-brand-500`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
