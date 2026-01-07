# 📝 Phase 1: Unit Testing Guide (Hinglish Me)

Is guide me aapko pata chalega ki **Unit Tests** kaise likhne hain.

## 🎯 Unit Testing Kya Hai?

Unit testing me hum **individual components** aur **functions** ko test karte hain. Har component ko **isolated** (alag) tarike se test kiya jata hai.

### Example:
- ✅ `SignIn` component ko test karna
- ✅ `cn()` utility function ko test karna
- ✅ Redux slice ko test karna

## 📁 Folder Structure

```
test/unit/
├── setup.ts                    # Unit tests ka setup
├── components/
│   ├── auth/
│   │   └── SignIn.test.tsx     # SignIn component test
│   └── common/
│       └── markdown.test.tsx  # Markdown component test
└── lib/
    └── utils.test.ts          # Utility functions test
```

## 🛠️ Setup File

`test/unit/setup.ts` me humne kya setup kiya:

```typescript
import { expect, afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

// Har test ke baad cleanup
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
```

**Kya ho raha hai?**
- `cleanup()` - DOM se rendered components ko remove karta hai
- `vi.clearAllMocks()` - Sab mocks ko reset karta hai

## 📝 Example: Component Test

### SignIn Component Test (`test/unit/components/auth/SignIn.test.tsx`)

```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '../../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import SignIn from '@/components/auth/SignIn';

describe('SignIn Component - Unit Test', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render sign in form', () => {
    render(<SignIn />);
    
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });
});
```

**Kya ho raha hai?**
1. `describe` - Test group banata hai
2. `it` - Individual test case
3. `render` - Component ko render karta hai (helpers se aata hai)
4. `screen` - Rendered component ko query karne ke liye
5. `expect` - Assertion (check karta hai)

## 📝 Example: Utility Function Test

### Utils Test (`test/unit/lib/utils.test.ts`)

```typescript
import { describe, it, expect } from 'vitest';
import { cn } from '@/lib/utils';

describe('cn utility function - Unit Test', () => {
  it('should merge class names correctly', () => {
    const result = cn('text-white', 'bg-blue-500');
    expect(result).toContain('text-white');
    expect(result).toContain('bg-blue-500');
  });
});
```

**Simple hai na?** - Function ko call karo, result check karo!

## 🎨 Test Helpers Ka Use

Humne `test/helpers/test-utils.tsx` me ek custom `render` function banaya hai jo automatically:
- Redux Provider add karta hai
- React Router add karta hai
- Sab kuch setup kar deta hai

**Kyun?** - Har test me manually setup karne ki zarurat nahi!

```typescript
// Instead of this:
render(
  <Provider store={store}>
    <BrowserRouter>
      <SignIn />
    </BrowserRouter>
  </Provider>
);

// You can just do:
import { render } from '../../helpers/test-utils';
render(<SignIn />);
```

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
1. `getByRole` (best) ✅
2. `getByLabelText` ✅
3. `getByText` ✅
4. `getByTestId` (last resort) ⚠️

### 3. **One Test, One Thing**

```typescript
// ✅ Good - Clear aur focused
it('should show error on empty form', async () => {
  // Test code
});

// ❌ Bad - Multiple things ek test me
it('should validate form and submit and navigate', async () => {
  // Too many things!
});
```

### 4. **Mock External Dependencies**

```typescript
// Mock API calls
vi.mock('@/redux/asyncthunk/md', () => ({
  getMd: vi.fn(),
  createMd: vi.fn(),
}));
```

## 🚀 Test Run Karo

```bash
# All unit tests
npm run test test/unit

# Watch mode (auto-run on changes)
npm run test test/unit --watch

# Specific file
npm run test test/unit/components/auth/SignIn.test.tsx
```

## 📚 Common Patterns

### Testing User Interactions

```typescript
import userEvent from '@testing-library/user-event';

test('should handle user input', async () => {
  const user = userEvent.setup();
  render(<SignIn />);
  
  const input = screen.getByLabelText(/email/i);
  await user.type(input, 'test@example.com');
  
  expect(input).toHaveValue('test@example.com');
});
```

### Testing Async Operations

```typescript
import { waitFor } from '@testing-library/react';

test('should load data', async () => {
  render(<Component />);
  
  await waitFor(() => {
    expect(screen.getByText(/loaded/i)).toBeInTheDocument();
  });
});
```

### Testing Redux Components

```typescript
import { createMockStore } from '../../helpers/test-utils';
import { Provider } from 'react-redux';

test('should work with Redux', () => {
  const mockStore = createMockStore({
    profile: { activeProfile: 'test' }
  });
  
  render(
    <Provider store={mockStore}>
      <MyComponent />
    </Provider>
  );
});
```

## 🎯 Summary

1. **Unit tests** - Individual components/functions ke liye
2. **Isolated** - Har test independent hota hai
3. **Fast** - Unit tests bahut fast hote hain
4. **Helpers** - `test/helpers/test-utils.tsx` use karo
5. **Best Practices** - User behavior test karo, implementation nahi

**Next:** [Integration Testing Guide](README_PHASE_2.md) padho! 🚀

