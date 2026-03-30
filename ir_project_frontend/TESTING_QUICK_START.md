# 🚀 Quick Start Guide - Testing Suite Setup

## Step 1: Install Dependencies

```bash
cd ir_project_frontend
npm install
```

This will install:

- ✅ `vitest` - Test runner
- ✅ `@vue/test-utils` - Vue component testing utilities
- ✅ `@vitest/ui` - Visual test dashboard
- ✅ `happy-dom` - Lightweight DOM implementation

## Step 2: Verify Installation

```bash
npm test -- --version
```

You should see Vitest version output.

## Step 3: Run the Tests

### Run All Tests

```bash
npm test
```

### Run Auth Store Tests Only

```bash
npm test -- src/stores/__tests__/auth.spec.js
```

### Run Component Tests Only

```bash
npm test -- src/components/__tests__/GourmetUI.spec.js
```

### Run Tests with Watch Mode (auto-rerun on file changes)

```bash
npm test -- --watch
```

### Run Tests with UI Dashboard

```bash
npm run test:ui
```

This opens an interactive dashboard at `http://localhost:51204` where you can:

- See all test results visually
- Filter by test name
- Run individual tests
- View detailed logs

### Generate Coverage Report

```bash
npm run test:coverage
```

## File Structure

```
ir_project_frontend/
├── src/
│   ├── stores/
│   │   └── __tests__/
│   │       └── auth.spec.js              ← Unit tests (16 tests)
│   ├── components/
│   │   ├── SearchBar.vue                 ← Component being tested
│   │   ├── App.vue                       ← Component being tested
│   │   └── __tests__/
│   │       └── GourmetUI.spec.js         ← Component tests (40+ tests)
│   ├── authStore.js                      ← Auth store implementation
│   └── ...
├── vitest.config.js                      ← Vitest configuration
├── package.json                          ← Dependencies & scripts
├── TEST_DOCUMENTATION.md                 ← Detailed test docs
└── TESTING_QUICK_START.md               ← This file
```

## Test Structure

### Unit Tests (auth.spec.js)

Tests authentication store logic:

- ✅ Login with valid credentials
- ✅ Token storage in localStorage
- ✅ Logout clears state
- ✅ isLoggedIn getter logic
- ✅ Error handling

### Component Tests (GourmetUI.spec.js)

Tests SearchBar and App components:

- ✅ Search input v-model binding
- ✅ Search button event emission
- ✅ Spell check suggestions
- ✅ Login/Register button visibility
- ✅ User profile display
- ✅ Logout functionality
- ✅ UI state reactivity

## Example Test Run Output

```
✓ src/stores/__tests__/auth.spec.js (16)
  ✓ AuthStore - Unit Tests (16)
    ✓ login() (5)
      ✓ should set token and username after successful login
      ✓ should save token and username to localStorage after successful login
      ✓ should send correct form data to the login endpoint
      ✓ should throw error on failed login
    ✓ isLoggedIn getter (3)
    ✓ logout() (4)
    ✓ edge cases (5)

✓ src/components/__tests__/GourmetUI.spec.js (40+)
  ✓ SearchBar.vue - Component Tests (21)
  ✓ App.vue - Navbar UI State Tests (16)
  ✓ Empty Data & Edge Cases (3)

Test Files  2 passed (2)
     Tests  56+ passed (56+)
  Start at  14:23:15
  Duration  245ms
```

## Common Commands

| Command                      | Purpose                    |
| ---------------------------- | -------------------------- |
| `npm test`                   | Run all tests once         |
| `npm test -- --watch`        | Run tests in watch mode    |
| `npm run test:ui`            | Open visual test dashboard |
| `npm run test:coverage`      | Generate coverage report   |
| `npm test -- src/stores`     | Run only store tests       |
| `npm test -- --grep "login"` | Run tests matching "login" |

## What Gets Tested?

### ✅ Auth Store (Unit Tests)

- User login flow
- Token & localStorage management
- Logout functionality
- isLoggedIn getter state
- Error handling

### ✅ SearchBar Component

- Text input binding
- Search event emission
- Spell check suggestions
- "Did you mean" box visibility
- Empty query handling

### ✅ App Component / Navbar

- Login button visibility (not logged in)
- Register button visibility (not logged in)
- User profile display (logged in)
- Logout button functionality (logged in)
- Collections button (logged in)
- Branding elements

## Troubleshooting

### Test fails with import error

```
Error: Cannot find module '../../authStore'
```

**Solution**: Check relative paths in imports match your file structure.

### Tests timeout

```
Timeout - tests are running too long
```

**Solution**: Add `vi.useFakeTimers()` for timer-based tests.

### Module not found: 'happy-dom'

```
Error: Cannot find module 'happy-dom'
```

**Solution**: Run `npm install` to ensure all dependencies are installed.

## Next Steps

1. ✅ Run `npm install` to install dependencies
2. ✅ Run `npm test` to execute all tests
3. ✅ Review TEST_DOCUMENTATION.md for detailed test breakdown
4. ✅ Use `npm run test:ui` for interactive testing
5. ✅ Modify tests as needed for your specific use cases

## Performance Tips

- Use `npm test -- --reporter=verbose` for detailed output
- Use `npm test -- --bail` to stop on first failure
- Use `npm test -- src/stores/__tests__/auth.spec.js --reporter=dot` for minimal output

## Integration with CI/CD

Add to your CI pipeline:

```bash
npm install
npm test -- --run  # Single run, exit after completion
```

---

**Happy Testing! 🎉**
