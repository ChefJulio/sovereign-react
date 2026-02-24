/**
 * localStorage utilities with namespace support.
 *
 * All keys follow the pattern: app:{scope}:{key}
 * - app:global:theme
 * - app:calculator:history
 * - app:timer:presets
 */

const NAMESPACE = 'app';
const MIGRATION_KEY = `${NAMESPACE}:global:migrated`;

/**
 * One-time migration from old key format to namespaced format.
 * Runs on app startup, copies data from old keys, then removes old keys.
 *
 * Customize KEY_MIGRATIONS with your app's legacy keys.
 */
const KEY_MIGRATIONS = [
  // ['old-key-name', 'app:scope:new-key'],
];

export function runStorageMigration() {
  if (typeof window === 'undefined') return;

  try {
    if (localStorage.getItem(MIGRATION_KEY)) return;

    KEY_MIGRATIONS.forEach(([oldKey, newKey]) => {
      const value = localStorage.getItem(oldKey);
      if (value !== null) {
        localStorage.setItem(newKey, value);
        localStorage.removeItem(oldKey);
      }
    });

    localStorage.setItem(MIGRATION_KEY, '1');
  } catch (e) {
    // localStorage might be full or unavailable
  }
}

/**
 * Get total localStorage usage in bytes (approximate).
 */
export function getStorageSize() {
  let total = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key.startsWith(NAMESPACE + ':') || key === MIGRATION_KEY) continue;
      const value = localStorage.getItem(key);
      total += (key.length + value.length) * 2; // UTF-16 = 2 bytes per char
    }
  } catch (e) {
    // ignore
  }
  return total;
}

/**
 * Get localStorage usage for a specific scope (by scopeId prefix).
 */
export function getScopeStorageSize(scopeId) {
  const prefix = `${NAMESPACE}:${scopeId}:`;
  let total = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(prefix)) {
        const value = localStorage.getItem(key);
        total += (key.length + value.length) * 2;
      }
    }
  } catch (e) {
    // ignore
  }
  return total;
}

/**
 * Clear all localStorage data for a specific scope.
 */
export function clearScopeData(scopeId) {
  const prefix = `${NAMESPACE}:${scopeId}:`;
  try {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(prefix)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => localStorage.removeItem(key));
  } catch (e) {
    // ignore
  }
}

/**
 * Export all app localStorage data as a JSON object.
 */
export function exportAllData() {
  const data = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(NAMESPACE + ':')) {
        data[key] = localStorage.getItem(key);
      }
    }
  } catch (e) {
    // ignore
  }
  return data;
}

/**
 * Import previously exported data. Merges with existing data (overwrites matching keys).
 */
export function importData(data) {
  if (!data || typeof data !== 'object') return;
  try {
    Object.entries(data).forEach(([key, value]) => {
      if (key.startsWith(NAMESPACE + ':')) {
        localStorage.setItem(key, value);
      }
    });
  } catch (e) {
    // ignore
  }
}

/**
 * Format bytes into human-readable string.
 */
export function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
