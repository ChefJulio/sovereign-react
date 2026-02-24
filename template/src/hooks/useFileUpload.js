import { useState, useCallback } from 'react';

/**
 * File upload handling with validation and reading.
 *
 * @param {object} options
 * @param {string} options.accept - Accepted file types (e.g., 'image/*,.pdf')
 * @param {number} options.maxSize - Maximum file size in bytes
 * @param {string} options.readAs - How to read the file: 'dataURL', 'text', 'arrayBuffer' (default 'dataURL')
 * @returns {{ file, fileData, error, reset, handleFile }}
 */
export function useFileUpload(options = {}) {
  const { accept, maxSize, readAs = 'dataURL' } = options;

  const [file, setFile] = useState(null);
  const [fileData, setFileData] = useState(null);
  const [error, setError] = useState(null);

  const reset = useCallback(() => {
    setFile(null);
    setFileData(null);
    setError(null);
  }, []);

  const handleFile = useCallback(
    (inputFile) => {
      setError(null);
      setFileData(null);

      if (!inputFile) return;

      // Validate file size
      if (maxSize && inputFile.size > maxSize) {
        const sizeMB = (maxSize / (1024 * 1024)).toFixed(1);
        setError(`File too large (max ${sizeMB} MB)`);
        return;
      }

      // Validate file type
      if (accept) {
        const acceptedTypes = accept.split(',').map((t) => t.trim());
        const matches = acceptedTypes.some((type) => {
          if (type.startsWith('.')) {
            return inputFile.name.toLowerCase().endsWith(type.toLowerCase());
          }
          if (type.endsWith('/*')) {
            return inputFile.type.startsWith(type.replace('/*', '/'));
          }
          return inputFile.type === type;
        });
        if (!matches) {
          setError('File type not accepted');
          return;
        }
      }

      setFile(inputFile);

      // Read file contents
      const reader = new FileReader();
      reader.onerror = () => setError('Failed to read file');
      reader.onload = () => setFileData(reader.result);

      switch (readAs) {
        case 'text':
          reader.readAsText(inputFile);
          break;
        case 'arrayBuffer':
          reader.readAsArrayBuffer(inputFile);
          break;
        case 'dataURL':
        default:
          reader.readAsDataURL(inputFile);
          break;
      }
    },
    [accept, maxSize, readAs]
  );

  return { file, fileData, error, reset, handleFile };
}
