/// <reference types="vitest/globals" />
/// <reference types="@testing-library/jest-dom" />

import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import ToolSuggestionDrawer from '@/components/common/ToolSuggestionDrawer';
import * as toolSuggestionThunk from '@/redux/asyncthunk/toolSuggestion';

// Mock tool suggestion thunk
vi.mock('@/redux/asyncthunk/toolSuggestion', () => ({
  fetchToolSuggestion: vi.fn(),
  fetchToolSuggestionHistory: vi.fn(),
}));

// Mock useLocation
const mockLocation = { pathname: '/defenseEvasion/debugger-evasion' };
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useLocation: () => mockLocation,
  };
});

describe('ToolSuggestionDrawer Component - Unit Test', () => {
  let mockStore: ReturnType<typeof configureStore>;

  beforeEach(() => {
    mockStore = configureStore({
      reducer: {
        toolSuggestion: (state = {
          historyByPath: {},
          loadingByPath: {},
          errorsByPath: {},
        }) => state,
        profile: (state = {
          activeProfile: 'Test Profile',
          profiles: [{ _id: 'profile-123', name: 'Test Profile' }],
        }) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = {}) => state,
        mitre: (state = {}) => state,
        attackPlan: (state = {}) => state,
        analytics: (state = {}) => state,
      },
    });
    vi.clearAllMocks();
  });

  it('should render tool suggestion drawer', () => {
    render(
      <Provider store={mockStore}>
        <ToolSuggestionDrawer />
      </Provider>
    );

    expect(screen.getByText(/tool suggestion/i)).toBeInTheDocument();
  });

  it('should not render when disabled', () => {
    const { container } = render(
      <Provider store={mockStore}>
        <ToolSuggestionDrawer disabled={true} />
      </Provider>
    );

    expect(container.firstChild).toBeNull();
  });

  it('should open drawer on trigger click', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ToolSuggestionDrawer />
      </Provider>
    );

    const triggerButton = screen.getByRole('button', { name: /tool suggestion/i });
    await user.click(triggerButton);

    await waitFor(() => {
      expect(screen.getByText(/request tool suggestions/i)).toBeInTheDocument();
    });
  });

  it('should display target context input', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ToolSuggestionDrawer />
      </Provider>
    );

    const triggerButton = screen.getByRole('button', { name: /tool suggestion/i });
    await user.click(triggerButton);

    await waitFor(() => {
      const contextInput = screen.getByPlaceholderText(/describe target context/i);
      expect(contextInput).toBeInTheDocument();
    });
  });

  it('should submit tool suggestion request', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ToolSuggestionDrawer />
      </Provider>
    );

    // Open drawer
    const triggerButton = screen.getByRole('button', { name: /tool suggestion/i });
    await user.click(triggerButton);

    await waitFor(() => {
      const contextInput = screen.getByPlaceholderText(/describe target context/i);
      expect(contextInput).toBeInTheDocument();
    });

    // Enter target context
    const contextInput = screen.getByPlaceholderText(/describe target context/i);
    await user.type(contextInput, 'Windows 10 system with antivirus');

    // Submit
    const submitButton = screen.getByRole('button', { name: /request suggestions|submit/i });
    await user.click(submitButton);

    expect(toolSuggestionThunk.fetchToolSuggestion).toHaveBeenCalled();
  });

  it('should show error when target context is empty', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ToolSuggestionDrawer />
      </Provider>
    );

    // Open drawer
    const triggerButton = screen.getByRole('button', { name: /tool suggestion/i });
    await user.click(triggerButton);

    await waitFor(() => {
      const submitButton = screen.getByRole('button', { name: /request suggestions|submit/i });
      expect(submitButton).toBeInTheDocument();
    });

    // Submit without context
    const submitButton = screen.getByRole('button', { name: /request suggestions|submit/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/please describe/i)).toBeInTheDocument();
    });
  });

  it('should fetch suggestion history on open', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ToolSuggestionDrawer />
      </Provider>
    );

    const triggerButton = screen.getByRole('button', { name: /tool suggestion/i });
    await user.click(triggerButton);

    await waitFor(() => {
      expect(toolSuggestionThunk.fetchToolSuggestionHistory).toHaveBeenCalled();
    });
  });

  it('should display suggestion history', async () => {
    const storeWithHistory = configureStore({
      reducer: {
        toolSuggestion: (state = {
          historyByPath: {
            '/defenseEvasion/debugger-evasion': [
              {
                suggestions: 'Use x64dbg for debugging',
                technique_name: 'Debugger Evasion',
                created_at: '2024-01-01T10:00:00Z',
              },
            ],
          },
          loadingByPath: {},
          errorsByPath: {},
        }) => state,
        profile: (state = {
          activeProfile: 'Test Profile',
          profiles: [{ _id: 'profile-123', name: 'Test Profile' }],
        }) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = {}) => state,
        mitre: (state = {}) => state,
        attackPlan: (state = {}) => state,
        analytics: (state = {}) => state,
      },
    });

    const user = userEvent.setup();
    render(
      <Provider store={storeWithHistory}>
        <ToolSuggestionDrawer />
      </Provider>
    );

    const triggerButton = screen.getByRole('button', { name: /tool suggestion/i });
    await user.click(triggerButton);

    await waitFor(() => {
      expect(screen.getByText(/x64dbg/i)).toBeInTheDocument();
    });
  });
});

