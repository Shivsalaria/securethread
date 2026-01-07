import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import ToolSuggestionDrawer from '@/components/common/ToolSuggestionDrawer';
import * as toolSuggestionThunk from '@/redux/asyncthunk/toolSuggestion';

// Mock tool suggestion thunk
vi.mock('@/redux/asyncthunk/toolSuggestion', () => ({
  fetchToolSuggestion: vi.fn().mockResolvedValue({
    type: 'toolSuggestion/fetch/fulfilled',
    payload: {
      suggestions: 'Use x64dbg for debugging evasion',
      technique_name: 'Debugger Evasion',
      pathKey: '/defenseEvasion/debugger-evasion',
    },
  }),
  fetchToolSuggestionHistory: vi.fn().mockResolvedValue({
    type: 'toolSuggestion/fetchHistory/fulfilled',
    payload: [],
  }),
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

describe('Tool Suggestion Flow - Integration Test', () => {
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

  it('should complete tool suggestion request flow', async () => {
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
      expect(screen.getByPlaceholderText(/describe target context/i)).toBeInTheDocument();
    });

    // Enter target context
    const contextInput = screen.getByPlaceholderText(/describe target context/i);
    await user.type(contextInput, 'Windows 10 system with Windows Defender');

    // Submit
    const submitButton = screen.getByRole('button', { name: /request suggestions|submit/i });
    await user.click(submitButton);

    // Should fetch tool suggestions
    await waitFor(() => {
      expect(toolSuggestionThunk.fetchToolSuggestion).toHaveBeenCalled();
    });

    // Should fetch history after submission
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
                suggestions: 'Use x64dbg',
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

    // Open drawer
    const triggerButton = screen.getByRole('button', { name: /tool suggestion/i });
    await user.click(triggerButton);

    // Should display history
    await waitFor(() => {
      expect(screen.getByText(/x64dbg/i)).toBeInTheDocument();
    });
  });
});

