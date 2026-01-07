/// <reference types="vitest/globals" />
/// <reference types="@testing-library/jest-dom" />

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { ProfileDialog } from '@/components/profile/ProfileDialog';
import * as profileThunk from '@/redux/asyncthunk/profile';

// Mock profile thunk
vi.mock('@/redux/asyncthunk/profile', () => ({
  createProfile: vi.fn(),
  createSubProfile: vi.fn(),
}));

describe('ProfileDialog Component - Unit Test', () => {
  let mockStore: ReturnType<typeof configureStore>;
  const mockSetShowProfileDialog = vi.fn();
  const mockSetNewProfile = vi.fn();
  const mockOnAddProfile = vi.fn();

  const defaultProps = {
    showProfileDialog: true,
    setShowProfileDialog: mockSetShowProfileDialog,
    newProfile: { name: '', target: '', description: '', parentId: '' },
    setNewProfile: mockSetNewProfile,
    onAddProfile: mockOnAddProfile,
  };

  beforeEach(() => {
    mockStore = configureStore({
      reducer: {
        profile: (state = {
          profiles: [
            { _id: 'parent-1', name: 'Parent Profile 1', target: 'target1' },
            { _id: 'parent-2', name: 'Parent Profile 2', target: 'target2' },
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

  it('should render profile dialog when open', () => {
    render(
      <Provider store={mockStore}>
        <ProfileDialog {...defaultProps} />
      </Provider>
    );

    expect(screen.getByText(/create new target profile/i)).toBeInTheDocument();
  });

  it('should not render when closed', () => {
    render(
      <Provider store={mockStore}>
        <ProfileDialog {...defaultProps} showProfileDialog={false} />
      </Provider>
    );

    expect(screen.queryByText(/create new target profile/i)).not.toBeInTheDocument();
  });

  it('should display form fields', () => {
    render(
      <Provider store={mockStore}>
        <ProfileDialog {...defaultProps} />
      </Provider>
    );

    expect(screen.getByLabelText(/profile name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/target/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
  });

  it('should create main profile on submit', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ProfileDialog {...defaultProps} />
      </Provider>
    );

    // Fill form
    const nameInput = screen.getByLabelText(/profile name/i);
    const targetInput = screen.getByLabelText(/target/i);
    const descriptionInput = screen.getByLabelText(/description/i);

    await user.type(nameInput, 'New Profile');
    await user.type(targetInput, 'example.com');
    await user.type(descriptionInput, 'Test description');

    // Submit
    const createButton = screen.getByRole('button', { name: /create profile/i });
    await user.click(createButton);

    await waitFor(() => {
      expect(profileThunk.createProfile).toHaveBeenCalledWith({
        name: 'New Profile',
        target: 'example.com',
        description: 'Test description',
      });
    });
  });

  it('should not submit when name or target is empty', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ProfileDialog {...defaultProps} />
      </Provider>
    );

    // Try to submit without filling required fields
    const createButton = screen.getByRole('button', { name: /create profile/i });
    await user.click(createButton);

    // Should not call createProfile
    expect(profileThunk.createProfile).not.toHaveBeenCalled();
  });

  it('should switch to sub-profile mode', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ProfileDialog {...defaultProps} />
      </Provider>
    );

    const subProfileRadio = screen.getByLabelText(/sub profile/i);
    await user.click(subProfileRadio);

    await waitFor(() => {
      expect(screen.getByText(/parent profile/i)).toBeInTheDocument();
    });
  });

  it('should create sub-profile with parent selection', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ProfileDialog {...defaultProps} />
      </Provider>
    );

    // Switch to sub-profile
    const subProfileRadio = screen.getByLabelText(/sub profile/i);
    await user.click(subProfileRadio);

    await waitFor(() => {
      expect(screen.getByText(/parent profile/i)).toBeInTheDocument();
    });

    // Select parent profile
    const parentSelect = screen.getByRole('combobox');
    await user.click(parentSelect);

    await waitFor(async () => {
      const parentOption = screen.getByText(/parent profile 1/i);
      await user.click(parentOption);
    });

    // Fill form
    const nameInput = screen.getByLabelText(/profile name/i);
    const targetInput = screen.getByLabelText(/target/i);

    await user.type(nameInput, 'Sub Profile');
    await user.type(targetInput, 'sub.example.com');

    // Submit
    const createButton = screen.getByRole('button', { name: /create profile/i });
    await user.click(createButton);

    await waitFor(() => {
      expect(profileThunk.createSubProfile).toHaveBeenCalledWith({
        name: 'Sub Profile',
        target: 'sub.example.com',
        description: '',
        profile: 'parent-1',
      });
    });
  });

  it('should close dialog on cancel', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={mockStore}>
        <ProfileDialog {...defaultProps} />
      </Provider>
    );

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await user.click(cancelButton);

    expect(mockSetShowProfileDialog).toHaveBeenCalledWith(false);
  });

  it('should reset form on cancel', async () => {
    const user = userEvent.setup();
    const newProfileWithData = {
      name: 'Test',
      target: 'test.com',
      description: 'Test desc',
      parentId: '',
    };

    render(
      <Provider store={mockStore}>
        <ProfileDialog {...defaultProps} newProfile={newProfileWithData} />
      </Provider>
    );

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await user.click(cancelButton);

    expect(mockSetNewProfile).toHaveBeenCalledWith({
      name: '',
      target: '',
      description: '',
      parentId: '',
    });
  });
});

