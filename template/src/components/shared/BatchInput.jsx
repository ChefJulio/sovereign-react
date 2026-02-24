import React, { useRef } from 'react';
import ModeToggle from './ModeToggle';
import Textarea from './Textarea';
import Input from './Input';
import Toggle from './Toggle';
import { Upload, FileText } from 'lucide-react';

const BATCH_INPUT_MODES = [
  { value: 'list', label: 'List' },
  { value: 'range', label: 'Range' },
  { value: 'csv', label: 'CSV' },
];

const BatchInput = ({
  batchInputMode,
  setBatchInputMode,
  placeholder,
  // List
  batchListText,
  setBatchListText,
  // Range
  rangePrefix,
  setRangePrefix,
  rangeStart,
  setRangeStart,
  rangeEnd,
  setRangeEnd,
  rangePadding,
  setRangePadding,
  // CSV
  csvValues,
  csvFilename,
  parseCsvFile,
}) => {
  const fileInputRef = useRef(null);

  return (
    <div className="space-y-3">
      <ModeToggle
        options={BATCH_INPUT_MODES}
        value={batchInputMode}
        onChange={setBatchInputMode}
        size="sm"
      />

      {batchInputMode === 'list' && (
        <Textarea
          label="Values (one per line)"
          value={batchListText}
          onChange={(e) => setBatchListText(e.target.value)}
          placeholder={`Enter one value per line:\n${placeholder || 'ABC-001\nABC-002\nABC-003'}`}
          rows={8}
          monospace
        />
      )}

      {batchInputMode === 'range' && (
        <div className="space-y-3">
          <Input
            label="Prefix (optional)"
            value={rangePrefix}
            onChange={(e) => setRangePrefix(e.target.value)}
            placeholder="e.g. SKU-"
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Start"
              type="number"
              value={rangeStart}
              onChange={(e) => setRangeStart(Number(e.target.value))}
              min={0}
            />
            <Input
              label="End"
              type="number"
              value={rangeEnd}
              onChange={(e) => setRangeEnd(Number(e.target.value))}
              min={0}
            />
          </div>
          <Toggle
            label="Zero-pad numbers"
            checked={rangePadding}
            onChange={setRangePadding}
          />
          <p className="text-xs text-gray-500 dark:text-brand-400">
            Preview: {rangePrefix}
            {rangePadding ? String(rangeStart).padStart(String(rangeEnd).length, '0') : rangeStart}
            {' ... '}
            {rangePrefix}{rangeEnd}
            {' '}({Math.max(0, rangeEnd - rangeStart + 1)} items)
          </p>
        </div>
      )}

      {batchInputMode === 'csv' && (
        <div className="space-y-3">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center px-6 py-8 border-2 border-dashed rounded-xl cursor-pointer transition-colors border-gray-300 dark:border-brand-500 hover:border-gray-400 dark:hover:border-brand-400 bg-white dark:bg-brand-800"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.txt"
              onChange={(e) => {
                if (e.target.files[0]) parseCsvFile(e.target.files[0]);
                e.target.value = '';
              }}
              className="hidden"
            />
            <Upload className="w-8 h-8 text-gray-400 dark:text-brand-500 mb-2" />
            <p className="text-sm text-gray-600 dark:text-brand-400">
              <span className="font-medium text-blue-600 dark:text-blue-400">Click to upload</span>{' '}
              a CSV or text file
            </p>
            <p className="text-xs text-gray-400 dark:text-brand-500 mt-1">
              First column will be used as values
            </p>
          </div>

          {csvValues.length > 0 && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 dark:bg-brand-800 border border-gray-200 dark:border-brand-600">
              <FileText className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-sm text-gray-700 dark:text-brand-300 truncate flex-1">
                {csvFilename}
              </span>
              <span className="text-xs text-gray-500 dark:text-brand-400 shrink-0">
                {csvValues.length} values
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BatchInput;
