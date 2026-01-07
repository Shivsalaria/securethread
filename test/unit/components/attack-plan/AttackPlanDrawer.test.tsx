/// <reference types="vitest/globals" />
/// <reference types="@testing-library/jest-dom" />

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import AttackPlanDrawer from '@/components/layout/AttackPlanDrawer';
import * as attackPlanThunk from '@/redux/asyncthunk/attackPlan';

// Mock attack plan thunk
vi.mock('@/redux/asyncthunk/attackPlan', () => ({
  fetchAttackPlan: vi.fn(),
  fetchExistingAttackPlan: vi.fn(),
  refineAttackPlan: vi.fn(),
}));

describe('AttackPlanDrawer Component - Unit Test', () => {
  let mockStore: ReturnType<typeof configureStore>;

  const defaultProps = {
    isOpen: true,
    onOpenChange: vi.fn(),
    activeProfileId: 'profile-123',
    profileName: 'Test Profile',
    targetDescription: 'Test Target',
  };

  beforeEach(() => {
    mockStore = configureStore({
      reducer: {
        attackPlan: (state = {
          markdown: '',
          loading: false,
          generating: false,
          refining: false,
          error: null,
        }) => state,
        profile: (state = {}) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = {}) => state,
        mitre: (state = {}) => state,
        toolSuggestion: (state = {}) => state,
        analytics: (state = {}) => state,
      },
    });
    vi.clearAllMocks();
  });

  it('should render attack plan drawer when open', () => {
    render(
      <Provider store={mockStore}>
        <AttackPlanDrawer {...defaultProps} />
      </Provider>
    );

    expect(screen.getByText(/attack plan/i)).toBeInTheDocument();
  });

  it('should fetch existing attack plan when opened', () => {
    render(
      <Provider store={mockStore}>
        <AttackPlanDrawer {...defaultProps} />
      </Provider>
    );

    expect(attackPlanThunk.fetchExistingAttackPlan).toHaveBeenCalledWith({
      profileId: 'profile-123',
    });
  });

  it('should generate attack plan on button click', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <AttackPlanDrawer {...defaultProps} />
      </Provider>
    );

    const generateButton = screen.getByRole('button', { name: /generate/i });
    await user.click(generateButton);

    expect(attackPlanThunk.fetchAttackPlan).toHaveBeenCalledWith({
      profile_name: 'Test Profile',
      target_description: 'Test Target',
    });
  });

  it('should show refine feedback input when toggle clicked', async () => {
    const user = userEvent.setup();
    
    const storeWithPlan = configureStore({
      reducer: {
        attackPlan: (state = {
          markdown: '# Attack Plan\nTest content',
          loading: false,
          generating: false,
          refining: false,
          error: null,
        }) => state,
        profile: (state = {}) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = {}) => state,
        mitre: (state = {}) => state,
        toolSuggestion: (state = {}) => state,
        analytics: (state = {}) => state,
      },
    });

    render(
      <Provider store={storeWithPlan}>
        <AttackPlanDrawer {...defaultProps} />
      </Provider>
    );

    const refineButton = screen.getByRole('button', { name: /refine/i });
    await user.click(refineButton);

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/provide feedback/i)).toBeInTheDocument();
    });
  });

  it('should refine attack plan with feedback', async () => {
    const user = userEvent.setup();
    
    const storeWithPlan = configureStore({
      reducer: {
        attackPlan: (state = {
          markdown: '# Attack Plan\nTest content',
          loading: false,
          generating: false,
          refining: false,
          error: null,
        }) => state,
        profile: (state = {}) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = {}) => state,
        mitre: (state = {}) => state,
        toolSuggestion: (state = {}) => state,
        analytics: (state = {}) => state,
      },
    });

    render(
      <Provider store={storeWithPlan}>
        <AttackPlanDrawer {...defaultProps} />
      </Provider>
    );

    // Toggle feedback input
    const refineButton = screen.getByRole('button', { name: /refine/i });
    await user.click(refineButton);

    await waitFor(() => {
      const feedbackInput = screen.getByPlaceholderText(/provide feedback/i);
      expect(feedbackInput).toBeInTheDocument();
    });

    // Enter feedback
    const feedbackInput = screen.getByPlaceholderText(/provide feedback/i);
    await user.type(feedbackInput, 'Add more details');

    // Submit refine
    const submitButton = screen.getByRole('button', { name: /submit refine|apply refine/i });
    await user.click(submitButton);

    expect(attackPlanThunk.refineAttackPlan).toHaveBeenCalledWith({
      profile_name: 'Test Profile',
      feedback: 'Add more details',
    });
  });

  it('should display existing attack plan markdown', async () => {
    const storeWithPlan = configureStore({
      reducer: {
        attackPlan: (state = {
          markdown: '# Attack Plan\n\n## Phase 1\nTest content',
          loading: false,
          generating: false,
          refining: false,
          error: null,
        }) => state,
        profile: (state = {}) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = {}) => state,
        mitre: (state = {}) => state,
        toolSuggestion: (state = {}) => state,
        analytics: (state = {}) => state,
      },
    });

    render(
      <Provider store={storeWithPlan}>
        <AttackPlanDrawer {...defaultProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText(/attack plan/i)).toBeInTheDocument();
    });
  });

  it('should show loading state when generating', () => {
    const storeLoading = configureStore({
      reducer: {
        attackPlan: (state = {
          markdown: '',
          loading: false,
          generating: true,
          refining: false,
          error: null,
        }) => state,
        profile: (state = {}) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = {}) => state,
        mitre: (state = {}) => state,
        toolSuggestion: (state = {}) => state,
        analytics: (state = {}) => state,
      },
    });

    render(
      <Provider store={storeLoading}>
        <AttackPlanDrawer {...defaultProps} />
      </Provider>
    );

    expect(screen.getByText(/generating/i)).toBeInTheDocument();
  });

  it('should show error message on error', () => {
    const storeWithError = configureStore({
      reducer: {
        attackPlan: (state = {
          markdown: '',
          loading: false,
          generating: false,
          refining: false,
          error: 'Failed to generate attack plan',
        }) => state,
        profile: (state = {}) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = {}) => state,
        mitre: (state = {}) => state,
        toolSuggestion: (state = {}) => state,
        analytics: (state = {}) => state,
      },
    });

    render(
      <Provider store={storeWithError}>
        <AttackPlanDrawer {...defaultProps} />
      </Provider>
    );

    expect(screen.getByText(/failed to generate/i)).toBeInTheDocument();
  });
});

