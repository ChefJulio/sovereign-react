import React from 'react';
import CopyButton from './CopyButton';

const ResultDisplay = ({
  value,
  label,
  copyable = true,
  monospace = false,
  multiline = false,
  className = '',
}) => {
  const isEmpty = value === '' || value === null || value === undefined;

  return (
    <div className={`w-full ${className}`}>
      {(label || (copyable && !isEmpty)) && (
        <div className="flex items-center justify-between mb-1">
          {label && (
            <label className="text-sm font-medium text-gray-700 dark:text-brand-300">
              {label}
            </label>
          )}
          {copyable && !isEmpty && (
            <CopyButton text={String(value)} size="sm" variant="ghost" />
          )}
        </div>
      )}
      <div
        className={`w-full px-4 py-2 border border-gray-200 dark:border-brand-600 rounded-lg bg-gray-50 dark:bg-brand-900 text-gray-900 dark:text-white ${
          monospace ? 'font-mono text-sm' : ''
        } ${multiline ? 'whitespace-pre-wrap break-words' : 'truncate'} ${
          isEmpty ? 'text-gray-400 dark:text-brand-500 italic' : ''
        }`}
      >
        {isEmpty ? 'No result' : String(value)}
      </div>
    </div>
  );
};

export default ResultDisplay;
