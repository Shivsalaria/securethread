# 🔗 Phase 2: Integration Testing Guide (Hinglish Me)

Is guide me aapko pata chalega ki **Integration Tests** kaise likhne hain.

## 🎯 Integration Testing Kya Hai?

Integration testing me hum **multiple components** ko **saath me** test karte hain. Ye verify karta hai ki components ek saath kaise interact karte hain.

### Difference:

| Unit Test | Integration Test |
|-----------|------------------|
| Single component | Multiple components |
| Isolated | Connected |
| Fast | Slower than unit |
| Example: `SignIn` component | Example: Login → Dashboard flow |

## 📁 Folder Structure

```
test/integration/
├── setup.ts                    # Integration tests ka setup
└── auth-flow.test.tsx          # Complete auth flow test
```

## 🛠️ Setup File

`test/integration/setup.ts` me humne kya setup kiya:

```typescript
import { expect, afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

beforeEach(() => {
  // Integration test specific setup
  // Mock external services, APIs, etc.
});
```

**Kya ho raha hai?**
- `beforeEach` - Har test se pehle setup (APIs mock karna, etc.)
- `afterEach` - Har test ke baad cleanup

## 📝 Example: Integration Test

### Auth Flow Test (`test/integration/auth-flow.test.tsx`)

```typescript
import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '../helpers/test-utils';
import userEvent from '@testing-library/user-event';
import App from '@/App';

describe('Authentication Flow - Integration Test', () => {
  it('should complete full login flow', async () => {
    const user = userEvent.setup();
    
    // 1. Render complete app
    render(<App />);

    // 2. Verify sign in page
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();

    // 3. Fill and submit form
    await user.type(screen.getByLabelText(/email address/i), 'test@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    await user.click(screen.getByRole('button', { name: /login/i }));

    // 4. Wait for success
    await waitFor(() => {
      expect(screen.getByText(/access granted/i)).toBeInTheDocument();
    });

    // 5. Verify navigation
    await waitFor(() => {
      expect(screen.queryByLabelText(/email address/i)).not.toBeInTheDocument();
    });
  });
});
```

**Kya ho raha hai?**
1. Complete `App` component render hota hai
2. Sign in form fill karte hain
3. Submit karte hain
4. Success message verify karte hain
5. Navigation verify karte hain

## 🎨 When to Use Integration Tests?

### ✅ Use Integration Tests For:

1. **Complete User Flows**
   - Login → Dashboard → Logout
   - Form submission → Success message → Redirect

2. **Component Interactions**
   - Parent-Child component communication
   - Multiple components working together

3. **Redux + Router Integration**
   - State management + routing together
   - Navigation with state updates

### ❌ Don't Use For:

- Simple component rendering (use unit tests)
- Individual function logic (use unit tests)
- Very fast feedback needed (use unit tests)

## 📝 More Examples

### Example 1: Form Submission Flow

```typescript
describe('Profile Creation Flow', () => {
  it('should create profile and navigate', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Login first
    await user.type(screen.getByLabelText(/email/i), 'test@example.com');
    await user.click(screen.getByRole('button', { name: /login/i }));
    
    // Wait for dashboard
    await waitFor(() => {
      expect(screen.getByText(/dashboard/i)).toBeInTheDocument();
    });
    
    // Create profile
    await user.click(screen.getByRole('button', { name: /create profile/i }));
    await user.type(screen.getByLabelText(/profile name/i), 'Test Profile');
    await user.click(screen.getByRole('button', { name: /save/i }));
    
    // Verify success
    await waitFor(() => {
      expect(screen.getByText(/profile created/i)).toBeInTheDocument();
    });
  });
});
```

### Example 2: Redux + Router Integration

```typescript
describe('Navigation with Redux State', () => {
  it('should update state on navigation', async () => {
    render(<App />);
    
    // Login
    // ... login code ...
    
    // Navigate to profile
    await user.click(screen.getByText(/profile/i));
    
    // Verify state updated
    const store = getStore(); // Helper function
    expect(store.getState().profile.activeProfile).toBeTruthy();
  });
});
```

## 🚀 Test Run Karo

```bash
# All integration tests
npm run test test/integration

# Watch mode
npm run test test/integration --watch

# Specific file
npm run test test/integration/auth-flow.test.tsx
```

## ✅ Best Practices

### 1. **Test Real User Flows**

```typescript
// ✅ Good - Real user flow
it('should login and see dashboard', async () => {
  // Complete flow
});

// ❌ Bad - Too specific
it('should call setState 3 times', () => {
  // Implementation detail
});
```

### 2. **Use Real Components**

```typescript
// ✅ Good - Real App component
render(<App />);

// ❌ Bad - Mocked components
render(<MockedApp />);
```

### 3. **Test Multiple Steps**

```typescript
it('should complete multi-step flow', async () => {
  // Step 1: Login
  // Step 2: Navigate
  // Step 3: Perform action
  // Step 4: Verify result
});
```

### 4. **Mock External Services**

```typescript
beforeEach(() => {
  // Mock API calls
  vi.mock('@/api/auth', () => ({
    login: vi.fn().mockResolvedValue({ success: true }),
  }));
});
```

## 🎯 Summary

1. **Integration tests** - Multiple components ko saath me test karte hain
2. **Real flows** - Complete user flows test karte hain
3. **Slower** - Unit tests se thoda slow hote hain
4. **Important** - User experience verify karte hain

**Next:** [E2E Testing Guide](README_PHASE_3.md) padho! 🚀

