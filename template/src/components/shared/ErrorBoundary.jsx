import { Component } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

/**
 * Error boundary component. Wraps routes or sections so that a crash
 * in one area doesn't take down the entire app. Provides a user-friendly
 * fallback with retry and home navigation.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-4">
          <div className="max-w-md w-full text-center space-y-4">
            <AlertTriangle className="w-12 h-12 mx-auto text-amber-500" />
            <h2 className="text-xl font-semibold text-gray-800 dark:text-brand-200">
              Something went wrong
            </h2>
            <p className="text-sm text-gray-600 dark:text-brand-400">
              An unexpected error occurred. Try reloading, or head back to the home page.
            </p>
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <pre className="text-left text-xs bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 p-3 rounded-lg overflow-auto max-h-32">
                {this.state.error.message}
              </pre>
            )}
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={this.handleRetry}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                <RotateCcw className="w-4 h-4" />
                Try again
              </button>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-brand-700 text-gray-700 dark:text-brand-300 rounded-lg hover:bg-gray-200 dark:hover:bg-brand-600 transition-colors text-sm font-medium"
              >
                <Home className="w-4 h-4" />
                Home
              </Link>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
