import React from 'react';
import { Download } from 'lucide-react';

const DownloadButton = ({
  data,
  filename = 'download',
  mimeType = 'text/plain',
  label = 'Download',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
}) => {
  const handleDownload = () => {
    if (!data) return;

    const blob = data instanceof Blob
      ? data
      : new Blob([data], { type: mimeType });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus-visible:ring-gray-500',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-500',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={disabled || !data}
      className={`inline-flex items-center gap-2 font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <Download className="w-4 h-4" />
      {label}
    </button>
  );
};

export default DownloadButton;
