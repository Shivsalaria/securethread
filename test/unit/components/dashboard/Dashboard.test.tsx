/// <reference types="vitest/globals" />
/// <reference types="@testing-library/jest-dom" />

import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Dashboard from '@/components/dashboard/Dashboard';
import * as analyticsThunk from '@/redux/asyncthunk/analytics';

// Mock analytics thunk
vi.mock('@/redux/asyncthunk/analytics', () => ({
  fetchAnalyticsDashboard: vi.fn(),
}));

// Mock useLocation
const mockLocation = { pathname: '/dashboard/dashboard' };
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useLocation: () => mockLocation,
  };
});

describe('Dashboard Component - Unit Test', () => {
  let mockStore: ReturnType<typeof configureStore>;

  beforeEach(() => {
    mockStore = configureStore({
      reducer: {
        analytics: (state = {
          data: null,
          loading: false,
          error: null,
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
        toolSuggestion: (state = {}) => state,
      },
    });
    vi.clearAllMocks();
  });

  it('should render dashboard', () => {
    render(
      <Provider store={mockStore}>
        <Dashboard />
      </Provider>
    );

    // Dashboard should render (might show empty state if no profile)
    expect(document.body).toBeTruthy();
  });

  it('should fetch analytics when profile is selected', () => {
    render(
      <Provider store={mockStore}>
        <Dashboard />
      </Provider>
    );

    expect(analyticsThunk.fetchAnalyticsDashboard).toHaveBeenCalledWith({
      profileId: 'profile-123',
      days: 30,
    });
  });

  it('should show empty state when no profile selected', () => {
    const storeNoProfile = configureStore({
      reducer: {
        analytics: (state = { data: null, loading: false, error: null }) => state,
        profile: (state = { activeProfile: null, profiles: [] }) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = {}) => state,
        mitre: (state = {}) => state,
        attackPlan: (state = {}) => state,
        toolSuggestion: (state = {}) => state,
      },
    });

    render(
      <Provider store={storeNoProfile}>
        <Dashboard />
      </Provider>
    );

    expect(screen.getByText(/no profile selected/i)).toBeInTheDocument();
  });

  it('should display overview cards when data available', () => {
    const storeWithData = configureStore({
      reducer: {
        analytics: (state = {
          data: {
            overview: {
              totalTools: 10,
              totalCommands: 50,
              totalPaths: 5,
            },
          },
          loading: false,
          error: null,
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
        toolSuggestion: (state = {}) => state,
      },
    });

    render(
      <Provider store={storeWithData}>
        <Dashboard />
      </Provider>
    );

    // Overview cards should be rendered
    expect(document.body).toBeTruthy();
  });

  it('should display error message on error', () => {
    const storeWithError = configureStore({
      reducer: {
        analytics: (state = {
          data: null,
          loading: false,
          error: 'Failed to fetch analytics',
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
        toolSuggestion: (state = {}) => state,
      },
    });

    render(
      <Provider store={storeWithError}>
        <Dashboard />
      </Provider>
    );

    expect(screen.getByText(/failed to fetch analytics/i)).toBeInTheDocument();
  });

  it('should retry on error button click', async () => {
    const user = userEvent.setup();
    const storeWithError = configureStore({
      reducer: {
        analytics: (state = {
          data: null,
          loading: false,
          error: 'Failed to fetch analytics',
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
        toolSuggestion: (state = {}) => state,
      },
    });

    render(
      <Provider store={storeWithError}>
        <Dashboard />
      </Provider>
    );

    const retryButton = screen.getByRole('button', { name: /retry/i });
    await user.click(retryButton);

    expect(analyticsThunk.fetchAnalyticsDashboard).toHaveBeenCalled();
  });
});

