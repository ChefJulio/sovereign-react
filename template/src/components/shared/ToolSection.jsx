import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const ToolSection = ({
  title,
  description,
  collapsible = false,
  defaultOpen = true,
  children,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className={`bg-white dark:bg-brand-800 rounded-lg border border-gray-200 dark:border-brand-600 overflow-hidden ${className}`}
    >
      {title && (
        <div
          className={`px-4 py-3 border-b border-gray-200 dark:border-brand-600 ${
            collapsible ? 'cursor-pointer select-none' : ''
          }`}
          onClick={collapsible ? () => setIsOpen(!isOpen) : undefined}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                {title}
              </h3>
              {description && (
                <p className="text-xs text-gray-500 dark:text-brand-400 mt-0.5">
                  {description}
                </p>
              )}
            </div>
            {collapsible && (
              <ChevronDown
                className={`w-4 h-4 text-gray-400 transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            )}
          </div>
        </div>
      )}
      {(!collapsible || isOpen) && (
        <div className="px-4 py-4">{children}</div>
      )}
    </div>
  );
};

export default ToolSection;
