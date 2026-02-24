import { useCallback } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useUndo } from '../../hooks/useUndo';
import Card from '../../components/shared/Card';
import Button from '../../components/shared/Button';

/**
 * Example feature demonstrating:
 * - Hook-based state management (useLocalStorage, useUndo)
 * - Shared component usage (Card, Button)
 * - Persistent state that survives page refreshes
 * - Undo/redo capability
 */
export default function ExampleCounterPage() {
  const [persistedCount, setPersistedCount] = useLocalStorage('app:counter:value', 0);
  const { state: count, setState: setCount, undo, redo, canUndo, canRedo, reset } = useUndo(persistedCount);

  const handleSetCount = useCallback((newValue) => {
    const value = typeof newValue === 'function' ? newValue(count) : newValue;
    setCount(value);
    setPersistedCount(value);
  }, [count, setCount, setPersistedCount]);

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-2">Counter</h1>
      <p className="text-brand-300 mb-6">A simple counter with persistent state and undo/redo.</p>

      <Card>
        <div className="text-6xl font-bold text-center text-white py-8">
          {count}
        </div>

        <div className="flex gap-2 justify-center mb-4">
          <Button onClick={() => handleSetCount(c => c - 1)} variant="secondary">
            - 1
          </Button>
          <Button onClick={() => handleSetCount(0)} variant="ghost">
            Reset
          </Button>
          <Button onClick={() => handleSetCount(c => c + 1)}>
            + 1
          </Button>
        </div>

        <div className="flex gap-2 justify-center border-t border-brand-700 pt-4">
          <Button onClick={undo} disabled={!canUndo} variant="ghost" size="sm">
            Undo
          </Button>
          <Button onClick={redo} disabled={!canRedo} variant="ghost" size="sm">
            Redo
          </Button>
        </div>
      </Card>

      <p className="text-xs text-brand-400 mt-4 text-center">
        This value persists in localStorage. Refresh the page and it will still be here.
      </p>
    </div>
  );
}
