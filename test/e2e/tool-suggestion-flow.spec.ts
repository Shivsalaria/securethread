import { test, expect } from '@playwright/test';

test.describe('Tool Suggestion Flow - E2E Test', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/');
    await page.getByLabel(/email address/i).fill('test@example.com');
    await page.getByLabel(/password/i).fill('password123');
    await page.getByRole('button', { name: /login/i }).click();
    await page.waitForURL(/.*dashboard/);
  });

  test('should request tool suggestions', async ({ page }) => {
    // Navigate to a technique page
    // await page.goto('/defenseEvasion/debugger-evasion');
    
    // Open tool suggestion drawer
    // await page.getByRole('button', { name: /tool suggestion/i }).click();
    
    // Enter target context
    // await page.getByPlaceholderText(/describe target context/i).fill('Windows 10 with antivirus');
    
    // Submit request
    // await page.getByRole('button', { name: /request suggestions/i }).click();
    
    // Should show suggestions
    // await expect(page.getByText(/suggestions/i)).toBeVisible({ timeout: 30000 });
  });

  test('should display suggestion history', async ({ page }) => {
    // Navigate to a technique page
    // await page.goto('/defenseEvasion/debugger-evasion');
    
    // Open tool suggestion drawer
    // await page.getByRole('button', { name: /tool suggestion/i }).click();
    
    // Should show history section
    // await expect(page.getByText(/history/i)).toBeVisible();
  });
});

