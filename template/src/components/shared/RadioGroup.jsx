import React from 'react';

const RadioGroup = ({
  options = [],
  value,
  onChange,
  label,
  direction = 'column',
  name,
  className = '',
}) => {
  const groupName = name || `radio-${label || 'group'}`;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-brand-300 mb-2">
          {label}
        </label>
      )}
      <div
        className={`flex gap-3 ${
          direction === 'row' ? 'flex-row flex-wrap' : 'flex-col'
        }`}
      >
        {options.map((opt) => {
          const optValue = typeof opt === 'object' ? opt.value : opt;
          const optLabel = typeof opt === 'object' ? opt.label : opt;
          const optDescription = typeof opt === 'object' ? opt.description : null;
          const isSelected = value === optValue;

          return (
            <label
              key={optValue}
              className={`flex items-start gap-3 cursor-pointer rounded-lg border px-3 py-2 transition-colors ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-brand-600 hover:border-gray-300 dark:hover:border-brand-500'
              }`}
            >
              <input
                type="radio"
                name={groupName}
                value={optValue}
                checked={isSelected}
                onChange={(e) => onChange && onChange(e.target.value)}
                className="mt-0.5 h-4 w-4 text-blue-600 border-gray-300 dark:border-brand-500 focus:ring-accent-500"
              />
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {optLabel}
                </span>
                {optDescription && (
                  <span className="text-sm text-gray-500 dark:text-brand-400">
                    {optDescription}
                  </span>
                )}
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default RadioGroup;
