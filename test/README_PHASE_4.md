# 🛠️ Phase 4: Helpers Guide (Hinglish Me)

Is guide me aapko pata chalega ki **Test Helpers** kaise use karein.

## 🎯 Helpers Kya Hain?

Helpers wo utilities hain jo testing ko **easy** aur **reusable** banate hain. Inhe har test me use kar sakte hain.

## 📁 Folder Structure

```
test/helpers/
├── test-utils.tsx    # Custom render function aur utilities
└── mocks.ts          # Mock data aur functions
```

## 🛠️ test-utils.tsx

### Custom Render Function

Is file me humne ek custom `render` function banaya hai jo automatically:
- ✅ Redux Provider add karta hai
- ✅ React Router add karta hai
- ✅ Sab kuch setup kar deta hai

**Kyun?** - Har test me manually setup karne ki zarurat nahi!

### Usage:

```typescript
// ❌ Without helper (manual setup)
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';

render(
  <Provider store={store}>
    <BrowserRouter>
      <MyComponent />
    </BrowserRouter>
  </Provider>
);

// ✅ With helper (easy!)
import { render } from '../helpers/test-utils';

render(<MyComponent />);
```

### Available Functions:

#### 1. **render()** - Custom render function

```typescript
import { render, screen } from '../helpers/test-utils';
import MyComponent from '@/components/MyComponent';

test('should render component', () => {
  render(<MyComponent />);
  expect(screen.getByText(/hello/i)).toBeInTheDocument();
});
```

#### 2. **createMockStore()** - Mock Redux store

```typescript
import { createMockStore } from '../helpers/test-utils';
import { Provider } from 'react-redux';

test('should work with mock store', () => {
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

### Mock Data:

```typescript
import { mockProfile, mockUser } from '../helpers/test-utils';

test('should use mock data', () => {
  const profile = mockProfile; // { id: '1', name: 'Test Profile', ... }
  const user = mockUser;       // { email: 'test@example.com', ... }
});
```

## 🎭 mocks.ts

Is file me common mocks hain jo har jagah use ho sakte hain.

### Available Mocks:

#### 1. **createMockReduxStore()** - Mock Redux store

```typescript
import { createMockReduxStore } from '../helpers/mocks';

const mockStore = createMockReduxStore({
  profile: { activeProfile: 'test' }
});

// Use in tests
expect(mockStore.getState()).toEqual({ profile: { activeProfile: 'test' } });
```

#### 2. **mockNavigate** - Mock React Router navigate

```typescript
import { mockNavigate } from '../helpers/mocks';
import { vi } from 'vitest';

vi.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}));

// Test me use karo
expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
```

#### 3. **mockLocation** - Mock React Router location

```typescript
import { mockLocation } from '../helpers/mocks';

vi.mock('react-router-dom', () => ({
  useLocation: () => mockLocation,
}));
```

#### 4. **mockApiResponses** - Common API responses

```typescript
import { mockApiResponses } from '../helpers/mocks';

// Success response
const successResponse = mockApiResponses.success;
// { status: 200, data: { success: true } }

// Error response
const errorResponse = mockApiResponses.error;
// { status: 400, data: { error: 'Bad Request' } }
```

#### 5. **mockLocalStorage** - Mock localStorage

```typescript
import { mockLocalStorage } from '../helpers/mocks';

// Setup
Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
});

// Use
mockLocalStorage.getItem.mockReturnValue('test-value');
expect(mockLocalStorage.getItem).toHaveBeenCalledWith('key');
```

## 📝 Examples

### Example 1: Using Custom Render

```typescript
import { render, screen } from '../helpers/test-utils';
import SignIn from '@/components/auth/SignIn';

test('should render sign in', () => {
  // Automatically has Redux + Router!
  render(<SignIn />);
  
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
});
```

### Example 2: Using Mock Store

```typescript
import { render, createMockStore } from '../helpers/test-utils';
import { Provider } from 'react-redux';
import ProfileComponent from '@/components/Profile';

test('should work with mock store', () => {
  const mockStore = createMockStore({
    profile: {
      activeProfile: 'test-profile',
      profiles: [{ id: '1', name: 'Test' }]
    }
  });
  
  render(
    <Provider store={mockStore}>
      <ProfileComponent />
    </Provider>
  );
  
  // Test your component
});
```

### Example 3: Using Mock Navigate

```typescript
import { mockNavigate } from '../helpers/mocks';
import { vi } from 'vitest';

vi.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
  // ... other exports
}));

test('should navigate on click', async () => {
  render(<MyComponent />);
  
  await userEvent.click(screen.getByRole('button', { name: /go/i }));
  
  expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
});
```

### Example 4: Using Mock API

```typescript
import { mockApiResponses } from '../helpers/mocks';
import { vi } from 'vitest';

vi.mock('@/api/auth', () => ({
  login: vi.fn().mockResolvedValue(mockApiResponses.success),
}));

test('should handle API success', async () => {
  render(<LoginForm />);
  
  // Form submit karo
  // API success response verify karo
});
```

## 🎨 Creating Custom Helpers

Agar aapko custom helpers chahiye, `test/helpers/` me naye files bana sakte hain:

### Example: Custom Helper File

```typescript
// test/helpers/auth-helpers.ts
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

export async function loginAsUser(email: string, password: string) {
  const user = userEvent.setup();
  
  await user.type(screen.getByLabelText(/email/i), email);
  await user.type(screen.getByLabelText(/password/i), password);
  await user.click(screen.getByRole('button', { name: /login/i }));
}

// Use in tests
import { loginAsUser } from '../helpers/auth-helpers';

test('should login', async () => {
  render(<App />);
  await loginAsUser('test@example.com', 'password123');
  // Continue test...
});
```

## ✅ Best Practices

### 1. **Reuse Helpers**

```typescript
// ✅ Good - Helper use karo
import { render } from '../helpers/test-utils';
render(<Component />);

// ❌ Bad - Manual setup har jagah
render(
  <Provider store={store}>
    <BrowserRouter>
      <Component />
    </BrowserRouter>
  </Provider>
);
```

### 2. **Organize Helpers**

```
test/helpers/
├── test-utils.tsx      # General utilities
├── mocks.ts            # Common mocks
├── auth-helpers.ts     # Auth specific helpers
└── api-helpers.ts      # API specific helpers
```

### 3. **Document Helpers**

```typescript
/**
 * Custom render function with Redux and Router
 * 
 * @param ui - Component to render
 * @param options - Additional render options
 * @returns Render result
 */
export const render = (ui: ReactElement, options?: RenderOptions) => {
  // Implementation
};
```

## 🎯 Summary

1. **test-utils.tsx** - Custom render function aur utilities
2. **mocks.ts** - Common mocks aur mock data
3. **Reusable** - Har test me use kar sakte hain
4. **Easy** - Manual setup ki zarurat nahi

**Next:** [Best Practices](README_PHASE_5.md) padho! 🚀

