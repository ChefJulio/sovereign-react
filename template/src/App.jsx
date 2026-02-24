import { Component, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LoadingSpinner from './components/shared/LoadingSpinner';
import { getRoutableFeatures } from './data/routeManifest';

// Lazy-load pages -- keeps registry.js out of the main bundle
const Home = lazy(() => import('./pages/Home'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Catches chunk load failures after new deploys and auto-reloads once
class ChunkErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    const isChunkError =
      error?.name === 'ChunkLoadError' ||
      error?.message?.includes('Failed to fetch dynamically imported module') ||
      error?.message?.includes('Loading chunk');

    if (isChunkError) {
      const reloadKey = 'app:chunk-reload';
      if (!sessionStorage.getItem(reloadKey)) {
        sessionStorage.setItem(reloadKey, '1');
        window.location.reload();
        return;
      }
      sessionStorage.removeItem(reloadKey);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
          <h2 className="text-xl font-semibold text-brand-100 mb-2">
            New version available
          </h2>
          <p className="text-brand-300 mb-4">
            The site was updated since your last visit. A quick refresh will fix this.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors"
          >
            Refresh page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Simple error boundary for individual feature pages
class FeatureErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-2xl mx-auto px-4 py-16 text-center">
          <h2 className="text-xl font-semibold text-brand-100 mb-2">Something went wrong</h2>
          <p className="text-brand-300 mb-4">{this.state.error?.message || 'An unexpected error occurred.'}</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors"
            >
              Try again
            </button>
            <Link
              to="/"
              className="px-4 py-2 bg-brand-700 text-brand-200 rounded-lg hover:bg-brand-600 transition-colors"
            >
              Go home
            </Link>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const features = getRoutableFeatures();

  return (
    <Router>
      <div className="min-h-screen bg-brand-950 text-brand-100">
        {/* Navigation -- customize or replace with your own */}
        <nav className="border-b border-brand-700 px-4 py-3">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link to="/" className="text-lg font-semibold text-white hover:text-accent-400 transition-colors">
              Sovereign App
            </Link>
          </div>
        </nav>

        <main className="flex-1">
          <ChunkErrorBoundary>
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<Home />} />

                {features.map(f => (
                  <Route
                    key={f.id}
                    path={f.path}
                    element={
                      <FeatureErrorBoundary key={f.id}>
                        <f.component />
                      </FeatureErrorBoundary>
                    }
                  />
                ))}

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ChunkErrorBoundary>
        </main>

        <footer className="px-4 py-4 text-center text-xs text-brand-400">
          <p>All features run 100% in your browser. Your data never leaves your device.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
