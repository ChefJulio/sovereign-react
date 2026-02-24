import React, { useState, useRef, useCallback } from 'react';
import { Upload, X, FileIcon } from 'lucide-react';

const FileUpload = ({
  accept,
  maxSize,
  onFile,
  multiple = false,
  className = '',
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState(null);
  const inputRef = useRef(null);

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const validateAndEmit = useCallback(
    (file) => {
      setError(null);

      if (maxSize && file.size > maxSize) {
        setError(`File too large (max ${formatSize(maxSize)})`);
        return;
      }

      if (accept) {
        const acceptedTypes = accept.split(',').map((t) => t.trim());
        const matches = acceptedTypes.some((type) => {
          if (type.startsWith('.')) {
            return file.name.toLowerCase().endsWith(type.toLowerCase());
          }
          if (type.endsWith('/*')) {
            return file.type.startsWith(type.replace('/*', '/'));
          }
          return file.type === type;
        });
        if (!matches) {
          setError('File type not accepted');
          return;
        }
      }

      setFileName(file.name);
      onFile?.(file);
    },
    [accept, maxSize, onFile]
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) validateAndEmit(file);
    },
    [validateAndEmit]
  );

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) validateAndEmit(file);
  };

  const handleClear = () => {
    setFileName(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className={`w-full ${className}`}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center px-6 py-8 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
          isDragging
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-gray-300 dark:border-brand-500 hover:border-gray-400 dark:hover:border-brand-400 bg-white dark:bg-brand-800'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
          className="hidden"
        />

        {fileName ? (
          <div className="flex items-center gap-3">
            <FileIcon className="w-8 h-8 text-blue-500" />
            <div className="text-sm text-gray-900 dark:text-white font-medium">
              {fileName}
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleClear();
              }}
              className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-brand-700 transition-colors"
              aria-label="Remove file"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        ) : (
          <>
            <Upload className="w-8 h-8 text-gray-400 dark:text-brand-500 mb-2" />
            <p className="text-sm text-gray-600 dark:text-brand-400">
              <span className="font-medium text-blue-600 dark:text-blue-400">
                Click to upload
              </span>{' '}
              or drag and drop
            </p>
            {(accept || maxSize) && (
              <p className="text-xs text-gray-400 dark:text-brand-500 mt-1">
                {accept && <span>{accept}</span>}
                {accept && maxSize && <span> - </span>}
                {maxSize && <span>Max {formatSize(maxSize)}</span>}
              </p>
            )}
          </>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
};

export default FileUpload;
