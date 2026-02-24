import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import TabGroup from './TabGroup';

const InfoDialog = ({
  open = false,
  onClose,
  title,
  tabs,
  children,
  className = '',
}) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (open) {
      dialogRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="info-dialog-title"
        tabIndex={-1}
        className={`relative bg-white dark:bg-brand-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col focus:outline-none ${className}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-0">
          {title && (
            <h2
              id="info-dialog-title"
              className="text-lg font-semibold text-gray-900 dark:text-white"
            >
              {title}
            </h2>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded-md text-gray-400 hover:text-gray-600 dark:hover:text-brand-200 hover:bg-gray-100 dark:hover:bg-brand-700 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-4 overflow-y-auto flex-1">
          {tabs ? <TabGroup tabs={tabs} /> : children}
        </div>
      </div>
    </div>
  );
};

export default InfoDialog;
