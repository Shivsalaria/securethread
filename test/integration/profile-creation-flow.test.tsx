import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { ProfileDialog } from '@/components/profile/ProfileDialog';
import * as profileThunk from '@/redux/asyncthunk/profile';

// Mock profile thunk
vi.mock('@/redux/asyncthunk/profile', () => ({
  createProfile: vi.fn().mockResolvedValue({
    type: 'profile/createProfile/fulfilled',
    payload: { _id: 'new-profile-123', name: 'New Profile', target: 'example.com' },
  }),
  createSubProfile: vi.fn(),
}));

describe('Profile Creation Flow - Integration Test', () => {
  let mockStore: ReturnType<typeof configureStore>;
  const mockSetShowProfileDialog = vi.fn();
  const mockSetNewProfile = vi.fn();
  const mockOnAddProfile = vi.fn();

  beforeEach(() => {
    mockStore = configureStore({
      reducer: {
        profile: (state = {
          profiles: [
            { _id: 'parent-1', name: 'Parent Profile', target: 'parent.com' },
          ],
        }) => state,
        subprofile: (state = {}) => state,
        notes: (state = {}) => state,
        md: (state = {}) => state,
        mitre: (state = {}) => state,
        attackPlan: (state = {}) => state,
        toolSuggestion: (state = {}) => state,
        analytics: (state = {}) => state,
      },
    });
    vi.clearAllMocks();
  });

  it('should complete main profile creation flow', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ProfileDialog
          showProfileDialog={true}
          setShowProfileDialog={mockSetShowProfileDialog}
          newProfile={{ name: '', target: '', description: '', parentId: '' }}
          setNewProfile={mockSetNewProfile}
          onAddProfile={mockOnAddProfile}
        />
      </Provider>
    );

    // Fill form
    await user.type(screen.getByLabelText(/profile name/i), 'New Profile');
    await user.type(screen.getByLabelText(/target/i), 'example.com');
    await user.type(screen.getByLabelText(/description/i), 'Test description');

    // Submit
    const createButton = screen.getByRole('button', { name: /create profile/i });
    await user.click(createButton);

    // Should create profile
    await waitFor(() => {
      expect(profileThunk.createProfile).toHaveBeenCalledWith({
        name: 'New Profile',
        target: 'example.com',
        description: 'Test description',
      });
    });

    // Should close dialog
    await waitFor(() => {
      expect(mockSetShowProfileDialog).toHaveBeenCalledWith(false);
    });
  });

  it('should complete sub-profile creation flow', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ProfileDialog
          showProfileDialog={true}
          setShowProfileDialog={mockSetShowProfileDialog}
          newProfile={{ name: '', target: '', description: '', parentId: '' }}
          setNewProfile={mockSetNewProfile}
          onAddProfile={mockOnAddProfile}
        />
      </Provider>
    );

    // Switch to sub-profile
    const subProfileRadio = screen.getByLabelText(/sub profile/i);
    await user.click(subProfileRadio);

    await waitFor(() => {
      expect(screen.getByText(/parent profile/i)).toBeInTheDocument();
    });

    // Select parent
    const parentSelect = screen.getByRole('combobox');
    await user.click(parentSelect);

    await waitFor(() => {
      const parentOption = screen.getByText(/parent profile/i);
      user.click(parentOption);
    });

    // Fill form
    await user.type(screen.getByLabelText(/profile name/i), 'Sub Profile');
    await user.type(screen.getByLabelText(/target/i), 'sub.example.com');

    // Submit
    const createButton = screen.getByRole('button', { name: /create profile/i });
    await user.click(createButton);

    await waitFor(() => {
      expect(profileThunk.createSubProfile).toHaveBeenCalled();
    });
  });
});

