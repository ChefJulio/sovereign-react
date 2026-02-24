import { useState, useCallback } from 'react';
import Card from '../../components/shared/Card';
import Button from '../../components/shared/Button';
import FileUpload from '../../components/shared/FileUpload';
import CopyButton from '../../components/shared/CopyButton';
import Alert from '../../components/shared/Alert';

/**
 * Example feature demonstrating:
 * - File upload with validation (FileUpload component)
 * - Client-side file processing (no server)
 * - Output display with copy functionality
 * - Error handling patterns
 */
export default function ExampleFileProcessorPage() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState('');

  const handleFile = useCallback((file) => {
    setError(null);
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        // Example processing: count lines, words, and characters
        const lines = text.split('\n');
        const words = text.split(/\s+/).filter(Boolean);
        setResult({
          lines: lines.length,
          words: words.length,
          characters: text.length,
          preview: text.slice(0, 500),
        });
      } catch (err) {
        setError('Failed to process file: ' + err.message);
      }
    };
    reader.onerror = () => setError('Failed to read file.');
    reader.readAsText(file);
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-2">File Processor</h1>
      <p className="text-brand-300 mb-6">Upload a text file to analyze its contents. Everything happens in your browser.</p>

      <Card title="Upload" className="mb-4">
        <FileUpload
          accept=".txt,.md,.csv,.json,.js,.jsx,.ts,.tsx,.html,.css"
          maxSize={5 * 1024 * 1024}
          onFile={handleFile}
        >
          Drop a text file here or click to browse
        </FileUpload>
      </Card>

      {error && (
        <Alert variant="error" className="mb-4">
          {error}
        </Alert>
      )}

      {result && (
        <Card title={`Results: ${fileName}`}>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-400">{result.lines.toLocaleString()}</div>
              <div className="text-xs text-brand-400">Lines</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-400">{result.words.toLocaleString()}</div>
              <div className="text-xs text-brand-400">Words</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-400">{result.characters.toLocaleString()}</div>
              <div className="text-xs text-brand-400">Characters</div>
            </div>
          </div>

          {result.preview && (
            <div className="border-t border-brand-700 pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-brand-300">Preview (first 500 chars)</span>
                <CopyButton text={result.preview} />
              </div>
              <pre className="text-xs text-brand-200 bg-brand-900 rounded p-3 overflow-x-auto whitespace-pre-wrap">
                {result.preview}
              </pre>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
