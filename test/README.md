# 🧪 Test Folder Structure - Complete Guide

Is folder me sabhi test files organized hain. Ye README aapko batayega ki kya kya hai aur kaise use karein.

## ⚠️ Important Note

**Sab test cases sirf `test/` folder me hain, components ke saath nahi!**

- ✅ **Correct:** `test/unit/components/auth/SignIn.test.tsx`
- ❌ **Wrong:** `src/components/auth/__tests__/SignIn.test.tsx`

Test files ko components ke saath nahi rakha jata. Sab kuch `test/` folder me organized hai.

## 📁 Folder Structure

```
test/
├── e2e/                    # End-to-End tests (Playwright)
│   ├── auth.spec.ts
│   ├── dashboard.spec.ts
│   └── navigation.spec.ts
│
├── unit/                   # Unit/Component tests (Vitest + RTL)
│   ├── setup.ts           # Unit tests ka setup
│   ├── components/
│   │   ├── auth/
│   │   │   └── SignIn.test.tsx
│   │   └── common/
│   │       └── markdown.test.tsx
│   └── lib/
│       └── utils.test.ts
│
├── integration/           # Integration tests (Vitest + RTL)
│   ├── setup.ts          # Integration tests ka setup
│   └── auth-flow.test.tsx
│
├── helpers/               # Test utilities aur helpers
│   ├── test-utils.tsx    # Custom render function
│   └── mocks.ts          # Mock data aur functions
│
└── Documentation Files:
    ├── GETTING_STARTED.md    # Quick start guide
    ├── README_PHASE_1.md     # Unit testing guide
    ├── README_PHASE_2.md     # Integration testing guide
    ├── README_PHASE_3.md     # E2E testing guide
    ├── README_PHASE_4.md     # Helpers guide
    ├── README_PHASE_5.md     # Best practices
    └── README_PHASE_6.md     # Troubleshooting
```

## 🎯 Test Types

### 1. **Unit Tests** (`test/unit/`)
- **Purpose:** Individual components aur functions ko test karna
- **Tools:** Vitest + React Testing Library
- **Speed:** ⚡ Fast
- **Example:** `SignIn.test.tsx`, `utils.test.ts`

### 2. **Integration Tests** (`test/integration/`)
- **Purpose:** Multiple components ko saath me test karna
- **Tools:** Vitest + React Testing Library
- **Speed:** 🚀 Medium
- **Example:** `auth-flow.test.tsx`

### 3. **E2E Tests** (`test/e2e/`)
- **Purpose:** Complete user flows ko real browser me test karna
- **Tools:** Playwright
- **Speed:** 🐢 Slow (but important!)
- **Example:** `auth.spec.ts`, `dashboard.spec.ts`

### 4. **Helpers** (`test/helpers/`)
- **Purpose:** Test utilities, mocks, aur helper functions
- **Files:** `test-utils.tsx`, `mocks.ts`

## 🚀 Quick Commands

### Unit Tests
```bash
# All unit tests
npm run test test/unit

# Watch mode
npm run test test/unit --watch

# Coverage
npm run test:coverage
```

### Integration Tests
```bash
# All integration tests
npm run test test/integration
```

### E2E Tests
```bash
# All E2E tests (pehle dev server start karo)
npm run dev              # Terminal 1
npm run test:e2e         # Terminal 2

# UI mode (interactive)
npm run test:e2e:ui

# Headed mode (browser visible)
npm run test:e2e:headed
```

## 📚 Documentation

### Getting Started
1. **[GETTING_STARTED.md](GETTING_STARTED.md)** - Quick start guide
   - Folder structure
   - Test types overview
   - Quick commands

### Detailed Guides
2. **[README_PHASE_1.md](README_PHASE_1.md)** - Unit Testing
   - Unit tests kaise likhein
   - Component testing
   - Utility function testing
   - Best practices

3. **[README_PHASE_2.md](README_PHASE_2.md)** - Integration Testing
   - Integration tests kaise likhein
   - Multiple components testing
   - Real user flows

4. **[README_PHASE_3.md](README_PHASE_3.md)** - E2E Testing
   - Playwright setup
   - E2E tests kaise likhein
   - Real browser testing

5. **[README_PHASE_4.md](README_PHASE_4.md)** - Helpers Guide
   - Test utilities kaise use karein
   - Custom render function
   - Mock data aur functions

6. **[README_PHASE_5.md](README_PHASE_5.md)** - Best Practices
   - Testing best practices
   - Code organization
   - Performance tips

7. **[README_PHASE_6.md](README_PHASE_6.md)** - Troubleshooting
   - Common issues aur solutions
   - Debugging tips
   - Quick checklist

## 🎓 Learning Path

Agar aap naye hain testing me, ye order follow karo:

1. **Start Here:** [GETTING_STARTED.md](GETTING_STARTED.md)
2. **Unit Tests:** [README_PHASE_1.md](README_PHASE_1.md)
3. **Integration Tests:** [README_PHASE_2.md](README_PHASE_2.md)
4. **E2E Tests:** [README_PHASE_3.md](README_PHASE_3.md)
5. **Helpers:** [README_PHASE_4.md](README_PHASE_4.md)
6. **Best Practices:** [README_PHASE_5.md](README_PHASE_5.md)
7. **Troubleshooting:** [README_PHASE_6.md](README_PHASE_6.md)

## 🛠️ Setup Files

### Unit Tests Setup
- **File:** `test/unit/setup.ts`
- **Purpose:** Unit tests ke liye global setup
- **Includes:** Cleanup, mocks reset

### Integration Tests Setup
- **File:** `test/integration/setup.ts`
- **Purpose:** Integration tests ke liye global setup
- **Includes:** API mocks, external services setup

### Setup Files
- **Unit Tests:** `test/unit/setup.ts` - Unit tests ke liye global setup
- **Integration Tests:** `test/integration/setup.ts` - Integration tests ke liye global setup

## 📝 Writing New Tests

**⚠️ Remember:** Test files ko components ke saath nahi, sirf `test/` folder me likho!

### Unit Test Example
```typescript
// ✅ Correct location: test/unit/components/MyComponent.test.tsx
// ❌ Wrong location: src/components/MyComponent/__tests__/MyComponent.test.tsx

import { render, screen } from '../../helpers/test-utils';
import MyComponent from '@/components/MyComponent';

test('should render component', () => {
  render(<MyComponent />);
  expect(screen.getByText(/hello/i)).toBeInTheDocument();
});
```

### Integration Test Example
```typescript
// test/integration/my-flow.test.tsx
import { render, screen, waitFor } from '../helpers/test-utils';
import App from '@/App';

test('should complete flow', async () => {
  render(<App />);
  // Test multiple components together
});
```

### E2E Test Example
```typescript
// test/e2e/my-flow.spec.ts
import { test, expect } from '@playwright/test';

test('should complete flow', async ({ page }) => {
  await page.goto('/');
  // Test in real browser
});
```

## ✅ Checklist

Naya test likhne se pehle:

- [ ] **Test file `test/` folder me hai, components ke saath nahi!**
- [ ] Sahi folder me file bani hai? (unit/integration/e2e)
- [ ] Setup file properly configured hai?
- [ ] Helpers se import kiya hai?
- [ ] Test name clear aur descriptive hai?
- [ ] User behavior test kar rahe hain, implementation nahi?

## 🎯 Summary

1. **test/unit/** - Individual components/functions
2. **test/integration/** - Multiple components together
3. **test/e2e/** - Complete user flows in real browser
4. **test/helpers/** - Reusable utilities
5. **Documentation** - Detailed guides har phase ke liye

**Happy Testing! 🧪🚀**

