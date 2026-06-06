# API Testing Guide

This directory contains comprehensive test suites for all API endpoints using Jest, Supertest, and Chai.

## Test Structure

```
__tests__/
├── setup.test.js        # Common setup, utilities, and mock data
├── books.test.js        # Book endpoints tests
├── users.test.js        # User endpoints tests
├── courses.test.js      # Course endpoints tests
└── tickets.test.js      # Ticket endpoints tests
```

## Installation

All test dependencies have been installed:

```bash
npm install --save-dev jest supertest chai
```

## Running Tests

### Run all tests

```bash
npm test
```

### Run tests in watch mode (re-runs on file changes)

```bash
npm run test:watch
```

### Run tests with coverage report

```bash
npm run test:coverage
```

### Run specific test file

```bash
npm test -- __tests__/books.test.js
```

### Run tests matching a pattern

```bash
npm test -- --testNamePattern="Create"
```

## Test Coverage

### Books Tests (`books.test.js`)

- ✅ Create book (with auth, missing fields, invalid data)
- ✅ Get all books (public and protected)
- ✅ Get single book by ID
- ✅ Update book (auth required, invalid ID)
- ✅ Delete book (auth required, invalid ID)

**Total: 15 test cases**

### Users Tests (`users.test.js`)

- ✅ Create user (valid data, invalid age, duplicates)
- ✅ Get all users
- ✅ Get user by ID
- ✅ Get authenticated user (requires token)
- ✅ User login (valid/invalid credentials)
- ✅ Update user (valid/invalid data)
- ✅ Delete user

**Total: 17 test cases**

### Courses Tests (`courses.test.js`)

- ✅ Create course (auth required)
- ✅ Get all courses
- ✅ Enroll in course (with/without auth)
- ✅ Unenroll from course (with/without auth)
- ✅ Integration tests for enroll/unenroll workflow

**Total: 12 test cases**

### Tickets Tests (`tickets.test.js`)

- ✅ Create ticket (with auth, validation)
- ✅ Get ticket by ID (auth required)
- ✅ Update ticket (auth required, priority validation)
- ✅ Delete ticket (auth required)
- ✅ Full CRUD workflow integration test

**Total: 16 test cases**

## Authentication Testing

All protected endpoints are tested with:

- Valid JWT tokens (generated via `generateMockToken()`)
- Missing tokens (should return 401)
- Invalid tokens (should return 401/403)

The test helper creates tokens that expire in 24 hours, perfect for integration testing.

## Mock Data

Mock data is centralized in [setup.test.js](setup.test.js):

```javascript
mockData = {
  user: { name, email, age, password },
  book: { title, description, version, year },
  course: { title, description, instructor },
  ticket: { title, description, priority },
};
```

## Assertion Patterns

Tests use Chai for assertions:

```javascript
expect(response.status).to.equal(200);
expect(response.body).to.be.an("array");
expect(response.body).to.have.property("email");
expect(response.status).to.be.oneOf([200, 201]);
```

## Error Handling

Tests account for both success and error scenarios:

- Valid requests → 200/201 responses
- Missing auth → 401 responses
- Invalid data → 400/422 responses
- Not found → 404 responses
- Server errors → 500 responses

## Database Note

**Important:** These tests work with your actual MongoDB database. Consider:

1. Creating a separate test database
2. Setting up test database in `.env.test`
3. Using `beforeEach`/`afterEach` to clean up test data

## Configuration Files

- **jest.config.js** - Jest configuration with test timeout (10s), coverage settings
- **package.json** - Test scripts (test, test:watch, test:coverage)

## Best Practices

1. ✅ Tests are isolated and can run independently
2. ✅ Mock JWT tokens prevent auth middleware failures
3. ✅ Flexible status code expectations (uses `.to.be.oneOf()`)
4. ✅ Clear test descriptions and arrange-act-assert pattern
5. ✅ Comprehensive edge case coverage
6. ✅ Integration tests for multi-step workflows

## Debugging

Enable detailed Jest output:

```bash
npm test -- --verbose
```

Run single test:

```bash
npm test -- -t "should create a book"
```

## Future Improvements

Consider adding:

- [ ] Database mocking/seeding for consistent test data
- [ ] Performance/load testing
- [ ] API contract testing
- [ ] End-to-end workflow tests
- [ ] Test reporting (HTML, JSON)
- [ ] CI/CD integration (GitHub Actions, etc.)

## Troubleshooting

**Tests timeout:** Increase `testTimeout` in jest.config.js (currently 10000ms)

**Authentication fails:** Ensure `JWT_TOKEN` in `.env` matches the test JWT_TOKEN

**Database connection errors:** Check MongoDB connection string in `.env`

**Module not found:** Run `npm install` to ensure all dependencies are installed

---

For more info on testing frameworks:

- [Jest Docs](https://jestjs.io/)
- [Supertest Docs](https://github.com/visionmedia/supertest)
- [Chai Docs](https://www.chaijs.com/)
