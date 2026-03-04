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

**The template ships 2 contexts:**
- `ThemeContext` -- light/dark mode
- `ToastContext` -- notification toasts

At small scale (under ~30 features), 2-3 contexts is typical. If you find yourself reaching for more, ask: does this state genuinely need to cross React tree branches with no common parent below App?

### Contexts at Production Scale

At 178 features, [Overtooled](https://overtooled.com) uses 6 contexts. Each one passed the same test: the state was needed by components in separate branches of the React tree with no reasonable prop-drilling path.

| Context | What it provides | Why a context |
|---------|-----------------|---------------|
| `ThemeContext` | Light/dark mode | Template default. Read by every component with themed styles. |
| `ToastContext` | `showToast()` function | Template default. Any component at any depth can trigger a toast without prop-drilling. |
| `ToolContext` | Current feature `id` | The chain system needs `ChainButton` to know which feature it belongs to. Set by the page layout wrapper, read by chain components deep in the tree. See [Chaining & Pipelines](chaining.md). |
| `SearchContext` | Search query string | The search input lives in the Navbar (layout). The feature grid lives on the Home page (separate branch). Context bridges them. |
| `SidebarContext` | Collapse state + mobile drawer state | The sidebar toggle button (Navbar) and the sidebar itself are siblings, not parent/child. Context lets them communicate without callbacks through intermediate layout components. |
| `ScrollContainerContext` | Imperative scroll control | The app uses a custom scroll container (not `window`) for its sidebar layout. Components like "back to top" buttons need the correct scroll target. |

### The Decision Tree

Before adding a context, run this checklist:

1. **Is this state used in multiple branches of the tree?** If it only flows from parent to child, use props.
2. **Do the consumers share a common parent below App?** If yes, lift state to that parent instead.
3. **Is this a single value or a complex object?** Single values (a string, a boolean, a ref) are fine as context. Complex state with many update patterns may be better as a custom hook with localStorage sync.
4. **Will this context change frequently?** High-frequency updates (mouse position, scroll offset) cause re-renders in all consumers. Use a ref-based approach or split into separate contexts for stable vs. volatile values.

The "3-4 max" guidance is a good default for templates and small apps. At 100+ features, 5-7 contexts is normal -- as long as each one is justified by the tree structure, not by convenience.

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
