import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../../helpers/test-utils';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Markdown from '@/components/common/markdown';
// import * as mdThunk from '@/redux/asyncthunk/md';

// Mock the markdown thunk
vi.mock('@/redux/asyncthunk/md', () => ({
  getMd: vi.fn(),
  createMd: vi.fn(),
  updateMd: vi.fn(),
}));

describe('Markdown Component - Unit Test', () => {
  let mockStore: ReturnType<typeof configureStore>;

  beforeEach(() => {
    mockStore = configureStore({
      reducer: {
        profile: (state = { activeProfile: 'test-profile', profiles: [] }) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = { document: null, loading: false, saving: false }) => state,
        mitre: (state = {}) => state,
        attackPlan: (state = {}) => state,
        toolSuggestion: (state = {}) => state,
        analytics: (state = {}) => state,
      },
    });
  });

  it('should not render when no active profile', () => {
    const storeWithoutProfile = configureStore({
      reducer: {
        profile: (state = { activeProfile: null, profiles: [] }) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = { document: null, loading: false, saving: false }) => state,
        mitre: (state = {}) => state,
        attackPlan: (state = {}) => state,
        toolSuggestion: (state = {}) => state,
        analytics: (state = {}) => state,
      },
    });

    const { container } = render(
      <Provider store={storeWithoutProfile}>
        <Markdown />
      </Provider>
    );

    expect(container.firstChild).toBeNull();
  });

  it('should render initial message when no document exists', async () => {
    render(
      <Provider store={mockStore}>
        <Markdown />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText(/Welcome to Red Team Framework/i)).toBeInTheDocument();
    });
  });

  it('should show "Tool Tracking" button when no document exists', async () => {
    render(
      <Provider store={mockStore}>
        <Markdown />
      </Provider>
    );

    await waitFor(() => {
      const button = screen.getByRole('button', { name: /tool tracking/i });
      expect(button).toBeInTheDocument();
    });
  });
});

