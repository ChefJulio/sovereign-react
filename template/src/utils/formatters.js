/**
 * Number, date, and file size formatting utilities.
 */

/**
 * Format a number with commas as thousands separator.
 * @param {number} num
 * @param {number} decimals - Decimal places (default: auto)
 */
export function formatNumber(num, decimals) {
  if (num === null || num === undefined || isNaN(num)) return '';
  const options = decimals !== undefined
    ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
    : {};
  return Number(num).toLocaleString('en-US', options);
}

/**
 * Format bytes into human-readable string.
 * @param {number} bytes
 * @param {number} decimals - Decimal places (default 1)
 */
export function formatFileSize(bytes, decimals = 1) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(decimals)} ${sizes[i]}`;
}

/**
 * Format a percentage value.
 * @param {number} value - Value between 0 and 1 (or 0-100 if isPercent=true)
 * @param {number} decimals - Decimal places (default 1)
 * @param {boolean} isPercent - Whether value is already a percentage (default false)
 */
export function formatPercent(value, decimals = 1, isPercent = false) {
  const pct = isPercent ? value : value * 100;
  return `${pct.toFixed(decimals)}%`;
}

/**
 * Format a date/timestamp into a locale-aware string.
 * @param {Date|string|number} date
 * @param {object} options - Intl.DateTimeFormat options
 */
export function formatDate(date, options = {}) {
  const d = date instanceof Date ? date : new Date(date);
  const defaults = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  };
  return new Intl.DateTimeFormat('en-US', defaults).format(d);
}

/**
 * Format a date/timestamp with time.
 * @param {Date|string|number} date
 */
export function formatDateTime(date) {
  return formatDate(date, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Format milliseconds into a readable duration (e.g., "2h 15m 30s").
 * @param {number} ms - Duration in milliseconds
 */
export function formatDuration(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (seconds > 0 || parts.length === 0) parts.push(`${seconds}s`);

  return parts.join(' ');
}
