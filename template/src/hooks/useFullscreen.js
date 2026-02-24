import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Fullscreen toggle for containers.
 *
 * Uses a CSS fixed-position overlay (instant, no browser animation).
 * Escape key exits. Body scroll is locked while active.
 *
 * @returns {{ ref: React.RefObject, isFullscreen: boolean, toggle: () => void }}
 */
export function useFullscreen() {
  const ref = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggle = useCallback(() => {
    if (!ref.current) return;
    setIsFullscreen(prev => !prev);
  }, []);

  // Escape key exits
  useEffect(() => {
    if (!isFullscreen) return;
    const handler = (e) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isFullscreen]);

  // Prevent page scroll while fullscreen
  useEffect(() => {
    if (!isFullscreen) return;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  return { ref, isFullscreen, toggle };
}
