import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import App from '@/App';

/**
 * Integration Test - Complete Authentication Flow
 * 
 * Ye test verify karta hai ki:
 * 1. User sign in page pe hai
 * 2. Form fill karke login kar sakta hai
 * 3. Success ke baad dashboard pe redirect hota hai
 */
describe('Authentication Flow - Integration Test', () => {
  it('should complete full login flow', async () => {
    const user = userEvent.setup();
    
    render(<App />);

    // 1. Verify sign in page is displayed
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();

    // 2. Fill and submit form
    await user.type(screen.getByLabelText(/email address/i), 'test@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    await user.click(screen.getByRole('button', { name: /login/i }));

    // 3. Wait for success message
    await waitFor(
      () => {
        expect(screen.getByText(/access granted/i)).toBeInTheDocument();
      },
      { timeout: 1000 }
    );

    // 4. Verify navigation to dashboard
    // Note: This might need adjustment based on your routing setup
    await waitFor(() => {
      // Add assertion based on your dashboard content
      expect(screen.queryByLabelText(/email address/i)).not.toBeInTheDocument();
    });
  });
});

