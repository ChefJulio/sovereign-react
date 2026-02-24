import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import copy from 'copy-to-clipboard';

const CopyButton = ({
  text,
  label = 'Copy',
  size = 'md',
  variant = 'secondary',
  className = ''
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (copy(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100'
  };

  return (
    <button
      onClick={handleCopy}
      className={`inline-flex items-center gap-2 font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 ${variants[variant]} ${sizes[size]} ${className}`}
      aria-label={copied ? 'Copied' : label}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
};

export default CopyButton;
