import { useState, useCallback, useRef } from 'react';

/**
 * Undo/redo state management.
 * Tracks a stack of past and future states with configurable max history.
 *
 * @param {*} initialState - The initial state value
 * @param {object} [options]
 * @param {number} [options.maxHistory=50] - Maximum undo stack depth
 * @returns {{ state: *, setState: Function, undo: Function, redo: Function, canUndo: boolean, canRedo: boolean, reset: Function }}
 */
export function useUndo(initialState, options = {}) {
  const { maxHistory = 50 } = options;
  const [state, setStateRaw] = useState(initialState);
  const pastRef = useRef([]);
  const futureRef = useRef([]);

  const setState = useCallback((newState) => {
    setStateRaw((current) => {
      const value = typeof newState === 'function' ? newState(current) : newState;
      pastRef.current = [...pastRef.current.slice(-(maxHistory - 1)), current];
      futureRef.current = [];
      return value;
    });
  }, [maxHistory]);

  const undo = useCallback(() => {
    if (pastRef.current.length === 0) return;
    setStateRaw((current) => {
      const previous = pastRef.current[pastRef.current.length - 1];
      pastRef.current = pastRef.current.slice(0, -1);
      futureRef.current = [current, ...futureRef.current];
      return previous;
    });
  }, []);

  const redo = useCallback(() => {
    if (futureRef.current.length === 0) return;
    setStateRaw((current) => {
      const next = futureRef.current[0];
      pastRef.current = [...pastRef.current, current];
      futureRef.current = futureRef.current.slice(1);
      return next;
    });
  }, []);

  const reset = useCallback((value) => {
    const resetTo = value !== undefined ? value : initialState;
    setStateRaw(resetTo);
    pastRef.current = [];
    futureRef.current = [];
  }, [initialState]);

  return {
    state,
    setState,
    undo,
    redo,
    canUndo: pastRef.current.length > 0,
    canRedo: futureRef.current.length > 0,
    reset,
  };
}
