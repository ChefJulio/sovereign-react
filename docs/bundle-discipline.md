# Bundle Discipline

How to keep your main bundle small as your app grows to 100+ pages.

---

## The Principle

**Every byte in the main bundle is paid by every user on every page load.** Lazy-loaded code is only paid by users who need it. The goal is to keep the main bundle as small as possible by being intentional about what loads eagerly.

The good news: Vite does most of this for you. Every `React.lazy(() => import(...))` call automatically becomes a separate chunk -- no configuration, no webpack tuning. You get per-page code splitting for free just by using lazy imports in your route manifest. The discipline below is about making sure you don't accidentally pull heavy code *back into* the main bundle.

---

## What Belongs in the Main Bundle

These files are imported eagerly (directly or transitively by `main.jsx` and `App.jsx`):

| File | Why it's eager | Typical size |
|------|---------------|-------------|
| `main.jsx` | Entry point | ~1KB |
| `App.jsx` | Router setup, layout shell | ~3KB |
| `routeManifest.js` | Route definitions (lightweight) | ~5-20KB |
| `ThemeContext.jsx` | Theme must be available before render | ~1KB |
| `LoadingSpinner.jsx` | Suspense fallback | ~0.5KB |
| `ErrorBoundary.jsx` | Must wrap lazy components | ~1KB |
| React + React DOM | Framework | ~40KB gzipped |
| React Router | Routing | ~10KB gzipped |

**Everything else should be lazy-loaded.**

---

## What Must Stay Lazy

| File | Why it's lazy | How it's loaded |
|------|--------------|----------------|
| `registry.js` | Icons, descriptions, categories (~50-100KB+) | `lazy()` by Home, search |
| Feature pages | Each page is independent | `lazy()` in routeManifest |
| Overlays (modals, dialogs) | Not visible on initial load | `lazy()` in App.jsx |
| Heavy navigation (search panel) | Can render skeleton first | `lazy()` in App.jsx |

---

## ESLint Enforcement

Documentation-based rules get violated. ESLint-based rules don't. The template includes `eslint-plugin-import-x` with `no-restricted-paths` to mechanically prevent importing heavy files in eager modules.

### Full Configuration

```javascript
// eslint.config.js
import importPlugin from 'eslint-plugin-import-x';

export default [
  {
    files: ['src/**/*.{js,jsx}'],
    plugins: {
      'import-x': importPlugin,
    },
    rules: {
      'import-x/no-restricted-paths': ['error', {
        zones: [
          // Rule A: Eagerly-loaded modules cannot import registry
          {
            target: './src/main.jsx',
            from: './src/data/registry.js',
            message: 'registry.js must not be imported in main.jsx (bloats main bundle).',
          },
          {
            target: './src/App.jsx',
            from: './src/data/registry.js',
            message: 'registry.js must not be imported in App.jsx (bloats main bundle). Use routeManifest.js.',
          },
          {
            target: './src/data/routeManifest.js',
            from: './src/data/registry.js',
            message: 'routeManifest.js must not import registry.js. Keep routing data separate.',
          },

          // Rule B: Feature pages cannot import from each other
          {
            target: './src/pages/features/**',
            from: './src/pages/features/**',
            message: 'Features must be self-contained. Extract shared logic to hooks/, utils/, or components/shared/.',
          },
        ],
      }],
    },
  },
];
```

### What the Rules Prevent

**Rule A: Registry isolation**
```javascript
// App.jsx
import { features } from './data/registry';  // ERROR: bloats main bundle
import { getRoutableFeatures } from './data/routeManifest';  // OK: lightweight
```

**Rule B: Feature isolation**
```javascript
// src/pages/features/DashboardPage.jsx
import { helpers } from './AnalyticsPage';  // ERROR: cross-feature coupling
import { formatNumber } from '../../utils/formatters';  // OK: shared utility
```

### Adding Your Own Boundaries

As your app grows, you may want to enforce additional boundaries:

```javascript
// Example: Prevent components from importing page-level code
{
  target: './src/components/**',
  from: './src/pages/**',
  message: 'Components must not import from pages. Pass data via props.',
},
```

---

## Auditing Bundle Size

The template includes `rollup-plugin-visualizer` for visual bundle analysis:

```bash
# Generate a visual treemap of your bundle
ANALYZE=true npm run build
# Opens an interactive visualization in your browser
```

**What to look for:**
- Large chunks in the main bundle that should be lazy-loaded
- Duplicate dependencies across chunks
- Unexpectedly large third-party libraries

---

## Common Violations and Fixes

### "I need registry data in a component that's always visible"

**Wrong:** Import registry eagerly.
```javascript
// Navbar.jsx (always rendered)
import { features } from '../data/registry';  // Pulls 50KB+ into main bundle
```

**Right:** Lazy-load the component, or fetch registry data dynamically.
```javascript
// Option 1: Lazy-load the entire component
const Navbar = lazy(() => import('./components/layout/Navbar'));

// Option 2: Dynamic import inside a useEffect
useEffect(() => {
  import('../data/registry').then(mod => {
    setFeatures(mod.features);
  });
}, []);
```

### "Two features share the same utility function"

**Wrong:** One feature imports from the other.
```javascript
// src/pages/features/ChartPage.jsx
import { parseCSV } from './DataImportPage';  // ESLint error
```

**Right:** Extract to shared utilities.
```javascript
// src/utils/csv.js
export function parseCSV(text) { /* ... */ }

// Both features import from utils
import { parseCSV } from '../../utils/csv';
```

### "I added a new shared component and the bundle grew"

Check if the component is imported by an eagerly-loaded module. If it's only used in lazy-loaded pages, it won't affect the main bundle. Use the bundle visualizer to confirm.

---

## Chunk Error Recovery

When you deploy a new version, users with stale browser tabs may try to load chunks that no longer exist. The template includes a `ChunkErrorBoundary` that:

1. Catches `ChunkLoadError` and dynamic import failures
2. Automatically reloads the page once
3. Shows a friendly "new version available" message if the reload doesn't fix it
4. Uses `sessionStorage` to prevent infinite reload loops

```jsx
<ChunkErrorBoundary>
  <Suspense fallback={<LoadingSpinner />}>
    <Routes>
      {/* ... */}
    </Routes>
  </Suspense>
</ChunkErrorBoundary>
```

This is critical for any SPA with lazy-loaded routes and continuous deployment.
