import { test, expect } from '@playwright/test';

test.describe('Navigation Tests - E2E Test', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/');
    await page.getByLabel(/email address/i).fill('test@example.com');
    await page.getByLabel(/password/i).fill('password123');
    await page.getByRole('button', { name: /login/i }).click();
    await page.waitForURL(/.*dashboard/);
  });

  test('should redirect unauthenticated users to login', async ({ page }) => {
    // Clear cookies/session to simulate logout
    await page.context().clearCookies();
    
    // Try to access protected route
    await page.goto('/dashboard');
    
    // Should redirect to login
    await expect(page).toHaveURL('/');
    await expect(page.getByLabel(/email address/i)).toBeVisible();
  });

  test('should maintain session across page reloads', async ({ page }) => {
    // Reload the page
    await page.reload();
    
    // Should still be on dashboard (authenticated)
    await expect(page).toHaveURL(/.*dashboard/);
  });
});

