import { Helmet } from 'react-helmet-async';

/**
 * Standard wrapper for feature pages.
 * Provides consistent spacing, title, description, and meta tags.
 */
export default function FeatureLayout({ title, description, appName = 'My App', children }) {
  return (
    <>
      {title && (
        <Helmet>
          <title>{title} | {appName}</title>
          {description && <meta name="description" content={description} />}
        </Helmet>
      )}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {title && (
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white">{title}</h1>
            {description && <p className="text-brand-300 mt-1">{description}</p>}
          </div>
        )}
        <div className="space-y-4">
          {children}
        </div>
      </div>
    </>
  );
}
