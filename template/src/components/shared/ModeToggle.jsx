import React from 'react';

/**
 * Pill-button toggle for switching between modes (encode/decode, metric/imperial, etc.).
 * Not the same as RadioGroup (which renders radio inputs) or Toggle (which is an on/off switch).
 *
 * @param {object} props
 * @param {Array<string|{value: string, label: string}>} props.options - Mode options
 * @param {string} props.value - Currently selected value
 * @param {function} props.onChange - Called with the new value
 * @param {string} [props.size='md'] - Button size: 'sm' | 'md'
 * @param {string} [props.className] - Additional wrapper className
 */
const ModeToggle = ({
  options = [],
  value,
  onChange,
  size = 'md',
  className = '',
}) => {
  const sizeClasses = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm';

  return (
    <div className={`flex gap-2 ${className}`}>
      {options.map((opt) => {
        const optValue = typeof opt === 'object' ? opt.value : opt;
        const optLabel = typeof opt === 'object' ? opt.label : opt;
        const isActive = value === optValue;

        return (
          <button
            key={optValue}
            type="button"
            onClick={() => onChange(optValue)}
            className={`${sizeClasses} font-medium rounded-lg transition-colors ${
              isActive
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-brand-800 text-gray-700 dark:text-brand-300 hover:bg-gray-200 dark:hover:bg-brand-700'
            }`}
          >
            {optLabel}
          </button>
        );
      })}
    </div>
  );
};

export default ModeToggle;
