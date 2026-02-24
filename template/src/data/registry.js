// Full feature metadata -- icons, descriptions, categories, tags.
// This file is LAZY-LOADED. It must never be imported by main.jsx,
// App.jsx, or routeManifest.js (ESLint enforces this).
//
// Consumers: Home page, search overlays, any component that needs
// feature display data.

import { Hash, FileUp } from 'lucide-react';

// --- Categories -----------------------------------------------------------

export const categories = [
  { id: 'examples', name: 'Examples', order: 0 },
  // Add your categories here
];

// --- Features -------------------------------------------------------------

export const features = [
  {
    id: 'counter',
    name: 'Counter',
    description: 'A simple counter with persistent state and undo/redo.',
    icon: Hash,
    category: 'examples',
    tags: ['counter', 'state', 'example'],
    status: 'stable',
  },
  {
    id: 'file-processor',
    name: 'File Processor',
    description: 'Example file upload and processing workflow.',
    icon: FileUp,
    category: 'examples',
    tags: ['file', 'upload', 'example'],
    status: 'stable',
  },
  // Add new features here. Each entry needs a matching routeManifest entry.
];

// --- Helpers --------------------------------------------------------------

export function getFeatureById(id) {
  return features.find(f => f.id === id);
}

export function getFeaturesByCategory(categoryId) {
  return features.filter(f => f.category === categoryId);
}

export function getCategoriesWithFeatures() {
  return categories.map(cat => ({
    ...cat,
    features: getFeaturesByCategory(cat.id),
  })).filter(cat => cat.features.length > 0);
}
