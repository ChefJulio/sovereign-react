import { useEffect, useCallback } from 'react';

/**
 * Register a keyboard shortcut that fires a callback.
 * Automatically ignores keypresses when an input/textarea/select is focused (configurable).
 *
 * @param {string} key - The key to listen for (e.g., 'Enter', 's', 'Escape')
 * @param {function} callback - Function to call when shortcut is triggered
 * @param {object} options
 * @param {boolean} options.ctrl - Require Ctrl/Cmd modifier (default false)
 * @param {boolean} options.shift - Require Shift modifier (default false)
 * @param {boolean} options.alt - Require Alt modifier (default false)
 * @param {boolean} options.ignoreInputs - Skip when focused on input/textarea (default true)
 * @param {boolean} options.enabled - Whether the shortcut is active (default true)
 */
export function useKeyboardShortcut(key, callback, options = {}) {
  const {
    ctrl = false,
    shift = false,
    alt = false,
    ignoreInputs = true,
    enabled = true,
  } = options;

  const handler = useCallback(
    (event) => {
      if (!enabled) return;

      // Check modifiers
      const ctrlMatch = ctrl ? (event.ctrlKey || event.metaKey) : true;
      const shiftMatch = shift ? event.shiftKey : true;
      const altMatch = alt ? event.altKey : true;

      // Ensure no extra modifiers are pressed (unless we want them)
      if (!ctrl && (event.ctrlKey || event.metaKey)) return;
      if (!shift && event.shiftKey) return;
      if (!alt && event.altKey) return;

      if (event.key === key && ctrlMatch && shiftMatch && altMatch) {
        // Skip if focused on form element
        if (ignoreInputs) {
          const tag = document.activeElement?.tagName;
          if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
            return;
          }
        }

        event.preventDefault();
        callback(event);
      }
    },
    [key, callback, ctrl, shift, alt, ignoreInputs, enabled]
  );

  useEffect(() => {
    if (!enabled) return;
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [handler, enabled]);
}
