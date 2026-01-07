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

// Integration test specific setup
beforeEach(() => {
  // Setup for integration tests
  // Mock external services, APIs, etc.
  vi.clearAllMocks();
});

