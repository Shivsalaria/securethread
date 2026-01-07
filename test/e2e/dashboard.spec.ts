import { test, expect } from '@playwright/test';

test.describe('Dashboard Flow - E2E Test', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/');
    await page.getByLabel(/email address/i).fill('test@example.com');
    await page.getByLabel(/password/i).fill('password123');
    await page.getByRole('button', { name: /login/i }).click();
    
    // Wait for navigation to dashboard
    await page.waitForURL(/.*dashboard/);
  });

  test('should navigate to dashboard after login', async ({ page }) => {
    await expect(page).toHaveURL(/.*dashboard/);
  });

  // Add more dashboard tests as needed
  // Example:
  // test('should display dashboard content', async ({ page }) => {
  //   await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
  // });
});

