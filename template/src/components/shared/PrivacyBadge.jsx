import { ShieldCheck } from 'lucide-react';

/**
 * Privacy trust badge.
 * Renders indexable text reinforcing a privacy-first value prop.
 */
const PrivacyBadge = () => (
  <div className="mt-10 flex items-start gap-3 p-4 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900">
    <ShieldCheck className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
    <div>
      <p className="text-sm font-medium text-green-800 dark:text-green-300">
        100% Private
      </p>
      <p className="text-sm text-green-700 dark:text-green-400 mt-0.5">
        This tool runs entirely in your browser. No data is uploaded to any server -- your information never leaves your device.
      </p>
    </div>
  </div>
);

export default PrivacyBadge;
