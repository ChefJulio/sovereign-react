# State Management

How Sovereign React handles state without external libraries.

---

## The Decision: No Redux, No Zustand, No External State

When features are self-contained, there's almost no shared state to manage. Each feature owns its own state via custom hooks, and persistence is handled by localStorage.

**What you save:**
- No state library in the bundle (~5-15KB)
- No actions, reducers, selectors, or store boilerplate
- No state debugging tools to configure
- No architectural debates about "where does this state live"

**What you give up:**
- No time-travel debugging (use React DevTools instead)
- No built-in state synchronization across features (use custom events if needed)

---

## State Categories

### 1. Feature State (Most Common)

State that belongs to a single feature. Managed by the feature's custom hook.

```javascript
// src/hooks/useCounter.js
export function useCounter() {
  const [count, setCount] = useLocalStorage('myapp:counter:value', 0);
  // ... handlers
  return { count, increment, decrement, reset };
}
```

### 2. Persistent State (localStorage)

Any state that should survive page refreshes. Use the `useLocalStorage` hook.

```javascript
const [theme, setTheme] = useLocalStorage('myapp:settings:theme', 'dark');
const [history, setHistory] = useLocalStorage('myapp:calculator:history', []);
```

**Key feature:** The `useLocalStorage` hook syncs across multiple instances within the same tab using custom events. If two components read the same key, updating one updates the other -- no Context needed.

### 3. App-Level State (React Context)

State needed by many components across the app. Keep this minimal.

```javascript
// src/contexts/ThemeContext.jsx
const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('myapp:settings:theme', 'dark');
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
```

**In the template, only 2 contexts exist:**
- `ThemeContext` -- light/dark mode
- `ToastContext` -- notification toasts

If you find yourself adding more than 3-4 contexts, reconsider whether you actually need shared state or if features can manage their own state independently.

### 4. Transient State (useState)

State that doesn't need persistence. Loading indicators, form inputs before submission, UI toggles.

```javascript
const [isOpen, setIsOpen] = useState(false);
const [isLoading, setIsLoading] = useState(false);
```

---

## localStorage Patterns

### Namespacing

All keys follow the pattern `{app}:{feature}:{key}`:

```javascript
'myapp:counter:value'           // Feature-specific value
'myapp:settings:theme'          // App-level setting
'myapp:file-processor:recent'   // Feature history
```

This prevents collisions between features and with third-party code.

### Storage Limits

localStorage provides 5-10MB depending on the browser. Best practices:
- Limit history/lists to the last 100 entries
- Don't store large files (use File API or IndexedDB)
- Provide a "clear data" option for users

### Migration

When you change the shape of stored data, use the storage migration utility:

```javascript
import { runStorageMigration } from '../utils/storage';

// Run once on app startup
runStorageMigration('myapp:v2', () => {
  // Transform old data shapes to new ones
  const old = localStorage.getItem('myapp:settings');
  if (old) {
    const parsed = JSON.parse(old);
    // ... transform and re-save
  }
});
```

---

## Cross-Feature Communication (Rare)

If two features genuinely need to communicate, use custom events instead of shared state:

```javascript
// Feature A dispatches
window.dispatchEvent(new CustomEvent('myapp:data-imported', { detail: { count: 42 } }));

// Feature B listens
useEffect(() => {
  const handler = (e) => setImportedCount(e.detail.count);
  window.addEventListener('myapp:data-imported', handler);
  return () => window.removeEventListener('myapp:data-imported', handler);
}, []);
```

This keeps features decoupled while enabling communication when necessary. If you find yourself doing this often, it may be time to reconsider your feature boundaries.
