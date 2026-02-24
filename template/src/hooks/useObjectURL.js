import { useState, useCallback, useEffect, useRef } from 'react';

/**
 * Manages a single object URL with automatic cleanup.
 *
 * Revokes the previous URL when a new one is created, and revokes
 * on component unmount to prevent memory leaks.
 *
 * Usage:
 *   const [previewUrl, setPreview] = useObjectURL();
 *   // Pass a Blob or File to create a URL:
 *   setPreview(file);
 *   // Pass null to clear:
 *   setPreview(null);
 *   // URL is revoked automatically on unmount or replacement.
 */
export default function useObjectURL() {
  const [url, setUrlState] = useState(null);
  const urlRef = useRef(null);

  const setUrl = useCallback((blobOrFile) => {
    // Revoke previous URL
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current);
      urlRef.current = null;
    }
    if (!blobOrFile) {
      setUrlState(null);
      return null;
    }
    const newUrl = URL.createObjectURL(blobOrFile);
    urlRef.current = newUrl;
    setUrlState(newUrl);
    return newUrl;
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current);
      }
    };
  }, []);

  return [url, setUrl];
}
