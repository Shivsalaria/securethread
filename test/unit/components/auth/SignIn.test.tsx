import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import SignIn from '@/components/auth/SignIn';
import { BrowserRouter } from 'react-router-dom';

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('SignIn Component - Unit Test', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render sign in form', () => {
    render(
      <BrowserRouter>
        <SignIn />
      </BrowserRouter>
    );

    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  it('should show error when submitting empty form', async () => {
    const user = userEvent.setup();
    render(
      <BrowserRouter>
        <SignIn />
      </BrowserRouter>
    );

    const submitButton = screen.getByRole('button', { name: /login/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/access denied/i)).toBeInTheDocument();
    });
  });

  it('should show success message and navigate on valid login', async () => {
    const user = userEvent.setup();
    const onSuccess = vi.fn();

    render(
      <BrowserRouter>
        <SignIn onSuccess={onSuccess} />
      </BrowserRouter>
    );

    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /login/i });

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    await waitFor(
      () => {
        expect(screen.getByText(/access granted/i)).toBeInTheDocument();
      },
      { timeout: 1000 }
    );

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalled();
    });
  });

  it('should toggle password visibility', async () => {
    const user = userEvent.setup();
    render(
      <BrowserRouter>
        <SignIn />
      </BrowserRouter>
    );

    const passwordInput = screen.getByLabelText(/password/i) as HTMLInputElement;
    const toggleButton = screen.getByLabelText(/show password|hide password/i);

    expect(passwordInput.type).toBe('password');

    await user.click(toggleButton);

    await waitFor(() => {
      expect(passwordInput.type).toBe('text');
    });
  });

  it('should disable button while processing', async () => {
    const user = userEvent.setup();
    render(
      <BrowserRouter>
        <SignIn />
      </BrowserRouter>
    );

    const emailInput = screen.getByLabelText(/email address/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole('button', { name: /login/i });

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    // Button should be disabled during processing
    expect(submitButton).toBeDisabled();
  });
});

