import React, { useId } from 'react';

const Textarea = ({
  value,
  onChange,
  label,
  placeholder,
  rows = 4,
  maxLength,
  error,
  monospace = false,
  className = '',
  ...props
}) => {
  const autoId = useId();
  const charCount = value ? value.length : 0;

  return (
    <div className={`w-full ${className}`}>
      {(label || maxLength) && (
        <div className="flex items-center justify-between mb-1">
          {label && (
            <label htmlFor={autoId} className="text-sm font-medium text-gray-700 dark:text-brand-300">
              {label}
            </label>
          )}
          {maxLength && (
            <span
              className={`text-xs ${
                charCount > maxLength
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-gray-400 dark:text-brand-500'
              }`}
            >
              {charCount}/{maxLength}
            </span>
          )}
        </div>
      )}
      <textarea
        id={autoId}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        aria-label={!label ? placeholder : undefined}
        className={`w-full px-4 py-2 border rounded-lg transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-accent-500 ${
          error
            ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
            : 'border-gray-300 dark:border-brand-500 focus:border-accent-500'
        } bg-white dark:bg-brand-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-brand-500 ${
          monospace ? 'font-mono text-sm' : ''
        }`}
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

export default Textarea;
