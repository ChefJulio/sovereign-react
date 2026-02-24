import React, { useState, useRef, useCallback } from 'react';
import { Upload, X, FileIcon, Download, Archive } from 'lucide-react';

const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

/**
 * Helper to trigger a file download from a Blob.
 */
const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Reusable layout for file-in / file-out processing tools.
 *
 * Provides: multi-file drag-and-drop input, file list, progress bar,
 * output file list with individual download + "Download All as ZIP".
 *
 * The tool's specific controls are rendered via `children` between
 * the input and output sections.
 */
const FileProcessorLayout = ({
  accept,
  maxFiles = 10,
  maxFileSize,
  inputFiles,
  onFilesChange,
  outputFiles = [],
  processing = false,
  progress = 0,
  statusMessage = '',
  hideDropZone = false,
  children,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  // --- File validation & add --------------------------------------------------

  const validateAndAdd = useCallback(
    (fileList) => {
      setError(null);
      const incoming = Array.from(fileList);

      if (inputFiles.length + incoming.length > maxFiles) {
        setError(`Maximum ${maxFiles} files allowed`);
        return;
      }

      const accepted = [];
      for (const file of incoming) {
        if (maxFileSize && file.size > maxFileSize) {
          setError(`${file.name} exceeds ${formatSize(maxFileSize)} limit`);
          continue;
        }

        if (accept) {
          const types = accept.split(',').map((t) => t.trim());
          const ok = types.some((type) => {
            if (type.startsWith('.')) return file.name.toLowerCase().endsWith(type.toLowerCase());
            if (type.endsWith('/*')) return file.type.startsWith(type.replace('/*', '/'));
            return file.type === type;
          });
          if (!ok) {
            setError(`${file.name}: file type not accepted`);
            continue;
          }
        }

        accepted.push(file);
      }

      if (accepted.length > 0) {
        onFilesChange([...inputFiles, ...accepted]);
      }
    },
    [accept, maxFileSize, maxFiles, inputFiles, onFilesChange]
  );

  const removeFile = useCallback(
    (index) => {
      onFilesChange(inputFiles.filter((_, i) => i !== index));
    },
    [inputFiles, onFilesChange]
  );

  const clearAllFiles = useCallback(() => {
    onFilesChange([]);
    setError(null);
    if (inputRef.current) inputRef.current.value = '';
  }, [onFilesChange]);

  // --- Drag & drop handlers --------------------------------------------------

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files.length > 0) validateAndAdd(e.dataTransfer.files);
    },
    [validateAndAdd]
  );

  const handleChange = (e) => {
    if (e.target.files.length > 0) validateAndAdd(e.target.files);
    e.target.value = ''; // reset so same file can be re-added
  };

  // --- Download helpers ------------------------------------------------------

  const handleDownloadOne = (outFile) => {
    downloadBlob(outFile.blob, outFile.name);
  };

  const handleDownloadAll = async () => {
    if (outputFiles.length === 0) return;

    if (outputFiles.length === 1) {
      handleDownloadOne(outputFiles[0]);
      return;
    }

    const JSZip = (await import('jszip')).default;
    const zip = new JSZip();
    for (const f of outputFiles) {
      zip.file(f.name, f.blob);
    }
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    downloadBlob(zipBlob, 'processed-files.zip');
  };

  // --- Render ----------------------------------------------------------------

  return (
    <div className="space-y-6">
      {/* Drop zone -- hidden when hideDropZone is true (e.g. single-file tools after upload) */}
      {!hideDropZone && (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => !processing && inputRef.current?.click()}
          className={`relative flex flex-col items-center justify-center px-6 py-10 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
            processing ? 'opacity-50 cursor-not-allowed' :
            isDragging
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-gray-300 dark:border-brand-500 hover:border-gray-400 dark:hover:border-brand-400 bg-white dark:bg-brand-800'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            multiple
            onChange={handleChange}
            className="hidden"
            disabled={processing}
          />
          <Upload className="w-10 h-10 text-gray-400 dark:text-brand-500 mb-2" />
          <p className="text-sm text-gray-600 dark:text-brand-400">
            <span className="font-medium text-blue-600 dark:text-blue-400">Click to upload</span>{' '}
            or drag and drop files
          </p>
          {(accept || maxFileSize) && (
            <p className="text-xs text-gray-400 dark:text-brand-500 mt-1">
              {accept && <span>{accept}</span>}
              {accept && maxFileSize && <span> · </span>}
              {maxFileSize && <span>Max {formatSize(maxFileSize)} per file</span>}
            </p>
          )}
        </div>
      )}

      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      {/* Input file list */}
      {inputFiles.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-brand-300">
              Input Files ({inputFiles.length})
            </label>
            <button
              onClick={clearAllFiles}
              disabled={processing}
              className="text-xs text-red-600 dark:text-red-400 hover:underline disabled:opacity-50"
            >
              Clear all
            </button>
          </div>
          <div className="space-y-1 max-h-[200px] overflow-y-auto">
            {inputFiles.map((file, i) => (
              <div
                key={`${file.name}-${i}`}
                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gray-50 dark:bg-brand-800"
              >
                <FileIcon className="w-4 h-4 text-gray-400 shrink-0" />
                <span className="text-sm text-gray-700 dark:text-brand-300 truncate flex-1">
                  {file.name}
                </span>
                <span className="text-xs text-gray-400 shrink-0">
                  {formatSize(file.size)}
                </span>
                <button
                  onClick={() => removeFile(i)}
                  disabled={processing}
                  className="p-0.5 rounded hover:bg-gray-200 dark:hover:bg-brand-700 disabled:opacity-50"
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="w-3.5 h-3.5 text-gray-400" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Feature-specific controls (children) */}
      {inputFiles.length > 0 && children}

      {/* Progress bar */}
      {processing && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-brand-400">{statusMessage || 'Processing...'}</span>
            <span className="font-mono text-gray-500 tabular-nums">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 dark:bg-brand-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Output files */}
      {outputFiles.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-brand-300">
              Output Files ({outputFiles.length})
            </label>
            {outputFiles.length > 1 && (
              <button
                onClick={handleDownloadAll}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                <Archive className="w-4 h-4" />
                Download All (ZIP)
              </button>
            )}
          </div>
          <div className="space-y-1 max-h-[300px] overflow-y-auto">
            {outputFiles.map((outFile, i) => (
              <div
                key={`${outFile.name}-${i}`}
                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
              >
                <FileIcon className="w-4 h-4 text-green-500 shrink-0" />
                <span className="text-sm text-gray-700 dark:text-brand-300 truncate flex-1">
                  {outFile.name}
                </span>
                <span className="text-xs text-gray-400 shrink-0">
                  {formatSize(outFile.blob.size)}
                </span>
                <button
                  onClick={() => handleDownloadOne(outFile)}
                  className="p-1 rounded hover:bg-green-100 dark:hover:bg-green-800 transition-colors"
                  aria-label={`Download ${outFile.name}`}
                >
                  <Download className="w-4 h-4 text-green-600 dark:text-green-400" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileProcessorLayout;
