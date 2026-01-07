# 🌐 Phase 3: E2E Testing Guide (Hinglish Me)

Is guide me aapko pata chalega ki **E2E (End-to-End) Tests** kaise likhne hain using Playwright.

## 🎯 E2E Testing Kya Hai?

E2E testing me hum **complete user flows** ko **real browser** me test karte hain. Ye verify karta hai ki app user ke perspective se sahi se kaam kar raha hai ya nahi.

### Key Points:

- ✅ **Real Browser** - Chrome, Firefox, Safari me chalta hai
- ✅ **Complete Flow** - Login → Dashboard → Actions → Logout
- ✅ **User Perspective** - Jaise user karega, waise test
- ✅ **Slow** - Unit/Integration tests se slow

## 📁 Folder Structure

```
test/e2e/
├── auth.spec.ts          # Authentication E2E tests
├── dashboard.spec.ts     # Dashboard E2E tests
└── navigation.spec.ts    # Navigation E2E tests
```

## 🛠️ Playwright Configuration

`playwright.config.ts` me configuration:

```typescript
export default defineConfig({
  testDir: './test/e2e',              // E2E tests kahan hain
  baseURL: 'http://localhost:5173',   // App ka URL
  webServer: {                         // Dev server auto-start
    command: 'npm run dev',
    url: 'http://localhost:5173',
  },
});
```

## 📝 Example: E2E Test

### Auth Test (`test/e2e/auth.spec.ts`)

```typescript
import { test, expect } from '@playwright/test';

test.describe('Authentication Flow - E2E Test', () => {
  test.beforeEach(async ({ page }) => {
    // Har test se pehle home page pe jao
    await page.goto('/');
  });

  test('should display sign in form', async ({ page }) => {
    // Check if form elements visible hain
    await expect(page.getByLabel(/email address/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /login/i })).toBeVisible();
  });

  test('should successfully login', async ({ page }) => {
    // Form fill karo
    await page.getByLabel(/email address/i).fill('test@example.com');
    await page.getByLabel(/password/i).fill('password123');
    
    // Submit karo
    await page.getByRole('button', { name: /login/i }).click();
    
    // Success message verify karo
    await expect(page.getByText(/access granted/i)).toBeVisible();
    
    // Dashboard pe redirect verify karo
    await expect(page).toHaveURL(/.*dashboard/);
  });
});
```

**Kya ho raha hai?**
1. `test.describe` - Test group
2. `test.beforeEach` - Har test se pehle setup
3. `page.goto()` - Page ko open karta hai
4. `page.getByLabel()` - Element find karta hai
5. `fill()` - Input me value dalta hai
6. `click()` - Button click karta hai
7. `expect()` - Assertion

## 🎨 Playwright Commands

### Navigation

```typescript
// Page open karo
await page.goto('/');

// Reload karo
await page.reload();

// Back button
await page.goBack();

// Forward button
await page.goForward();
```

### Finding Elements

```typescript
// By label (best for forms)
await page.getByLabel(/email/i);

// By role (best for buttons, links)
await page.getByRole('button', { name: /login/i });

// By text
await page.getByText(/welcome/i);

// By test id (last resort)
await page.getByTestId('submit-btn');
```

### Interactions

```typescript
// Click
await page.getByRole('button').click();

// Type text
await page.getByLabel(/email/i).fill('test@example.com');

// Select dropdown
await page.getByLabel(/country/i).selectOption('India');

// Check checkbox
await page.getByLabel(/agree/i).check();
```

### Assertions

```typescript
// Element visible hai
await expect(page.getByText(/success/i)).toBeVisible();

// Element hidden hai
await expect(page.getByText(/error/i)).toBeHidden();

// URL check
await expect(page).toHaveURL(/.*dashboard/);

// Text content
await expect(page.getByText(/welcome/i)).toHaveText('Welcome');

// Attribute check
await expect(page.getByLabel(/password/i)).toHaveAttribute('type', 'password');
```

## 📝 More Examples

### Example 1: Complete User Flow

```typescript
test('complete user journey', async ({ page }) => {
  // 1. Login
  await page.goto('/');
  await page.getByLabel(/email/i).fill('user@example.com');
  await page.getByLabel(/password/i).fill('password');
  await page.getByRole('button', { name: /login/i }).click();
  
  // 2. Wait for dashboard
  await page.waitForURL(/.*dashboard/);
  
  // 3. Create profile
  await page.getByRole('button', { name: /create profile/i }).click();
  await page.getByLabel(/profile name/i).fill('My Profile');
  await page.getByRole('button', { name: /save/i }).click();
  
  // 4. Verify success
  await expect(page.getByText(/profile created/i)).toBeVisible();
});
```

### Example 2: Multiple Tabs

```typescript
test('should work across tabs', async ({ context }) => {
  const page1 = await context.newPage();
  const page2 = await context.newPage();
  
  // Page 1 me login
  await page1.goto('/');
  await page1.getByLabel(/email/i).fill('test@example.com');
  await page1.getByRole('button', { name: /login/i }).click();
  
  // Page 2 me bhi check karo
  await page2.goto('/dashboard');
  await expect(page2.getByText(/dashboard/i)).toBeVisible();
});
```

### Example 3: Screenshots

```typescript
test('should take screenshot on error', async ({ page }) => {
  await page.goto('/');
  
  // Error trigger karo
  await page.getByRole('button', { name: /login/i }).click();
  
  // Screenshot lo
  await page.screenshot({ path: 'error-screenshot.png' });
});
```

## 🚀 Test Run Karo

```bash
# All E2E tests
npm run test:e2e

# UI mode (interactive)
npm run test:e2e:ui

# Headed mode (browser visible)
npm run test:e2e:headed

# Specific browser
npx playwright test --project=chromium

# Specific file
npx playwright test test/e2e/auth.spec.ts
```

## ✅ Best Practices

### 1. **Test Real User Flows**

```typescript
// ✅ Good - Real user flow
test('should login and create profile', async ({ page }) => {
  // Complete flow
});

// ❌ Bad - Implementation details
test('should call API 3 times', async ({ page }) => {
  // Too specific
});
```

### 2. **Use Page Object Model (Optional)**

```typescript
// helpers/page-objects/LoginPage.ts
export class LoginPage {
  constructor(private page: Page) {}
  
  async goto() {
    await this.page.goto('/');
  }
  
  async login(email: string, password: string) {
    await this.page.getByLabel(/email/i).fill(email);
    await this.page.getByLabel(/password/i).fill(password);
    await this.page.getByRole('button', { name: /login/i }).click();
  }
}

// Test me use karo
test('should login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('test@example.com', 'password');
});
```

### 3. **Wait for Elements**

```typescript
// ✅ Good - Wait for element
await page.waitForSelector('text=Dashboard');
await expect(page.getByText(/dashboard/i)).toBeVisible();

// ❌ Bad - Direct check (might fail)
expect(page.getByText(/dashboard/i)).toBeVisible();
```

### 4. **Use Fixtures for Common Setup**

```typescript
// playwright.config.ts
import { test as base } from '@playwright/test';

export const test = base.extend({
  authenticatedPage: async ({ page }, use) => {
    // Login karo
    await page.goto('/');
    await page.getByLabel(/email/i).fill('test@example.com');
    await page.getByRole('button', { name: /login/i }).click();
    await page.waitForURL(/.*dashboard/);
    
    // Use karo
    await use(page);
  },
});

// Test me use karo
test('should access dashboard', async ({ authenticatedPage }) => {
  // Already logged in!
  await expect(authenticatedPage).toHaveURL(/.*dashboard/);
});
```

## 🎯 Summary

1. **E2E tests** - Complete user flows ko real browser me test karte hain
2. **Playwright** - Powerful E2E testing tool
3. **Real browser** - Chrome, Firefox, Safari me chalta hai
4. **Slow** - Unit/Integration tests se slow, but important

**Next:** [Helpers Guide](README_PHASE_4.md) padho! 🚀

