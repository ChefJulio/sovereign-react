import importPlugin from 'eslint-plugin-import-x';
import reactHooksPlugin from 'eslint-plugin-react-hooks';

export default [
  {
    files: ['src/**/*.{js,jsx}'],
    linterOptions: {
      reportUnusedDisableDirectives: 'off',
    },
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      'import-x': importPlugin,
      'react-hooks': reactHooksPlugin,
    },
    rules: {
      'react-hooks/exhaustive-deps': 'off',

      // ---------------------------------------------------------------
      // IMPORT BOUNDARY ENFORCEMENT
      //
      // These rules mechanically prevent architectural violations that
      // would bloat the main bundle or create cross-feature coupling.
      // See docs/bundle-discipline.md for rationale.
      // ---------------------------------------------------------------
      'import-x/no-restricted-paths': ['error', {
        zones: [
          // Rule A: Eagerly-loaded modules cannot import registry.js
          // registry.js contains icons and metadata (~50-100KB+).
          // It must stay out of the main bundle.
          {
            target: './src/main.jsx',
            from: './src/data/registry.js',
            message: 'registry.js must not be imported in main.jsx (bloats main bundle). Use dynamic import() instead.',
          },
          {
            target: './src/App.jsx',
            from: './src/data/registry.js',
            message: 'registry.js must not be imported in App.jsx (bloats main bundle). Use routeManifest.js for routing data.',
          },
          {
            target: './src/data/routeManifest.js',
            from: './src/data/registry.js',
            message: 'routeManifest.js must not import registry.js. Keep routing data separate from metadata.',
          },

          // Rule B: Feature pages cannot import from each other.
          // Each feature must be self-contained for code splitting.
          // Extract shared logic to hooks/, utils/, or components/shared/.
          {
            target: './src/pages/features/**',
            from: './src/pages/features/**',
            message: 'Feature pages must be self-contained. Extract shared logic to src/hooks/, src/utils/, or src/components/shared/.',
          },
        ],
      }],
    },
  },
];
