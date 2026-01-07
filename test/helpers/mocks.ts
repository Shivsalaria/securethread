import { vi } from 'vitest';

// Mock Redux store
export const createMockReduxStore = (initialState = {}) => {
  return {
    getState: vi.fn(() => initialState),
    dispatch: vi.fn(),
    subscribe: vi.fn(() => vi.fn()),
    replaceReducer: vi.fn(),
  };
};

// Mock router
export const mockNavigate = vi.fn();
export const mockLocation = {
  pathname: '/',
  search: '',
  hash: '',
  state: null,
  key: 'default',
};

// Mock API responses
export const mockApiResponses = {
  success: { status: 200, data: { success: true } },
  error: { status: 400, data: { error: 'Bad Request' } },
  unauthorized: { status: 401, data: { error: 'Unauthorized' } },
};

// Mock localStorage
export const mockLocalStorage = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

