import { useEffect, useRef } from 'react';

/**
 * Declarative setInterval hook.
 * The callback is always called with the latest closure (no stale state).
 * Pass `null` as delay to pause the interval.
 *
 * @param {Function} callback - Function to call on each tick
 * @param {number|null} delay - Interval in ms, or null to pause
 */
export function useInterval(callback, delay) {
  const savedCallback = useRef(callback);

  // Always keep the ref fresh so the interval fires the latest closure
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null || delay === undefined) return;

    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}
