import { useState, useCallback, useRef } from 'react';

/**
 * Copy-to-clipboard with feedback state.
 * Falls back to document.execCommand when Clipboard API is unavailable.
 *
 * @returns {{ copy: function, copied: boolean, error: string|null }}
 */
export function useClipboard() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);
  const timeoutRef = useRef(null);

  const copy = useCallback(async (text) => {
    setError(null);

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback for HTTP or older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      setCopied(true);

      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      setError('Failed to copy');
      setCopied(false);
    }
  }, []);

  return { copy, copied, error };
}
