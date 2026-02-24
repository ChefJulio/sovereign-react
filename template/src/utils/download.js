/**
 * File download utilities.
 * Creates Blob URLs and triggers browser download.
 */

/**
 * Download text content as a file.
 * @param {string} content - File content
 * @param {string} filename - Download filename
 * @param {string} mimeType - MIME type (default 'text/plain')
 */
export function downloadText(content, filename, mimeType = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  downloadBlob(blob, filename);
}

/**
 * Download JSON data as a .json file.
 * @param {*} data - Data to serialize as JSON
 * @param {string} filename - Download filename
 */
export function downloadJSON(data, filename) {
  const content = JSON.stringify(data, null, 2);
  downloadText(content, filename, 'application/json');
}

/**
 * Download a Blob or File as a file.
 * @param {Blob} blob - Blob to download
 * @param {string} filename - Download filename
 */
export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Download a data URL (e.g., from canvas.toDataURL()) as a file.
 * @param {string} dataUrl - Data URL string
 * @param {string} filename - Download filename
 */
export function downloadDataURL(dataUrl, filename) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Download a canvas element as an image file.
 * Supports PNG, JPEG, and WebP formats.
 * @param {HTMLCanvasElement} canvas - Canvas element to export
 * @param {string} filename - Download filename (e.g., "image.png")
 * @param {string} [format='image/png'] - MIME type: 'image/png', 'image/jpeg', 'image/webp'
 * @param {number} [quality=0.92] - Quality for JPEG/WebP (0-1)
 */
export function downloadCanvas(canvas, filename, format = 'image/png', quality = 0.92) {
  if (canvas.toBlob) {
    canvas.toBlob((blob) => {
      if (blob) downloadBlob(blob, filename);
    }, format, quality);
  } else {
    // Fallback for older browsers
    downloadDataURL(canvas.toDataURL(format, quality), filename);
  }
}
