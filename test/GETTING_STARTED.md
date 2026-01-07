# 🚀 Testing Setup - Getting Started (Hinglish Me)

Is file me aapko pata chalega ki humne testing kaise organize kiya hai aur kaise start karein.

## ⚠️ Important Note

**Sab test cases sirf `test/` folder me hain, components ke saath nahi!**

- ✅ **Correct:** `test/unit/components/auth/SignIn.test.tsx`
- ❌ **Wrong:** `src/components/auth/__tests__/SignIn.test.tsx`

Test files ko components ke saath nahi rakha jata. Sab kuch `test/` folder me organized hai.

## 📁 Folder Structure

```
test/
├── e2e/              # End-to-End tests (Playwright)
├── unit/              # Unit/Component tests (Vitest + RTL)
├── integration/       # Integration tests (Multiple components together)
├── helpers/           # Test utilities aur helpers
└── GETTING_STARTED.md # Ye file
```

## 🎯 Test Types

### 1. **Unit Tests** (`test/unit/`)
- **Kya hai?** - Individual components aur functions ko test karna
- **Tools:** Vitest + React Testing Library
- **Example:** `SignIn.test.tsx`, `utils.test.ts`

### 2. **Integration Tests** (`test/integration/`)
- **Kya hai?** - Multiple components ko saath me test karna
- **Tools:** Vitest + React Testing Library
- **Example:** `auth-flow.test.tsx`

### 3. **E2E Tests** (`test/e2e/`)
- **Kya hai?** - Complete user flows ko real browser me test karna
- **Tools:** Playwright
- **Example:** `auth.spec.ts`, `dashboard.spec.ts`

### 4. **Helpers** (`test/helpers/`)
- **Kya hai?** - Test utilities, mocks, aur helper functions
- **Files:** `test-utils.tsx`, `mocks.ts`

## 🏃 Quick Start

### Unit Tests Run Karo:
```bash
npm run test
```

### E2E Tests Run Karo:
```bash
# Pehle dev server start karo (ek terminal me)
npm run dev

# Dusre terminal me E2E tests run karo
npm run test:e2e
```

### Specific Folder ke Tests:
```bash
# Sirf unit tests
npm run test test/unit

# Sirf integration tests
npm run test test/integration
```

## 📚 Detailed Guides

Har test type ke liye detailed guide:

1. **[Unit Testing Guide](README_PHASE_1.md)** - Unit tests kaise likhein
2. **[Integration Testing Guide](README_PHASE_2.md)** - Integration tests kaise likhein
3. **[E2E Testing Guide](README_PHASE_3.md)** - E2E tests kaise likhein
4. **[Helpers Guide](README_PHASE_4.md)** - Test helpers kaise use karein
5. **[Best Practices](README_PHASE_5.md)** - Testing best practices
6. **[Troubleshooting](README_PHASE_6.md)** - Common issues aur solutions

## 🎓 Next Steps

1. Pehle [Unit Testing Guide](README_PHASE_1.md) padho
2. Phir [Integration Testing Guide](README_PHASE_2.md) dekho
3. E2E tests ke liye [E2E Testing Guide](README_PHASE_3.md) follow karo

**Happy Testing! 🧪**

