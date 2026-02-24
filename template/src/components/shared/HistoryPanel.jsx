import React, { useState } from 'react';
import { Trash2, Clock } from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';
import EmptyState from './EmptyState';

const HistoryPanel = ({
  items = [],
  onClear,
  onSelect,
  onRemove,
  renderItem,
  title = 'History',
  className = '',
}) => {
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <div
      className={`bg-white dark:bg-brand-800 rounded-lg border border-gray-200 dark:border-brand-600 overflow-hidden ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-brand-600">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Clock className="w-4 h-4" />
          {title}
          {items.length > 0 && (
            <span className="text-xs font-normal text-gray-400">
              ({items.length})
            </span>
          )}
        </h3>
        {items.length > 0 && onClear && (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="text-xs text-gray-400 hover:text-red-500 transition-colors"
            aria-label="Clear history"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Items */}
      {items.length === 0 ? (
        <EmptyState
          icon={Clock}
          title="No history"
          description="Your activity will appear here"
          className="py-8"
        />
      ) : (
        <div className="max-h-64 overflow-y-auto divide-y divide-gray-100 dark:divide-brand-600/50">
          {items.map((item, index) => (
            <div
              key={item.id || index}
              onClick={() => onSelect?.(item, index)}
              className={`px-4 py-2 text-sm text-gray-700 dark:text-brand-300 ${
                onSelect
                  ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-brand-700/50'
                  : ''
              } flex items-center justify-between gap-2`}
            >
              <div className="min-w-0 flex-1">
                {renderItem ? renderItem(item, index) : String(item)}
              </div>
              {onRemove && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemove(item, index);
                  }}
                  className="flex-shrink-0 text-gray-300 hover:text-red-500 dark:text-brand-600 dark:hover:text-red-400 transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Clear confirmation */}
      <ConfirmDialog
        open={confirmClear}
        title="Clear history?"
        message="This will remove all history items. This cannot be undone."
        variant="danger"
        confirmLabel="Clear all"
        onConfirm={() => {
          onClear?.();
          setConfirmClear(false);
        }}
        onCancel={() => setConfirmClear(false)}
      />
    </div>
  );
};

export default HistoryPanel;
