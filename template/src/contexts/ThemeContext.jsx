import { createContext, useContext } from 'react';

const ThemeContext = createContext();

// Dark mode is always on - class="dark" is hardcoded on <html> in index.html
// Clean up legacy theme key so it doesn't appear in Settings
localStorage.removeItem('app:global:theme');

export function ThemeProvider({ children }) {
  const value = {
    theme: 'dark',
    setTheme: () => {},
    toggleTheme: () => {},
    isSystemDefault: false,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
