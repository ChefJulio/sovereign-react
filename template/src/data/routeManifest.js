import { lazy } from 'react';

// Lightweight routing manifest -- only id, path, component.
// No icons, descriptions, or categories. Kept in the main bundle.
// Full feature metadata lives in registry.js (lazy-loaded by consumers).
export const routeManifest = [
  { id: 'counter', path: '/counter', component: lazy(() => import('../pages/features/ExampleCounterPage')) },
  { id: 'file-processor', path: '/file-processor', component: lazy(() => import('../pages/features/ExampleFileProcessorPage')) },
  // Add new features here -- one line each.
  // Routing, the home page, and search update automatically.
];

/**
 * Returns all features that have an implemented component.
 * Features with `component: null` are planned but not yet built.
 */
export function getRoutableFeatures() {
  return routeManifest.filter(f => f.component !== null);
}
