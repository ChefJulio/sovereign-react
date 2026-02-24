import React from 'react';
import CopyButton from './CopyButton';

const KeyValueList = ({
  items = [],
  copyable = false,
  className = '',
}) => {
  if (!items.length) return null;

  return (
    <div
      className={`divide-y divide-gray-200 dark:divide-brand-600 border border-gray-200 dark:border-brand-600 rounded-lg overflow-hidden ${className}`}
    >
      {items.map((item, index) => (
        <div
          key={item.key || item.label || index}
          className="flex items-center justify-between px-4 py-2 bg-white dark:bg-brand-800"
        >
          <span className="text-sm text-gray-500 dark:text-brand-400 flex-shrink-0 mr-4">
            {item.label}
          </span>
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
              {item.value}
            </span>
            {copyable && item.value && (
              <CopyButton
                text={String(item.value)}
                size="sm"
                variant="ghost"
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KeyValueList;
