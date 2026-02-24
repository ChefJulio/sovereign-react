import React from 'react';
import { AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';

const variants = {
  info: {
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-200 dark:border-blue-800',
    text: 'text-blue-700 dark:text-blue-300',
    icon: Info,
  },
  warning: {
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    border: 'border-amber-200 dark:border-amber-800',
    text: 'text-amber-700 dark:text-amber-300',
    icon: AlertTriangle,
  },
  success: {
    bg: 'bg-green-50 dark:bg-green-900/20',
    border: 'border-green-200 dark:border-green-800',
    text: 'text-green-700 dark:text-green-300',
    icon: CheckCircle,
  },
  error: {
    bg: 'bg-red-50 dark:bg-red-900/20',
    border: 'border-red-200 dark:border-red-800',
    text: 'text-red-700 dark:text-red-300',
    icon: XCircle,
  },
};

/**
 * Persistent alert/notification box. Use for inline messages that stay visible.
 * For transient feedback, use Toast instead.
 *
 * @param {object} props
 * @param {'info'|'warning'|'success'|'error'} [props.variant='info'] - Alert style
 * @param {string} [props.title] - Optional bold title
 * @param {string|React.ReactNode} props.children - Alert message content
 * @param {boolean} [props.showIcon=true] - Show variant icon
 * @param {string} [props.className] - Additional className
 */
const Alert = ({
  variant = 'info',
  title,
  children,
  showIcon = true,
  className = '',
}) => {
  const v = variants[variant] || variants.info;
  const IconComponent = v.icon;

  return (
    <div className={`flex gap-3 rounded-lg border p-3 ${v.bg} ${v.border} ${className}`}>
      {showIcon && (
        <IconComponent className={`w-5 h-5 flex-shrink-0 mt-0.5 ${v.text}`} />
      )}
      <div className={`text-sm ${v.text}`}>
        {title && <p className="font-semibold mb-1">{title}</p>}
        {typeof children === 'string' ? <p>{children}</p> : children}
      </div>
    </div>
  );
};

export default Alert;
