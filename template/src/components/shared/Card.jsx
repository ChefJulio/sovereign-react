import React from 'react';

const Card = ({
  title,
  description,
  icon: Icon,
  children,
  actions,
  className = ''
}) => {
  return (
    <div className={`bg-white dark:bg-brand-800 rounded-lg shadow-md border border-gray-200 dark:border-brand-600 overflow-hidden ${className}`}>
      {(title || description || Icon) && (
        <div className="px-6 py-4 border-b border-gray-200 dark:border-brand-600">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              {Icon && (
                <div className="flex-shrink-0">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
              )}
              <div>
                {title && (
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {title}
                  </h2>
                )}
                {description && (
                  <p className="mt-1 text-sm text-gray-500 dark:text-brand-400">
                    {description}
                  </p>
                )}
              </div>
            </div>
            {actions && (
              <div className="flex items-center gap-2">
                {actions}
              </div>
            )}
          </div>
        </div>
      )}
      <div className="px-6 py-4">
        {children}
      </div>
    </div>
  );
};

export default Card;
