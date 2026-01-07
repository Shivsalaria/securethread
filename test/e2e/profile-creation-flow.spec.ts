import { test, expect } from '@playwright/test';

test.describe('Profile Creation Flow - E2E Test', () => {
  test.beforeEach(async ({ page }) => {
    // Login first
    await page.goto('/');
    await page.getByLabel(/email address/i).fill('test@example.com');
    await page.getByLabel(/password/i).fill('password123');
    await page.getByRole('button', { name: /login/i }).click();
    await page.waitForURL(/.*dashboard/);
  });

  test('should create new target profile', async ({ page }) => {
    // Click new profile button
    await page.getByRole('button', { name: /new profile/i }).click();
    
    // Fill profile form
    await page.getByLabel(/profile name/i).fill('E2E Test Profile');
    await page.getByLabel(/target/i).fill('e2e-test.com');
    await page.getByLabel(/description/i).fill('E2E test description');
    
    // Submit
    await page.getByRole('button', { name: /create profile/i }).click();
    
    // Should close dialog and create profile
    await expect(page.getByText(/create new target profile/i)).not.toBeVisible();
  });

  test('should create sub-profile', async ({ page }) => {
    // Click new profile button
    await page.getByRole('button', { name: /new profile/i }).click();
    
    // Select sub-profile
    await page.getByLabel(/sub profile/i).click();
    
    // Select parent profile
    await page.getByRole('combobox').click();
    await page.getByText(/parent/i).first().click();
    
    // Fill form
    await page.getByLabel(/profile name/i).fill('Sub Profile');
    await page.getByLabel(/target/i).fill('sub.example.com');
    
    // Submit
    await page.getByRole('button', { name: /create profile/i }).click();
    
    // Should create sub-profile
    await expect(page.getByText(/create new target profile/i)).not.toBeVisible();
  });

  test('should validate required fields', async ({ page }) => {
    // Click new profile button
    await page.getByRole('button', { name: /new profile/i }).click();
    
    // Try to submit without filling
    await page.getByRole('button', { name: /create profile/i }).click();
    
    // Dialog should still be open (validation failed)
    await expect(page.getByText(/create new target profile/i)).toBeVisible();
  });
});

