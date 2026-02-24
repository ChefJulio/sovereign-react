import React from 'react';

/**
 * Muted banner indicating a feature is under active development.
 * Drop above the main content to signal work-in-progress status.
 *
 * @param {object} props
 * @param {string} [props.message] - Custom message (default provided)
 * @param {string} [props.className] - Additional className
 */
const WipBanner = ({
  message = 'This feature is under active development. Some functionality may be incomplete.',
  className = '',
}) => (
  <div
    className={`bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300 text-center text-sm font-medium px-4 py-2 rounded-lg mb-4 ${className}`}
  >
    {message}
  </div>
);

export default WipBanner;
