import React, { useId } from 'react';
import { ChevronDown } from 'lucide-react';

const Select = ({
  options = [],
  value,
  onChange,
  label,
  error,
  disabled = false,
  placeholder = 'Select...',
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
      <div className="relative">
        <select
          id={autoId}
          value={value}
          onChange={onChange}
          disabled={disabled}
          aria-label={!label ? placeholder : undefined}
          className={`w-full px-4 py-2 pr-10 border rounded-lg transition-colors appearance-none focus:outline-none focus:ring-2 focus:ring-accent-500 ${
            error
              ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
              : 'border-gray-300 dark:border-brand-500 focus:border-accent-500'
          } bg-white dark:bg-brand-800 text-gray-900 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => {
            const optValue = typeof opt === 'object' ? opt.value : opt;
            const optLabel = typeof opt === 'object' ? opt.label : opt;
            return (
              <option key={optValue} value={optValue}>
                {optLabel}
              </option>
            );
          })}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;
