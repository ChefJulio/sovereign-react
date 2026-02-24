import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDebounce } from '../hooks/useDebounce';

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, 200);

  // Lazy-load the registry (heavy file with icons)
  useEffect(() => {
    import('../data/registry').then(mod => {
      setCategories(mod.getCategoriesWithFeatures());
    });
  }, []);

  // Filter features by search query
  const filteredCategories = debouncedQuery
    ? categories.map(cat => ({
        ...cat,
        features: cat.features.filter(f =>
          f.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
          f.description.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
          f.tags.some(t => t.toLowerCase().includes(debouncedQuery.toLowerCase()))
        ),
      })).filter(cat => cat.features.length > 0)
    : categories;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Sovereign App</h1>
        <p className="text-brand-300">All features run locally in your browser. Nothing leaves your device.</p>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto mb-8">
        <input
          type="text"
          placeholder="Search features..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-brand-800 border border-brand-600 text-brand-100 placeholder-brand-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent"
        />
      </div>

      {/* Feature Grid */}
      {filteredCategories.map(category => (
        <div key={category.id} className="mb-8">
          <h2 className="text-lg font-semibold text-brand-200 mb-4">{category.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {category.features.map(feature => (
              <Link
                key={feature.id}
                to={`/${feature.id}`}
                className="flex items-center gap-3 p-3 rounded-lg bg-brand-800 border border-brand-700 hover:border-accent-500 hover:bg-brand-750 transition-colors group"
              >
                {feature.icon && (
                  <feature.icon className="w-5 h-5 text-brand-400 group-hover:text-accent-400 transition-colors shrink-0" />
                )}
                <div className="min-w-0">
                  <div className="text-sm font-medium text-brand-100 truncate">{feature.name}</div>
                  <div className="text-xs text-brand-400 truncate">{feature.description}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}

      {filteredCategories.length === 0 && (
        <div className="text-center py-12 text-brand-400">
          {searchQuery ? 'No features match your search.' : 'Loading features...'}
        </div>
      )}
    </div>
  );
}
