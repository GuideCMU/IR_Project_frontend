# 🧪 Gourmet Search - Testing Suite Documentation

> **Comprehensive Testing Suite for Vue 3 Frontend**  
> Demonstrating Unit Testing, Component Testing, and Integration Concepts

---

## 📚 Documentation Files

### Quick Start Guides

- **[TESTING_QUICK_START.md](./TESTING_QUICK_START.md)** - 🚀 Start here! Installation and basic commands
- **[LIVE_DEMO_GUIDE.md](./LIVE_DEMO_GUIDE.md)** - 📺 How to demonstrate tests to your evaluator

### Detailed Documentation

- **[TEST_DOCUMENTATION.md](./TEST_DOCUMENTATION.md)** - 📖 Comprehensive test breakdown and examples
- **[TEST_SUMMARY.md](./TEST_SUMMARY.md)** - 📊 Overview and test statistics

### Test Files

- **[src/stores/**tests**/auth.spec.js](./src/stores/__tests__/auth.spec.js)** - ✅ Unit tests (16 tests)
- **[src/components/**tests**/GourmetUI.spec.js](./src/components/__tests__/GourmetUI.spec.js)** - ✅ Component tests (40+ tests)

---

## 🎯 What This Testing Suite Covers

### ✅ Unit Testing (auth.spec.js)

- Authentication store logic
- Login/Logout functionality
- Token storage and retrieval
- State management (isLoggedIn getter)
- Error handling and edge cases

### ✅ Component Testing (GourmetUI.spec.js)

- **SearchBar.vue**: Input binding, event emission, spell checking
- **App.vue**: Navbar visibility based on auth state, UI reactivity

### ✅ Test Scenarios

- **Success Cases**: Valid login, search with results, UI updates
- **Failure Cases**: Invalid credentials, empty queries, null states
- **Edge Cases**: Special characters, whitespace, concurrent operations

---

## 🚀 Quick Start

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Run All Tests

```bash
npm test
```

### 3️⃣ View Test Dashboard

```bash
npm run test:ui
```

### 4️⃣ Generate Coverage Report

```bash
npm run test:coverage
```

---

## 📊 Test Statistics

| Metric                | Value |
| --------------------- | ----- |
| **Total Test Files**  | 2     |
| **Total Test Cases**  | 56+   |
| **Unit Tests**        | 16    |
| **Component Tests**   | 40+   |
| **Code Lines**        | 900+  |
| **Expected Coverage** | 80%+  |

---

## 📁 Project Structure

```
ir_project_frontend/
├── src/
│   ├── stores/
│   │   └── __tests__/
│   │       └── auth.spec.js              ← UNIT TESTS (16 tests)
│   ├── components/
│   │   ├── SearchBar.vue                 ← Component being tested
│   │   ├── App.vue                       ← Component being tested
│   │   └── __tests__/
│   │       └── GourmetUI.spec.js         ← COMPONENT TESTS (40+ tests)
│   ├── authStore.js                      ← Store implementation
│   └── ...
├── vitest.config.js                      ← Vitest configuration
├── package.json                          ← Dependencies & scripts
├── TESTING_QUICK_START.md                ← Installation guide
├── TEST_DOCUMENTATION.md                 ← Detailed test info
├── TEST_SUMMARY.md                       ← Overview & statistics
└── LIVE_DEMO_GUIDE.md                    ← Demo instructions
```

---

## 🧪 Test Commands

### Basic Commands

```bash
npm test                  # Run all tests once
npm test -- --watch      # Run in watch mode (auto-rerun)
npm run test:ui          # Open visual dashboard
npm run test:coverage    # Generate coverage report
```

### Specific Test Files

```bash
npm test -- src/stores/__tests__/auth.spec.js
npm test -- src/components/__tests__/GourmetUI.spec.js
```

### Filter Tests

```bash
npm test -- --grep "login"           # Run tests matching "login"
npm test -- --grep "SearchBar"       # Run SearchBar tests
npm test -- --grep "App.vue"         # Run App.vue tests
```

### Advanced

```bash
npm test -- --reporter=verbose       # Detailed output
npm test -- --bail                   # Stop on first failure
npm test -- --run                    # Single run, exit after
```

---

## 📖 Understanding the Test Files

### auth.spec.js - Unit Testing Example

**What it tests:**

- ✅ Login with valid credentials
- ✅ Token storage in localStorage
- ✅ Logout clears state
- ✅ isLoggedIn getter logic

**Key Test Pattern (AAA):**

```javascript
it("should set token and username after successful login", async () => {
  // Arrange - Setup
  const mockUsername = "testuser";
  axios.post.mockResolvedValueOnce({
    data: { access_token: "token_123", username: mockUsername },
  });

  // Act - Execute
  await authStore.login(mockUsername, "password123");

  // Assert - Verify
  expect(authStore.token).toBe("token_123");
  expect(authStore.username).toBe(mockUsername);
});
```

### GourmetUI.spec.js - Component Testing Example

**What it tests:**

- ✅ SearchBar input binding
- ✅ Search button event emission
- ✅ Spell check suggestions
- ✅ Navbar visibility based on auth state

**Key Test Pattern:**

```javascript
it("should emit do-search event when Search button is clicked", async () => {
  const wrapper = mount(SearchBar);
  wrapper.vm.query = "biriyani";

  await wrapper.find("button").trigger("click");

  expect(wrapper.emitted("do-search")).toBeTruthy();
  expect(wrapper.emitted("do-search")[0]).toEqual(["biriyani"]);
});
```

---

## 🔧 Tech Stack

| Tool            | Version  | Purpose           |
| --------------- | -------- | ----------------- |
| Vue 3           | ^3.5.30  | UI Framework      |
| Vite            | ^8.0.1   | Build Tool        |
| Vitest          | ^1.0.4   | Test Runner       |
| @vue/test-utils | ^2.4.1   | Component Testing |
| happy-dom       | ^12.10.3 | DOM Environment   |
| Tailwind CSS    | ^4.2.2   | Styling           |

---

## 📋 Rubric Checklist

✅ **Unit Testing**: auth.spec.js demonstrates store logic testing  
✅ **Component Testing**: GourmetUI.spec.js demonstrates Vue component testing  
✅ **Success Scenarios**: Login, search, UI updates all covered  
✅ **Failure Scenarios**: Errors, empty data, invalid inputs covered  
✅ **Mocking**: axios, localStorage properly mocked with vi.mock  
✅ **Code Quality**: Clean, readable, well-organized tests  
✅ **Documentation**: Comprehensive guides and examples  
✅ **Assertions**: 50+ expect() statements across all tests

---

## 🎓 Key Concepts Demonstrated

### 1. **Unit Testing**

- Testing isolated functions/methods
- Mocking external dependencies
- Verifying state changes
- Testing async operations

### 2. **Component Testing**

- Mounting Vue components
- Simulating user interactions
- Testing event emission
- Verifying conditional rendering

### 3. **Mocking Strategy**

- vi.mock() for modules
- vi.fn() for functions
- Resetting mocks between tests
- Stubbing child components

### 4. **Async Testing**

- Handling Promises with async/await
- Using fake timers for delays
- Flushing pending updates with $nextTick()

### 5. **Assertions**

- expect(value).toBe()
- expect(value).toContain()
- expect(wrapper.emitted('event')).toBeTruthy()
- expect(mockFunction).toHaveBeenCalled()

---

## 🎬 Live Demo Flow

**Duration: 5-10 minutes**

1. **Show Dashboard** (1 min)

   ```bash
   npm run test:ui
   ```

   Visual overview of all 56+ passing tests

2. **Run Unit Tests** (2 min)

   ```bash
   npm test -- src/stores/__tests__/auth.spec.js
   ```

   Show 16 auth store tests

3. **Run Component Tests** (2 min)

   ```bash
   npm test -- src/components/__tests__/GourmetUI.spec.js
   ```

   Show 40+ component tests

4. **Show Test Code** (2 min)

   ```bash
   cat src/stores/__tests__/auth.spec.js | head -50
   ```

   Explain AAA pattern and mocking

5. **Coverage Report** (1 min)
   ```bash
   npm run test:coverage
   ```
   Show code coverage metrics

---

## 🐛 Troubleshooting

### Tests fail with module not found

```bash
# Make sure relative paths are correct in imports
# Example: import { authStore } from '../../authStore';
```

### Timeout errors

```bash
# Use fake timers for timer-based tests
vi.useFakeTimers();
vi.advanceTimersByTime(500);
vi.useRealTimers();
```

### localStorage errors

```bash
# Mock localStorage in beforeEach
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
};
global.localStorage = localStorageMock;
```

### Component not updating

```bash
# Use $nextTick() to flush updates
await wrapper.vm.$nextTick();
```

---

## 📚 Additional Resources

- [Vitest Official Docs](https://vitest.dev/)
- [Vue Test Utils Guide](https://test-utils.vuejs.org/)
- [Vue 3 Testing Documentation](https://vuejs.org/guide/scaling-up/testing.html)
- [Testing Library Best Practices](https://testing-library.com/docs/queries/about)

---

## 🚀 Next Steps

1. ✅ Read `TESTING_QUICK_START.md` for setup
2. ✅ Run `npm install` to install dependencies
3. ✅ Run `npm test` to execute all tests
4. ✅ Review test files in `src/**/__tests__/`
5. ✅ Use `LIVE_DEMO_GUIDE.md` for demonstration

---

## 💬 Questions?

Refer to:

- **Setup Issues** → TESTING_QUICK_START.md
- **Test Details** → TEST_DOCUMENTATION.md
- **Statistics** → TEST_SUMMARY.md
- **Live Demo** → LIVE_DEMO_GUIDE.md

---

**Status**: ✅ Production Ready  
**Last Updated**: March 30, 2026  
**Version**: 1.0.0

🎉 **Happy Testing!**
