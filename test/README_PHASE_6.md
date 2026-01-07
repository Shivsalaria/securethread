# 🐛 Phase 6: Troubleshooting Guide (Hinglish Me)

Is guide me aapko common issues aur unke solutions milenge.

## 🔧 Common Issues aur Solutions

### 1. **"Cannot find module '@/test/test-utils'"**

**Problem:**
```
Error: Cannot find module '@/test/test-utils'
```

**Solution:**
Import path update karo:
```typescript
// ❌ Old path (src/test se)
import { render } from '@/test/test-utils';

// ✅ New path (test/helpers se)
import { render } from '../helpers/test-utils';
// ya
import { render } from '../../helpers/test-utils'; // nested folders se
```

### 2. **"toBeInTheDocument is not a function"**

**Problem:**
```
TypeError: expect(...).toBeInTheDocument is not a function
```

**Solution:**
Setup file me jest-dom import karo:
```typescript
// test/unit/setup.ts ya test/integration/setup.ts
import '@testing-library/jest-dom/vitest';
```

Aur `vite.config.ts` me setup file specify karo:
```typescript
test: {
  setupFiles: ['./test/unit/setup.ts'], // ya './test/integration/setup.ts'
}
```

### 3. **"Redux store not found"**

**Problem:**
```
Error: Could not find "store" in the context
```

**Solution:**
Custom render function use karo:
```typescript
// ✅ Good - Helper use karo
import { render } from '../helpers/test-utils';
render(<Component />);

// ❌ Bad - Manual render (store missing)
import { render } from '@testing-library/react';
render(<Component />);
```

### 4. **"useNavigate() must be used within Router"**

**Problem:**
```
Error: useNavigate() may be used only in the context of a Router component
```

**Solution:**
Custom render function use karo (automatically Router add karta hai):
```typescript
import { render } from '../helpers/test-utils';
render(<Component />); // Router automatically included!
```

### 5. **E2E Tests Fail - "Cannot connect to browser"**

**Problem:**
```
Error: BrowserType.launch: Executable doesn't exist
```

**Solution:**
Playwright browsers install karo:
```bash
npx playwright install
```

### 6. **E2E Tests Timeout**

**Problem:**
```
Timeout of 30000ms exceeded
```

**Solution:**
`playwright.config.ts` me timeout increase karo:
```typescript
export default defineConfig({
  timeout: 60000, // 60 seconds
  test: {
    timeout: 30000, // Per test timeout
  },
});
```

### 7. **"Element not found" in E2E Tests**

**Problem:**
```
Error: locator.click: Timeout 30000ms exceeded
```

**Solution:**
Wait for element:
```typescript
// ❌ Bad - Direct click
await page.getByRole('button').click();

// ✅ Good - Wait first
await page.waitForSelector('button');
await page.getByRole('button').click();

// Ya better - Playwright automatically waits
await expect(page.getByRole('button')).toBeVisible();
await page.getByRole('button').click();
```

### 8. **Tests Pass Locally but Fail in CI**

**Problem:**
Tests local me pass hote hain but CI me fail.

**Solution:**
1. **Environment variables check karo:**
   ```typescript
   // CI me different env vars ho sakte hain
   process.env.NODE_ENV === 'test'
   ```

2. **Timeouts increase karo:**
   ```typescript
   // CI me slow ho sakta hai
   test.setTimeout(60000);
   ```

3. **Mock external services:**
   ```typescript
   // CI me real APIs available nahi ho sakte
   vi.mock('@/api/service', () => ({
     fetchData: vi.fn().mockResolvedValue(mockData),
   }));
   ```

### 9. **"Module not found" Errors**

**Problem:**
```
Error: Cannot find module '@/components/Component'
```

**Solution:**
1. **Path alias check karo:**
   ```typescript
   // vite.config.ts
   resolve: {
     alias: {
       "@": resolve(__dirname, "./src"),
     },
   },
   ```

2. **tsconfig.json check karo:**
   ```json
   {
     "compilerOptions": {
       "paths": {
         "@/*": ["./src/*"]
       }
     }
   }
   ```

### 10. **Async Tests Not Waiting**

**Problem:**
Test pass ho jata hai before async operation complete.

**Solution:**
`waitFor` use karo:
```typescript
// ❌ Bad - No wait
test('should show message', () => {
  render(<Component />);
  expect(screen.getByText(/message/i)).toBeInTheDocument(); // Might fail!
});

// ✅ Good - Wait for async
test('should show message', async () => {
  render(<Component />);
  await waitFor(() => {
    expect(screen.getByText(/message/i)).toBeInTheDocument();
  });
});
```

### 11. **Mock Not Working**

**Problem:**
Mock function call nahi ho raha.

**Solution:**
1. **Mock order check karo:**
   ```typescript
   // ✅ Good - Mock before import
   vi.mock('@/api/service', () => ({
     fetchData: vi.fn(),
   }));
   
   import { fetchData } from '@/api/service';
   ```

2. **Mock reset karo:**
   ```typescript
   beforeEach(() => {
     vi.clearAllMocks();
   });
   ```

### 12. **Coverage Report Not Showing**

**Problem:**
Coverage report generate nahi ho raha.

**Solution:**
1. **Coverage provider install karo:**
   ```bash
   npm install -D @vitest/coverage-v8
   ```

2. **Config check karo:**
   ```typescript
   // vite.config.ts
   test: {
     coverage: {
       provider: 'v8',
       reporter: ['text', 'json', 'html'],
     },
   },
   ```

3. **Run command:**
   ```bash
   npm run test:coverage
   ```

## 🔍 Debugging Tips

### 1. **Debug Unit Tests**

```typescript
// Vitest UI mode
npm run test:ui

// Specific test debug
test.only('should debug this', () => {
  // Only this test will run
});
```

### 2. **Debug E2E Tests**

```typescript
// Headed mode (browser visible)
npm run test:e2e:headed

// UI mode (interactive)
npm run test:e2e:ui

// Debug mode
npx playwright test --debug
```

### 3. **Console Logs**

```typescript
test('should debug', async ({ page }) => {
  // Console logs dekhne ke liye
  page.on('console', msg => console.log(msg.text()));
  
  await page.goto('/');
});
```

### 4. **Screenshots**

```typescript
test('should take screenshot', async ({ page }) => {
  await page.goto('/');
  await page.screenshot({ path: 'debug.png' });
});
```

## 📚 Useful Commands

### Unit Tests

```bash
# All tests
npm run test

# Watch mode
npm run test --watch

# Specific file
npm run test test/unit/components/auth/SignIn.test.tsx

# Coverage
npm run test:coverage
```

### E2E Tests

```bash
# All tests
npm run test:e2e

# Specific browser
npx playwright test --project=chromium

# Specific file
npx playwright test test/e2e/auth.spec.ts

# Debug mode
npx playwright test --debug
```

## 🎯 Quick Checklist

Agar test fail ho raha hai, ye check karo:

- [ ] Import paths sahi hain?
- [ ] Setup files properly configured hain?
- [ ] Mocks properly set up hain?
- [ ] Async operations ke liye `waitFor` use kiya?
- [ ] Element visible hai before interaction?
- [ ] Timeouts sufficient hain?
- [ ] Environment variables set hain?

## 🆘 Still Having Issues?

1. **Error message carefully padho** - Usually solution hint deta hai
2. **Documentation check karo** - Vitest, RTL, Playwright docs
3. **Stack Overflow** - Similar issues search karo
4. **Team se pucho** - Kisi ne pehle face kiya ho sakta hai

## 🎯 Summary

1. **Import paths** - New folder structure ke according update karo
2. **Setup files** - Properly configured honi chahiye
3. **Mocks** - Correctly set up karo
4. **Async** - `waitFor` use karo
5. **Debug** - UI mode ya headed mode use karo

**Happy Debugging! 🐛🔧**

