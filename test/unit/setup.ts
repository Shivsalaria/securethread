/// <reference types="vitest" />
/// <reference types="@testing-library/jest-dom" />

import { afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

// Cleanup after each test
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

// Global test setup
beforeEach(() => {
  // Reset any global state if needed
  vi.clearAllMocks();
});

