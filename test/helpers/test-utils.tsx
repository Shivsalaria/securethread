import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';

// Helper to create a mock store for isolated component tests
export const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      profile: (state = {}) => state,
      subprofile: (state = {}) => state,
      notes: (state = {}) => state,
      md: (state = {}) => state,
      mitre: (state = {}) => state,
      attackPlan: (state = {}) => state,
      toolSuggestion: (state = {}) => state,
      analytics: (state = {}) => state,
      ...initialState,
    },
  });
};

// Create a default mock store for tests
const mockStore = createMockStore();

// Custom render function that includes Redux Provider and Router
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={mockStore}>
      <BrowserRouter>
        {children}
      </BrowserRouter>
    </Provider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: AllTheProviders, ...options });

// Re-export everything
export * from '@testing-library/react';
export { customRender as render };

// Mock data helpers
export const mockProfile = {
  id: '1',
  name: 'Test Profile',
  target: 'Test Target',
  _id: 'test-id-123',
};

export const mockUser = {
  email: 'test@example.com',
  password: 'password123',
};

