import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <h1 className="text-6xl font-bold text-brand-600 mb-4">404</h1>
      <h2 className="text-xl font-semibold text-brand-100 mb-2">Page not found</h2>
      <p className="text-brand-300 mb-6">The page you're looking for doesn't exist.</p>
      <Link
        to="/"
        className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors"
      >
        Go home
      </Link>
    </div>
  );
}
