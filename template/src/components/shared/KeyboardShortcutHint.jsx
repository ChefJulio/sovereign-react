import React from 'react';

const isMac =
  typeof navigator !== 'undefined' &&
  /Mac|iPod|iPhone|iPad/.test(navigator.platform);

const keyMap = {
  Ctrl: isMac ? '\u2318' : 'Ctrl',
  Alt: isMac ? '\u2325' : 'Alt',
  Shift: isMac ? '\u21E7' : 'Shift',
  Enter: isMac ? '\u21A9' : 'Enter',
  Backspace: isMac ? '\u232B' : 'Bksp',
  Delete: isMac ? '\u2326' : 'Del',
  Escape: 'Esc',
  ArrowUp: '\u2191',
  ArrowDown: '\u2193',
  ArrowLeft: '\u2190',
  ArrowRight: '\u2192',
};

const KeyboardShortcutHint = ({
  keys = [],
  label,
  className = '',
}) => {
  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      {label && (
        <span className="text-xs text-gray-500 dark:text-brand-400 mr-1">
          {label}
        </span>
      )}
      {keys.map((key, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <span className="text-xs text-gray-400 dark:text-brand-500">+</span>
          )}
          <kbd className="inline-flex items-center justify-center min-w-[1.5rem] px-1.5 py-0.5 text-xs font-mono font-medium text-gray-600 dark:text-brand-300 bg-gray-100 dark:bg-brand-700 border border-gray-300 dark:border-brand-500 rounded shadow-sm">
            {keyMap[key] || key}
          </kbd>
        </React.Fragment>
      ))}
    </span>
  );
};

export default KeyboardShortcutHint;
