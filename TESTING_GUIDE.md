# 🧪 Testing Guide - React App Testing (Hinglish Me)

Is guide me aapko pata chalega ki humne is React app me kaise testing setup kiya hai aur kaise test cases likhne hain.

## 📋 Table of Contents

1. [Overview - Testing Kya Hai?](#overview)
2. [Setup - Kya Install Kiya?](#setup)
3. [Unit/Component Testing](#unit-component-testing)
4. [E2E Testing](#e2e-testing)
5. [Test Files Ka Structure](#test-files-ka-structure)
6. [Test Commands](#test-commands)
7. [Best Practices](#best-practices)
8. [Troubleshooting](#troubleshooting)

---

## 🎯 Overview - Testing Kya Hai?

Testing ek tarika hai jisse hum verify karte hain ki hamara code sahi se kaam kar raha hai ya nahi. Is app me do types ki testing hai:

### 1. **Unit / Component Testing** 
- **Kya hai?** - Chhote chhote parts ko individually test karna
- **Example:** Component, Redux reducer, helper functions
- **Tools:** Vitest + React Testing Library (RTL)
- **Kyun?** - Fast, isolated, easy to debug

### 2. **E2E (End to End) Testing**
- **Kya hai?** - Pure user flow ko test karna, jaise user karega
- **Example:** Login → Dashboard → Logout
- **Tools:** Playwright
- **Kyun?** - Real browser me test, complete flow verify

---

## 🛠️ Setup - Kya Install Kiya?

### Installed Packages:

```json
{
  "devDependencies": {
    "vitest": "^latest",                    // Test runner (Jest ki jagah)
    "@testing-library/react": "^latest",    // React components test karne ke liye
    "@testing-library/jest-dom": "^latest", // DOM matchers (toBeInTheDocument, etc.)
    "@testing-library/user-event": "^latest", // User interactions simulate karne ke liye
    "@playwright/test": "^latest",          // E2E testing ke liye
    "@vitejs/plugin-react": "^latest",      // Vite + React integration
    "jsdom": "^latest"                      // Browser environment simulate karne ke liye
  }
}
```

### Configuration Files:

1. **`vite.config.ts`** - Vitest configuration
2. **`playwright.config.ts`** - Playwright configuration
3. **`src/test/setup.ts`** - Test setup file
4. **`src/test/test-utils.tsx`** - Custom render utilities

---

## 🧩 Unit/Component Testing

### Vitest Kya Hai?

Vitest ek modern test runner hai jo Vite ke saath perfectly integrate hota hai. Jest se faster hai aur Vite ke ecosystem me better fit hai.

### React Testing Library (RTL) Kya Hai?

RTL ek library hai jo components ko test karte waqt **user perspective** se sochne ko encourage karti hai. Iska matlab:
- ❌ **Nahi:** "Does this component have a button with class 'btn-primary'?"
- ✅ **Haan:** "Can user click the login button?"

### Example Test Files:

#### 1. **Utility Function Test** (`src/lib/__tests__/utils.test.ts`)

```typescript
import { describe, it, expect } from 'vitest';
import { cn } from '../utils';

describe('cn utility function', () => {
  it('should merge class names correctly', () => {
    const result = cn('text-white', 'bg-blue-500');
    expect(result).toContain('text-white');
    expect(result).toContain('bg-blue-500');
  });
});
```

**Kya ho raha hai?**
- `describe` - Test group banata hai
- `it` - Individual test case
- `expect` - Assertion (expectation check karta hai)

#### 2. **Component Test** (`src/components/auth/__tests__/SignIn.test.tsx`)

```typescript
import { render, screen } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';
import SignIn from '../SignIn';

test('should show error on empty form submission', async () => {
  render(<SignIn />);
  
  const submitButton = screen.getByRole('button', { name: /login/i });
  await userEvent.click(submitButton);
  
  expect(screen.getByText(/access denied/i)).toBeInTheDocument();
});
```

**Kya ho raha hai?**
- `render` - Component ko render karta hai
- `screen` - Rendered component ko query karne ke liye
- `userEvent` - User interactions simulate karta hai (click, type, etc.)
- `getByRole` - Accessibility role se element find karta hai (best practice!)

### Test Utilities (`src/test/test-utils.tsx`)

Humne ek custom `render` function banaya hai jo automatically:
- Redux Provider add karta hai
- React Router add karta hai
- Sab kuch setup kar deta hai

**Kyun?** - Har test me manually setup karne ki zarurat nahi!

```typescript
// Instead of this in every test:
render(
  <Provider store={store}>
    <BrowserRouter>
      <MyComponent />
    </BrowserRouter>
  </Provider>
);

// You can just do:
render(<MyComponent />);
```

### Common RTL Queries (Priority Order):

1. **`getByRole`** - ✅ Best! Accessibility ke liye
   ```typescript
   screen.getByRole('button', { name: /login/i })
   ```

2. **`getByLabelText`** - Form inputs ke liye
   ```typescript
   screen.getByLabelText(/email address/i)
   ```

3. **`getByText`** - Text content ke liye
   ```typescript
   screen.getByText(/welcome/i)
   ```

4. **`getByTestId`** - Last resort (only when nothing else works)

### Testing Redux Components:

```typescript
import { Provider } from 'react-redux';
import { createMockStore } from '@/test/test-utils';

test('should work with Redux', () => {
  const mockStore = createMockStore({
    profile: { activeProfile: 'test', profiles: [] }
  });
  
  render(
    <Provider store={mockStore}>
      <MyComponent />
    </Provider>
  );
});
```

---

## 🌐 E2E Testing (Playwright)

### Playwright Kya Hai?

Playwright ek powerful E2E testing tool hai jo:
- Real browsers me test chala sakta hai (Chrome, Firefox, Safari)
- Fast aur reliable hai
- Screenshots aur videos automatically capture karta hai
- Network requests mock kar sakta hai

### Example E2E Test (`e2e/auth.spec.ts`):

```typescript
import { test, expect } from '@playwright/test';

test('should successfully login', async ({ page }) => {
  // 1. Page ko open karo
  await page.goto('/');
  
  // 2. Form fill karo
  await page.getByLabel(/email address/i).fill('test@example.com');
  await page.getByLabel(/password/i).fill('password123');
  
  // 3. Submit karo
  await page.getByRole('button', { name: /login/i }).click();
  
  // 4. Verify karo
  await expect(page.getByText(/access granted/i)).toBeVisible();
  await expect(page).toHaveURL(/.*dashboard/);
});
```

**Kya ho raha hai?**
- `test` - Test case define karta hai
- `page` - Browser page object (automatically provided)
- `await` - Async operations ke liye wait karta hai
- `expect` - Assertions ke liye

### Playwright Configuration (`playwright.config.ts`):

```typescript
export default defineConfig({
  testDir: './e2e',                    // Test files kahan hain
  baseURL: 'http://localhost:5173',    // App ka URL
  webServer: {                          // Dev server auto-start
    command: 'npm run dev',
    url: 'http://localhost:5173',
  },
});
```

### E2E Test Structure:

```
e2e/
  ├── auth.spec.ts          # Authentication tests
  ├── dashboard.spec.ts      # Dashboard tests
  └── navigation.spec.ts     # Navigation tests
```

---

## 📁 Test Files Ka Structure

### Naming Convention:

- Test files: `*.test.ts` ya `*.test.tsx`
- Test files ko component ke saath: `ComponentName.test.tsx`
- Ya separate folder: `__tests__/ComponentName.test.tsx`

### Recommended Structure:

```
src/
  ├── components/
  │   ├── auth/
  │   │   ├── SignIn.tsx
  │   │   └── __tests__/
  │   │       └── SignIn.test.tsx
  │   └── common/
  │       ├── markdown.tsx
  │       └── __tests__/
  │           └── markdown.test.tsx
  ├── lib/
  │   ├── utils.ts
  │   └── __tests__/
  │       └── utils.test.ts
  ├── redux/
  │   └── slices/
  │       └── __tests__/
  │           └── profileSlice.test.ts
  └── test/
      ├── setup.ts
      └── test-utils.tsx

e2e/
  ├── auth.spec.ts
  ├── dashboard.spec.ts
  └── navigation.spec.ts
```

---

## 🚀 Test Commands

### Unit/Component Tests:

```bash
# All tests run karo
npm run test

# Watch mode (auto-run on file changes)
npm run test

# UI mode (interactive)
npm run test:ui

# Coverage report
npm run test:coverage
```

### E2E Tests:

```bash
# All E2E tests run karo
npm run test:e2e

# UI mode (interactive)
npm run test:e2e:ui

# Headed mode (browser visible)
npm run test:e2e:headed

# Specific browser
npx playwright test --project=chromium
```

---

## ✅ Best Practices

### 1. **Test User Behavior, Not Implementation**

❌ **Bad:**
```typescript
expect(button.className).toBe('btn-primary');
```

✅ **Good:**
```typescript
expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
```

### 2. **Use Accessible Queries**

Priority order:
1. `getByRole` (best)
2. `getByLabelText`
3. `getByText`
4. `getByTestId` (last resort)

### 3. **Keep Tests Simple**

- One assertion per test (ideally)
- Test one thing at a time
- Clear test names

### 4. **Mock External Dependencies**

```typescript
// Mock API calls
vi.mock('@/redux/asyncthunk/md', () => ({
  getMd: vi.fn(),
}));
```

### 5. **Use `waitFor` for Async Operations**

```typescript
await waitFor(() => {
  expect(screen.getByText(/success/i)).toBeInTheDocument();
});
```

### 6. **Clean Up After Tests**

Vitest automatically cleanup karta hai (setup.ts me configure kiya hai), but agar manual cleanup chahiye:

```typescript
afterEach(() => {
  cleanup();
});
```

---

## 🐛 Troubleshooting

### Problem: Tests fail with "Cannot find module"

**Solution:** Check `vite.config.ts` me `resolve.alias` properly set hai ya nahi.

### Problem: "toBeInTheDocument is not a function"

**Solution:** `src/test/setup.ts` me `@testing-library/jest-dom/matchers` import kiya hai ya nahi check karo.

### Problem: Redux store not found in tests

**Solution:** `test-utils.tsx` me `Provider` properly wrap kiya hai ya nahi check karo.

### Problem: Playwright tests fail - "Cannot connect to browser"

**Solution:** 
```bash
npx playwright install
```

### Problem: E2E tests timeout

**Solution:** `playwright.config.ts` me `webServer.timeout` increase karo.

---

## 📚 Additional Resources

### Official Docs:
- [Vitest Docs](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Docs](https://playwright.dev/)

### Useful Matchers (jest-dom):

- `toBeInTheDocument()` - Element DOM me hai ya nahi
- `toBeVisible()` - Element visible hai ya nahi
- `toHaveTextContent()` - Text content match karta hai ya nahi
- `toHaveClass()` - Class hai ya nahi
- `toBeDisabled()` - Disabled hai ya nahi

---

## 🎓 Quick Examples

### Example 1: Simple Component Test

```typescript
import { render, screen } from '@/test/test-utils';
import Button from '../Button';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
});
```

### Example 2: Form Test

```typescript
import { render, screen } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';
import LoginForm from '../LoginForm';

test('submits form with valid data', async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  
  render(<LoginForm onSubmit={onSubmit} />);
  
  await user.type(screen.getByLabelText(/email/i), 'test@example.com');
  await user.type(screen.getByLabelText(/password/i), 'password123');
  await user.click(screen.getByRole('button', { name: /submit/i }));
  
  expect(onSubmit).toHaveBeenCalledWith({
    email: 'test@example.com',
    password: 'password123',
  });
});
```

### Example 3: E2E Test

```typescript
import { test, expect } from '@playwright/test';

test('complete user flow', async ({ page }) => {
  // Login
  await page.goto('/');
  await page.getByLabel(/email/i).fill('user@example.com');
  await page.getByLabel(/password/i).fill('password');
  await page.getByRole('button', { name: /login/i }).click();
  
  // Navigate to dashboard
  await expect(page).toHaveURL(/.*dashboard/);
  
  // Perform action
  await page.getByRole('button', { name: /create profile/i }).click();
  
  // Verify result
  await expect(page.getByText(/profile created/i)).toBeVisible();
});
```

---

## 🎯 Summary

1. **Unit Tests** - Fast, isolated, components aur functions ke liye
2. **E2E Tests** - Complete user flows ke liye
3. **Vitest** - Modern test runner (Jest alternative)
4. **React Testing Library** - User-centric testing
5. **Playwright** - Powerful E2E testing

**Remember:** Test user behavior, not implementation details!

---

**Happy Testing! 🚀**

Agar koi question ho ya kuch samajh nahi aaya, toh team se pucho ya documentation dekh lo!

