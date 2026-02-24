import React, { useId } from 'react';

const Slider = ({
  min = 0,
  max = 100,
  step = 1,
  value,
  onChange,
  label,
  showValue = true,
  valueFormat,
  className = '',
  ...props
}) => {
  const autoId = useId();
  const displayValue = valueFormat ? valueFormat(value) : value;

  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1">
          {label && (
            <label htmlFor={autoId} className="text-sm font-medium text-gray-700 dark:text-brand-300">
              {label}
            </label>
          )}
          {showValue && (
            <span className="text-sm font-mono text-gray-600 dark:text-brand-400">
              {displayValue}
            </span>
          )}
        </div>
      )}
      <input
        id={autoId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        aria-label={!label ? `Range ${min} to ${max}` : undefined}
        className="w-full h-2 bg-gray-200 dark:bg-brand-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
        {...props}
      />
    </div>
  );
};

export default Slider;
