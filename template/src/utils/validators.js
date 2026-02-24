/**
 * Input validation helpers.
 */

/** Check if a value is a finite number (or a string that parses to one). */
export function isNumber(value) {
  if (value === '' || value === null || value === undefined) return false;
  return !isNaN(Number(value)) && isFinite(Number(value));
}

/** Check if a string is valid hexadecimal. */
export function isHex(value) {
  return /^[0-9a-fA-F]+$/.test(value);
}

/** Check if a string is valid JSON. */
export function isValidJSON(value) {
  try {
    JSON.parse(value);
    return true;
  } catch {
    return false;
  }
}

/** Check if a string is a valid URL. */
export function isValidURL(value) {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

/** Check if a string is a valid email (basic check). */
export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Check if a string is a valid hex color (#RGB, #RRGGBB, #RRGGBBAA). */
export function isValidHexColor(value) {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(value);
}

/** Check if a string is not empty (after trimming whitespace). */
export function isNotEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/** Clamp a number between min and max. */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
