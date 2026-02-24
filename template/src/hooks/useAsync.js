import { useState, useCallback, useRef } from 'react';

/**
 * Manage loading/error/data state for async operations.
 * Prevents state updates after unmount and discards stale results.
 *
 * @param {Function} asyncFn - Async function to execute. Receives any args passed to `execute()`.
 * @param {object} [options]
 * @param {boolean} [options.immediate=false] - Run on mount (no args)
 * @returns {{ execute: Function, data: *, loading: boolean, error: string|null, reset: Function }}
 */
export function useAsync(asyncFn, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);
  const callIdRef = useRef(0);

  const execute = useCallback(async (...args) => {
    const id = ++callIdRef.current;
    setLoading(true);
    setError(null);

    try {
      const result = await asyncFn(...args);
      // Only update if still mounted and this is the latest call
      if (mountedRef.current && id === callIdRef.current) {
        setData(result);
        setLoading(false);
      }
      return result;
    } catch (err) {
      if (mountedRef.current && id === callIdRef.current) {
        setError(err.message || 'An error occurred');
        setLoading(false);
      }
      throw err;
    }
  }, [asyncFn]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  // Track mount state
  useState(() => {
    mountedRef.current = true;
    if (options.immediate) {
      execute();
    }
    return () => { mountedRef.current = false; };
  });

  return { execute, data, loading, error, reset };
}
