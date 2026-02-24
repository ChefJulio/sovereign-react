import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * Custom hook to manage localStorage with React state.
 * Syncs across all hook instances sharing the same key within the same tab
 * via a custom 'localstorage-sync' event.
 *
 * @param {string} key - localStorage key (should be namespaced, e.g., 'app:calculator:history')
 * @param {*} initialValue - Default value if key doesn't exist
 * @returns {[*, Function]} - [storedValue, setValue]
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const keyRef = useRef(key);
  keyRef.current = key;

  const initialValueRef = useRef(initialValue);

  const setValue = useCallback((value) => {
    try {
      // Read current value from localStorage (source of truth) instead of using
      // a React state updater function. Updater functions can run during render,
      // and dispatching sync events from inside one causes "setState during render"
      // warnings when other components listen for the same key.
      const raw = window.localStorage.getItem(keyRef.current);
      const current = raw !== null ? JSON.parse(raw) : initialValueRef.current;
      const valueToStore = value instanceof Function ? value(current) : value;
      window.localStorage.setItem(keyRef.current, JSON.stringify(valueToStore));
      setStoredValue(valueToStore);
      window.dispatchEvent(new CustomEvent('localstorage-sync', {
        detail: { key: keyRef.current },
      }));
    } catch (error) {
      console.error(`Error setting localStorage key "${keyRef.current}":`, error);
    }
  }, []);

  // Re-read from localStorage when another instance writes to the same key
  useEffect(() => {
    const handleSync = (e) => {
      if (e.detail?.key !== keyRef.current) return;
      try {
        const item = window.localStorage.getItem(keyRef.current);
        if (item !== null) setStoredValue(JSON.parse(item));
      } catch { /* ignore parse errors */ }
    };
    window.addEventListener('localstorage-sync', handleSync);
    return () => window.removeEventListener('localstorage-sync', handleSync);
  }, []);

  return [storedValue, setValue];
}
