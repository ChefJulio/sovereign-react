import React from 'react';

/**
 * Horizontal row of pill-shaped preset/filter buttons with active state.
 * Use for quick-select options (discount %, categories, presets).
 *
 * @param {object} props
 * @param {Array<string|{value: string, label: string}>} props.items - Preset options
 * @param {string|string[]} [props.value] - Currently active value(s)
 * @param {function} props.onSelect - Called with the selected value
 * @param {string} [props.size='sm'] - Button size: 'xs' | 'sm'
 * @param {boolean} [props.allowMultiple=false] - Allow multiple active items
 * @param {string} [props.className] - Additional wrapper className
 */
const PresetButtons = ({
  items = [],
  value,
  onSelect,
  size = 'sm',
  allowMultiple = false,
  className = '',
}) => {
  const sizeClasses = size === 'xs' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs';

  const isActive = (itemValue) => {
    if (allowMultiple && Array.isArray(value)) return value.includes(itemValue);
    return value === itemValue;
  };

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => {
        const itemValue = typeof item === 'object' ? item.value : item;
        const itemLabel = typeof item === 'object' ? item.label : item;
        const active = isActive(itemValue);

        return (
          <button
            key={itemValue}
            type="button"
            onClick={() => onSelect(itemValue)}
            className={`${sizeClasses} font-medium rounded-lg transition-colors ${
              active
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-brand-800 text-gray-700 dark:text-brand-300 hover:bg-gray-200 dark:hover:bg-brand-700'
            }`}
          >
            {itemLabel}
          </button>
        );
      })}
    </div>
  );
};

export default PresetButtons;
