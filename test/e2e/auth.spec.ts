import { test, expect } from '@playwright/test';

test.describe('Authentication Flow - E2E Test', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display sign in form', async ({ page }) => {
    // Check if sign in form elements are visible
    await expect(page.getByLabel(/email address/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /login/i })).toBeVisible();
  });

  test('should show error on empty form submission', async ({ page }) => {
    const loginButton = page.getByRole('button', { name: /login/i });
    
    await loginButton.click();
    
    // Wait for error message
    await expect(page.getByText(/access denied/i)).toBeVisible();
  });

  test('should successfully login with valid credentials', async ({ page }) => {
    // Fill in the form
    await page.getByLabel(/email address/i).fill('test@example.com');
    await page.getByLabel(/password/i).fill('password123');
    
    // Submit the form
    await page.getByRole('button', { name: /login/i }).click();
    
    // Wait for success message
    await expect(page.getByText(/access granted/i)).toBeVisible();
    
    // Should navigate to dashboard after successful login
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('should toggle password visibility', async ({ page }) => {
    const passwordInput = page.getByLabel(/password/i);
    const toggleButton = page.getByLabel(/show password|hide password/i);
    
    // Initially password should be hidden
    await expect(passwordInput).toHaveAttribute('type', 'password');
    
    // Click toggle button
    await toggleButton.click();
    
    // Password should be visible
    await expect(passwordInput).toHaveAttribute('type', 'text');
    
    // Click again to hide
    await toggleButton.click();
    await expect(passwordInput).toHaveAttribute('type', 'password');
  });
});

