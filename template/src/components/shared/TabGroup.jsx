import React, { useState } from 'react';

const TabGroup = ({
  tabs = [],
  defaultTab = 0,
  className = '',
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultTab);

  if (!tabs.length) return null;

  const activeTab = tabs[activeIndex];

  return (
    <div className={className}>
      {/* Tab bar */}
      <div className="flex border-b border-gray-200 dark:border-brand-600 overflow-x-auto">
        {tabs.map((tab, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px ${
              index === activeIndex
                ? 'border-accent-500 text-accent-600 dark:text-accent-400'
                : 'border-transparent text-gray-500 dark:text-brand-400 hover:text-gray-700 dark:hover:text-brand-300 hover:border-gray-300 dark:hover:border-brand-500'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="pt-4">
        {activeTab && activeTab.content}
      </div>
    </div>
  );
};

export default TabGroup;
