import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '../contexts/ThemeContext';
import { ToastProvider } from '../contexts/ToastContext';

/**
 * Custom render that wraps components with all providers.
 * Use this instead of @testing-library/react's render.
 */
function renderWithProviders(ui, options = {}) {
  function Wrapper({ children }) {
    return (
      <MemoryRouter>
        <ThemeProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </ThemeProvider>
      </MemoryRouter>
    );
  }

  return render(ui, { wrapper: Wrapper, ...options });
}

/**
 * Render a page component with all providers.
 */
function renderTool(component, options = {}) {
  return renderWithProviders(component, options);
}

export { renderWithProviders, renderTool };
export { default as userEvent } from '@testing-library/user-event';
export { screen, waitFor, act } from '@testing-library/react';
