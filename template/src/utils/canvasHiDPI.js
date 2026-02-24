/**
 * Sync a canvas pixel buffer to its CSS display size for crisp rendering.
 *
 * Call at the top of every draw frame. It:
 * 1. Reads the canvas's actual CSS display dimensions
 * 2. Sets the pixel buffer to match (accounting for devicePixelRatio)
 * 3. Applies a transform so all drawing uses the original logical coordinates
 *
 * @param {HTMLCanvasElement} canvas
 * @param {number} logicalW - The game's logical width (e.g. 640)
 * @param {number} logicalH - The game's logical height (e.g. 480)
 * @returns {CanvasRenderingContext2D}
 */
export function syncCanvas(canvas, logicalW, logicalH) {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const pw = Math.round(rect.width * dpr);
  const ph = Math.round(rect.height * dpr);

  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }

  const ctx = canvas.getContext('2d');
  ctx.setTransform(pw / logicalW, 0, 0, ph / logicalH, 0, 0);
  return ctx;
}
