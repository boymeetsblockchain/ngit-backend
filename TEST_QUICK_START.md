# Quick Test Reference

## Running Tests

```bash
npm test                    # Run all tests once
npm run test:watch         # Watch mode (re-run on file changes)
npm run test:coverage      # Generate coverage report
npm dev                    # Run your app (unchanged)
```

## Test Files Structure

```
__tests__/
├── README.md           📖 Full testing documentation
├── setup.test.js       🔧 Utilities & mock data
├── books.test.js       📚 Book endpoints (15 tests)
├── users.test.js       👤 User endpoints (17 tests)
├── courses.test.js     🎓 Course endpoints (12 tests)
└── tickets.test.js     🎫 Ticket endpoints (16 tests)
```

## Test Examples

### Example: Run tests for users only

```bash
npm test -- __tests__/users.test.js
```

### Example: Run tests matching "Create"

```bash
npm test -- --testNamePattern="Create"
```

### Example: Run with verbose output

```bash
npm test -- --verbose
```

## What Each Test File Tests

### 📚 Books (`books.test.js`)

- Create book ✅ auth required
- List books ✅ public & protected
- Get single book
- Update book ✅ auth required
- Delete book ✅ auth required

### 👤 Users (`users.test.js`)

- Create user (with validation)
- List users
- Get user by ID
- Get authenticated user ✅ auth required
- Login (with credentials)
- Update user (with validation)
- Delete user

### 🎓 Courses (`courses.test.js`)

- Create course ✅ auth required
- List courses
- Enroll in course ✅ auth required
- Unenroll from course ✅ auth required
- Full enrollment workflow

### 🎫 Tickets (`tickets.test.js`)

- Create ticket ✅ auth required
- Get ticket ✅ auth required
- Update ticket ✅ auth required
- Delete ticket ✅ auth required
- Complete CRUD workflow

## Key Testing Features

✅ **Authentication Testing**

- Tests with valid JWT tokens
- Tests without auth (401)
- Tests with invalid tokens

✅ **Validation Testing**

- Required fields
- Data types
- Value ranges (e.g., age 0-120)
- Priority levels (high/medium/low)

✅ **Error Handling**

- Missing fields → 400
- Not found → 404
- Unauthorized → 401
- Server errors → 500

✅ **Integration Tests**

- Multi-step workflows (Create → Read → Update → Delete)
- Enrollment workflows (Enroll → Unenroll)

## Mock Data Used

```javascript
// Users
{ name, email, age: 25, password }

// Books
{ title, description, version: "1.0.0", year: 2024 }

// Courses
{ title, description, instructor }

// Tickets
{ title, description, priority: "high" }
```

## Authentication in Tests

Tests automatically generate JWT tokens valid for 24 hours:

```javascript
// Token is added to request headers:
.set('token', authToken)
// or
.set('Authorization', `Bearer ${authToken}`)
// or
.set('X-API-KEY', authToken)
```

## Troubleshooting

❌ **Tests timeout?**

- Increase `testTimeout` in `jest.config.js`
- Check if MongoDB is running

❌ **Auth fails?**

- Verify `JWT_TOKEN` in `.env` matches test setup
- Check auth middleware implementation

❌ **Database errors?**

- Ensure MongoDB URI is correct
- Check database is running
- Consider using test database

❌ **Module not found?**

- Run `npm install` again
- Clear `node_modules` and reinstall: `rm -r node_modules && npm install`

## For Full Documentation

See [**tests**/README.md](__tests__/README.md) for:

- Detailed test structure
- Coverage breakdown
- Best practices
- Future improvements

---

**Total Test Coverage: 60+ comprehensive test cases**

Status: ✅ Ready to use!
