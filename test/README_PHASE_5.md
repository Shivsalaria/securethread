# ✅ Phase 5: Best Practices (Hinglish Me)

Is guide me aapko pata chalega ki testing ke **Best Practices** kya hain.

## 🎯 General Best Practices

### 1. **Test User Behavior, Not Implementation**

```typescript
// ❌ Bad - Implementation detail test kar rahe hain
test('should have className btn-primary', () => {
  expect(button.className).toBe('btn-primary');
});

// ✅ Good - User behavior test kar rahe hain
test('should show login button', () => {
  expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
});
```

**Kyun?** - Implementation change ho sakti hai, but user behavior same rahega.

### 2. **Use Accessible Queries**

Priority order (best to worst):

1. **`getByRole`** ✅ - Accessibility ke liye best
   ```typescript
   screen.getByRole('button', { name: /login/i })
   ```

2. **`getByLabelText`** ✅ - Form inputs ke liye
   ```typescript
   screen.getByLabelText(/email address/i)
   ```

3. **`getByText`** ✅ - Text content ke liye
   ```typescript
   screen.getByText(/welcome/i)
   ```

4. **`getByTestId`** ⚠️ - Last resort only
   ```typescript
   screen.getByTestId('submit-btn')
   ```

### 3. **One Test, One Thing**

```typescript
// ❌ Bad - Multiple things ek test me
test('should validate form and submit and navigate', () => {
  // Too many things!
});

// ✅ Good - One thing per test
test('should validate email format', () => {
  // Test email validation
});

test('should submit form on valid input', () => {
  // Test form submission
});

test('should navigate after successful submit', () => {
  // Test navigation
});
```

### 4. **Clear Test Names**

```typescript
// ❌ Bad - Unclear
test('test 1', () => {});
test('works', () => {});

// ✅ Good - Clear aur descriptive
test('should show error when email is invalid', () => {});
test('should disable submit button when form is invalid', () => {});
```

### 5. **Arrange-Act-Assert Pattern**

```typescript
test('should login successfully', async () => {
  // Arrange - Setup
  const user = userEvent.setup();
  render(<SignIn />);
  const emailInput = screen.getByLabelText(/email/i);
  const passwordInput = screen.getByLabelText(/password/i);
  
  // Act - Perform action
  await user.type(emailInput, 'test@example.com');
  await user.type(passwordInput, 'password123');
  await user.click(screen.getByRole('button', { name: /login/i }));
  
  // Assert - Verify result
  await waitFor(() => {
    expect(screen.getByText(/access granted/i)).toBeInTheDocument();
  });
});
```

## 🧩 Unit Testing Best Practices

### 1. **Test in Isolation**

```typescript
// ✅ Good - Component isolated test
test('should render button', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByRole('button')).toBeInTheDocument();
});

// ❌ Bad - Dependencies ke saath
test('should render button', () => {
  render(<App />); // Too much!
  expect(screen.getByRole('button')).toBeInTheDocument();
});
```

### 2. **Mock External Dependencies**

```typescript
// ✅ Good - API mock kiya
vi.mock('@/api/auth', () => ({
  login: vi.fn().mockResolvedValue({ success: true }),
}));

// ❌ Bad - Real API call (slow, unreliable)
test('should login', async () => {
  // Real API call - slow!
});
```

### 3. **Test Edge Cases**

```typescript
// Normal case
test('should handle valid input', () => {});

// Edge cases
test('should handle empty input', () => {});
test('should handle null input', () => {});
test('should handle very long input', () => {});
```

## 🔗 Integration Testing Best Practices

### 1. **Test Real User Flows**

```typescript
// ✅ Good - Real user flow
test('should login and see dashboard', async () => {
  // Complete flow
});

// ❌ Bad - Too specific
test('should call setState 3 times', () => {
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

### 3. **Test Component Interactions**

```typescript
test('should update parent when child changes', async () => {
  render(<ParentComponent />);
  
  // Child component me change karo
  await user.type(screen.getByLabelText(/child input/i), 'value');
  
  // Parent me verify karo
  expect(screen.getByText(/updated/i)).toBeInTheDocument();
});
```

## 🌐 E2E Testing Best Practices

### 1. **Test Critical Paths Only**

```typescript
// ✅ Good - Critical user flows
test('should complete purchase flow', async () => {
  // Login → Add to cart → Checkout → Payment
});

// ❌ Bad - Every small thing (too slow)
test('should change button color on hover', async () => {
  // E2E me nahi, unit test me karo
});
```

### 2. **Use Page Object Model (Optional)**

```typescript
// helpers/page-objects/LoginPage.ts
export class LoginPage {
  constructor(private page: Page) {}
  
  async login(email: string, password: string) {
    await this.page.getByLabel(/email/i).fill(email);
    await this.page.getByLabel(/password/i).fill(password);
    await this.page.getByRole('button', { name: /login/i }).click();
  }
}

// Test me use
test('should login', async ({ page }) => {
  const loginPage = new LoginPage(page);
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

## 🎨 Code Organization

### 1. **Organize Tests by Feature**

```
test/unit/
├── components/
│   ├── auth/
│   │   └── SignIn.test.tsx
│   └── dashboard/
│       └── Dashboard.test.tsx
└── lib/
    └── utils.test.ts
```

### 2. **Use describe Blocks**

```typescript
describe('SignIn Component', () => {
  describe('Form Validation', () => {
    test('should validate email', () => {});
    test('should validate password', () => {});
  });
  
  describe('Form Submission', () => {
    test('should submit on valid input', () => {});
    test('should show error on invalid input', () => {});
  });
});
```

### 3. **Keep Tests DRY (Don't Repeat Yourself)**

```typescript
// ❌ Bad - Repeated code
test('test 1', () => {
  render(<Component />);
  // ... test code
});

test('test 2', () => {
  render(<Component />); // Repeated!
  // ... test code
});

// ✅ Good - Use beforeEach
describe('Component', () => {
  beforeEach(() => {
    render(<Component />);
  });
  
  test('test 1', () => {
    // ... test code
  });
  
  test('test 2', () => {
    // ... test code
  });
});
```

## 🚀 Performance Best Practices

### 1. **Fast Unit Tests**

```typescript
// ✅ Good - Fast, isolated
test('should render', () => {
  render(<Component />);
});

// ❌ Bad - Slow, external dependencies
test('should render', async () => {
  await fetch('https://api.example.com/data'); // Slow!
  render(<Component />);
});
```

### 2. **Mock Heavy Operations**

```typescript
// ✅ Good - Mock heavy operation
vi.mock('@/utils/heavyCalculation', () => ({
  calculate: vi.fn().mockReturnValue(100),
}));

// ❌ Bad - Real heavy operation
import { heavyCalculation } from '@/utils/heavyCalculation';
// Slow!
```

## 📝 Documentation

### 1. **Comment Complex Tests**

```typescript
test('should handle complex scenario', () => {
  // Step 1: Setup initial state
  // Step 2: Trigger action
  // Step 3: Verify multiple conditions
});
```

### 2. **Use Descriptive Names**

```typescript
// ✅ Good - Self-documenting
test('should show error when email format is invalid', () => {});

// ❌ Bad - Needs comment
test('test email', () => {
  // Tests invalid email format
});
```

## 🎯 Summary

1. **Test user behavior**, not implementation
2. **Use accessible queries** (getByRole, getByLabelText)
3. **One test, one thing**
4. **Clear test names**
5. **Arrange-Act-Assert pattern**
6. **Mock external dependencies**
7. **Test edge cases**
8. **Organize tests properly**

**Next:** [Troubleshooting Guide](README_PHASE_6.md) padho! 🚀

