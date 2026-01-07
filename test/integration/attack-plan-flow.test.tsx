import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import AttackPlanDrawer from '@/components/layout/AttackPlanDrawer';
import * as attackPlanThunk from '@/redux/asyncthunk/attackPlan';

// Mock attack plan thunk
vi.mock('@/redux/asyncthunk/attackPlan', () => ({
  fetchAttackPlan: vi.fn().mockResolvedValue({
    type: 'attackPlan/fetch/fulfilled',
    payload: { data: '# Attack Plan\n\n## Phase 1\nTest content' },
  }),
  fetchExistingAttackPlan: vi.fn().mockResolvedValue({
    type: 'attackPlan/fetchExisting/fulfilled',
    payload: { data: '# Existing Plan\nContent' },
  }),
  refineAttackPlan: vi.fn().mockResolvedValue({
    type: 'attackPlan/refine/fulfilled',
    payload: { data: '# Refined Plan\nRefined content' },
  }),
}));

describe('Attack Plan Flow - Integration Test', () => {
  let mockStore: ReturnType<typeof configureStore>;

  const defaultProps = {
    isOpen: true,
    onOpenChange: vi.fn(),
    activeProfileId: 'profile-123',
    profileName: 'Test Profile',
    targetDescription: 'Test Target System',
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

  it('should complete attack plan generation flow', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <AttackPlanDrawer {...defaultProps} />
      </Provider>
    );

    // Generate attack plan
    const generateButton = screen.getByRole('button', { name: /generate/i });
    await user.click(generateButton);

    // Should fetch attack plan
    await waitFor(() => {
      expect(attackPlanThunk.fetchAttackPlan).toHaveBeenCalledWith({
        profile_name: 'Test Profile',
        target_description: 'Test Target System',
      });
    });
  });

  it('should complete attack plan refine flow', async () => {
    const user = userEvent.setup();
    
    const storeWithPlan = configureStore({
      reducer: {
        attackPlan: (state = {
          markdown: '# Attack Plan\nInitial content',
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

    // Toggle refine feedback
    const refineButton = screen.getByRole('button', { name: /refine/i });
    await user.click(refineButton);

    await waitFor(() => {
      const feedbackInput = screen.getByPlaceholderText(/provide feedback/i);
      expect(feedbackInput).toBeInTheDocument();
    });

    // Enter feedback
    const feedbackInput = screen.getByPlaceholderText(/provide feedback/i);
    await user.type(feedbackInput, 'Add more exploitation techniques');

    // Submit refine
    const submitButton = screen.getByRole('button', { name: /submit|apply/i });
    await user.click(submitButton);

    // Should refine attack plan
    await waitFor(() => {
      expect(attackPlanThunk.refineAttackPlan).toHaveBeenCalledWith({
        profile_name: 'Test Profile',
        feedback: 'Add more exploitation techniques',
      });
    });
  });
});

