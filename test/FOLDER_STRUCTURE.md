# 📁 Test Folder Structure - Complete Reference

Ye document aapko exact folder structure dikhata hai jo maintain karni hai.

## 🎯 Current Structure

```
test/
├── e2e/                          # End-to-End Tests (Playwright)
│   ├── auth.spec.ts              # Authentication E2E tests
│   ├── dashboard.spec.ts         # Dashboard E2E tests
│   └── navigation.spec.ts       # Navigation E2E tests
│
├── unit/                         # Unit/Component Tests (Vitest + RTL)
│   ├── setup.ts                  # Unit tests setup file
│   ├── components/               # Component tests
│   │   ├── auth/
│   │   │   └── SignIn.test.tsx   # SignIn component test
│   │   └── common/
│   │       └── markdown.test.tsx # Markdown component test
│   └── lib/                      # Utility function tests
│       └── utils.test.ts         # Utils function test
│
├── integration/                  # Integration Tests (Vitest + RTL)
│   ├── setup.ts                  # Integration tests setup file
│   └── auth-flow.test.tsx        # Complete auth flow test
│
├── helpers/                      # Test Utilities & Helpers
│   ├── test-utils.tsx            # Custom render function
│   └── mocks.ts                  # Mock data & functions
│
└── Documentation/                # All documentation files
    ├── README.md                 # Main overview
    ├── GETTING_STARTED.md        # Quick start guide
    ├── README_PHASE_1.md         # Unit testing guide
    ├── README_PHASE_2.md         # Integration testing guide
    ├── README_PHASE_3.md         # E2E testing guide
    ├── README_PHASE_4.md         # Helpers guide
    ├── README_PHASE_5.md         # Best practices
    ├── README_PHASE_6.md         # Troubleshooting
    └── FOLDER_STRUCTURE.md       # This file
```

## 📝 File Naming Conventions

### Test Files
- **Unit Tests:** `*.test.ts` or `*.test.tsx`
- **Integration Tests:** `*.test.ts` or `*.test.tsx`
- **E2E Tests:** `*.spec.ts`

### Setup Files
- **Unit Setup:** `test/unit/setup.ts`
- **Integration Setup:** `test/integration/setup.ts`

### Helper Files
- **Test Utils:** `test/helpers/test-utils.tsx`
- **Mocks:** `test/helpers/mocks.ts`

## 🗂️ Folder Organization Rules

### 1. **Unit Tests** (`test/unit/`)
- Component tests: `test/unit/components/[feature]/[Component].test.tsx`
- Utility tests: `test/unit/lib/[utility].test.ts`
- Redux tests: `test/unit/redux/[slice].test.ts`

### 2. **Integration Tests** (`test/integration/`)
- Flow tests: `test/integration/[feature]-flow.test.tsx`
- Multi-component tests: `test/integration/[feature].test.tsx`

### 3. **E2E Tests** (`test/e2e/`)
- Feature tests: `test/e2e/[feature].spec.ts`
- Flow tests: `test/e2e/[feature]-flow.spec.ts`

## ✅ What's Included

### Essential Files
- ✅ Setup files for each test type
- ✅ Helper utilities
- ✅ Example test files
- ✅ Documentation

### Removed (Unnecessary)
- ❌ `test/setup.ts` (duplicate, not used)
- ❌ `.gitkeep` files (not needed)
- ❌ Empty test cases (cleaned up)

## 🚫 What NOT to Do

1. **Don't create test files in `src/` folder**
   - ❌ `src/components/__tests__/`
   - ✅ `test/unit/components/`

2. **Don't create duplicate setup files**
   - ❌ `test/setup.ts` (already have unit/integration specific)
   - ✅ Use `test/unit/setup.ts` or `test/integration/setup.ts`

3. **Don't create empty test files**
   - ❌ Files with only comments
   - ✅ Either write tests or remove file

## 📋 Maintenance Checklist

Folder structure maintain karne ke liye:

- [ ] Test files `test/` folder me hain, `src/` me nahi
- [ ] Proper folder structure follow ho rahi hai
- [ ] Setup files correctly configured hain
- [ ] No duplicate or unnecessary files
- [ ] File naming conventions follow ho rahe hain
- [ ] Empty test cases removed hain

## 🎯 Quick Reference

### Where to Put New Tests?

| Test Type | Location | Example |
|-----------|----------|---------|
| Component Unit Test | `test/unit/components/[feature]/[Component].test.tsx` | `test/unit/components/auth/SignIn.test.tsx` |
| Utility Test | `test/unit/lib/[utility].test.ts` | `test/unit/lib/utils.test.ts` |
| Integration Test | `test/integration/[feature]-flow.test.tsx` | `test/integration/auth-flow.test.tsx` |
| E2E Test | `test/e2e/[feature].spec.ts` | `test/e2e/auth.spec.ts` |

## 🔄 Updates

- **Last Updated:** Folder structure cleaned and optimized
- **Removed:** Unnecessary files and empty test cases
- **Maintained:** Clean, organized structure for easy management

**Keep this structure clean and organized! 🧹✨**

