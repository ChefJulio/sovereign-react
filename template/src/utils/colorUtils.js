/**
 * Color conversion utilities.
 * Eliminates duplicated hex/rgb conversion logic across tools.
 */

/**
 * Parse a hex color string to RGB components.
 * Accepts 3-char (#RGB), 6-char (#RRGGBB), and 8-char (#RRGGBBAA) formats.
 * @param {string} hex - Hex color string (with or without #)
 * @returns {{ r: number, g: number, b: number, a?: number }}
 */
export function hexToRgb(hex) {
  let h = hex.replace('#', '');
  // Expand shorthand (#RGB -> #RRGGBB)
  if (h.length === 3) {
    h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  }
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  if (h.length === 8) {
    const a = parseInt(h.substring(6, 8), 16);
    return { r, g, b, a };
  }
  return { r, g, b };
}

/**
 * Convert RGB components to a hex color string.
 * @param {number} r - Red (0-255)
 * @param {number} g - Green (0-255)
 * @param {number} b - Blue (0-255)
 * @returns {string} Hex string with # prefix (e.g., "#ff0000")
 */
export function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('');
}

/**
 * Convert RGB to HSL.
 * @param {number} r - Red (0-255)
 * @param {number} g - Green (0-255)
 * @param {number} b - Blue (0-255)
 * @returns {{ h: number, s: number, l: number }} h: 0-360, s: 0-100, l: 0-100
 */
export function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

/**
 * Shift a hex color lighter or darker.
 * @param {string} hex - Hex color string
 * @param {number} amount - Positive = lighter, negative = darker
 * @returns {string} Shifted hex color
 */
export function shiftColor(hex, amount) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(
    Math.max(0, Math.min(255, r + amount)),
    Math.max(0, Math.min(255, g + amount)),
    Math.max(0, Math.min(255, b + amount))
  );
}
