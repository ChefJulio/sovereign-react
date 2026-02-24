import React from 'react';
import Button from './Button';
import { Download, AlertCircle } from 'lucide-react';

const BatchPreviewGrid = ({
  results,
  validCount,
  errorCount,
  onDownloadZip,
  zipping,
  generating,
}) => {
  if (generating) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <p className="text-sm text-gray-500 dark:text-brand-400">Generating...</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <div className="w-64 h-40 rounded-lg border-2 border-dashed border-gray-300 dark:border-brand-500 flex items-center justify-center text-sm text-gray-400">
          Batch preview
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Summary bar */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <p className="text-sm text-gray-600 dark:text-brand-400">
          {validCount} of {results.length} items generated
          {errorCount > 0 && (
            <span className="text-red-500 dark:text-red-400 ml-1">
              ({errorCount} {errorCount === 1 ? 'error' : 'errors'})
            </span>
          )}
        </p>
        {validCount > 0 && (
          <Button onClick={onDownloadZip} disabled={zipping}>
            <Download className="w-4 h-4 mr-1" />
            {zipping ? 'Zipping...' : `Download ZIP (${validCount})`}
          </Button>
        )}
      </div>

      {/* Scrollable grid */}
      <div className="max-h-[500px] overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {results.map((result, i) => (
            <div
              key={i}
              className={`p-3 rounded-lg border ${
                result.error
                  ? 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20'
                  : 'border-gray-200 dark:border-brand-600 bg-white dark:bg-brand-800'
              }`}
            >
              {result.dataUrl ? (
                <img
                  src={result.dataUrl}
                  alt={`Item: ${result.value}`}
                  className="w-full h-auto"
                  loading="lazy"
                />
              ) : (
                <div className="flex items-center gap-2 py-4 px-2">
                  <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                  <p className="text-sm text-red-600 dark:text-red-400">{result.error}</p>
                </div>
              )}
              <p className="text-xs text-gray-500 dark:text-brand-400 mt-1 truncate font-mono">
                {result.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BatchPreviewGrid;
