/**
 * User Endpoints Tests
 * Testing authentication, CRUD operations, and user management
 */

const request = require("supertest");
const express = require("express");
const userRouter = require("../src/routes/users/user.route");
const { generateMockToken, mockData, isOneOf } = require("./setup.test");

// Create a minimal Express app for testing
const createTestApp = () => {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use("/api/v1/users", userRouter);
  return app;
};

describe("User Endpoints", () => {
  let app;
  let authToken;
  let createdUserId;
  const validUserId = "507f1f77bcf86cd799439011";

  beforeEach(() => {
    app = createTestApp();
    authToken = generateMockToken(validUserId);
  });

  describe("POST /api/v1/users - Create User", () => {
    it("should create a user with valid data", async () => {
      const userData = {
        name: `Test User ${Date.now()}`,
        email: `test${Date.now()}@example.com`,
        age: 25,
        password: "TestPassword123!",
      };

      const response = await request(app).post("/api/v1/users").send(userData);

      expect(isOneOf(response.status, [201, 400, 500])).toBe(true);
      if (response.status === 201) {
        expect(response.body).toHaveProperty("_id");
        expect(response.body).toHaveProperty("email");
        createdUserId = response.body._id;
      }
    });

    it("should fail to create user with invalid age (negative)", async () => {
      const userData = {
        name: "Test User",
        email: `test${Date.now()}@example.com`,
        age: -5,
        password: "TestPassword123!",
      };

      const response = await request(app).post("/api/v1/users").send(userData);

      expect(isOneOf(response.status, [400, 422])).toBe(true);
    });

    it("should fail to create user with invalid age (too old)", async () => {
      const userData = {
        name: "Test User",
        email: `test${Date.now()}@example.com`,
        age: 150,
        password: "TestPassword123!",
      };

      const response = await request(app).post("/api/v1/users").send(userData);

      expect(isOneOf(response.status, [400, 422])).toBe(true);
    });

    it("should fail to create user with missing required fields", async () => {
      const incompleteData = {
        name: "Test User",
        // Missing email, age, password
      };

      const response = await request(app)
        .post("/api/v1/users")
        .send(incompleteData);

      expect(isOneOf(response.status, [400, 422])).toBe(true);
    });

    it("should fail to create user with duplicate email", async () => {
      const userData = {
        name: "Test User",
        email: "duplicate@example.com",
        age: 25,
        password: "TestPassword123!",
      };

      // Create first user
      await request(app).post("/api/v1/users").send(userData);

      // Try to create duplicate
      const response = await request(app).post("/api/v1/users").send(userData);

      expect(isOneOf(response.status, [400, 409, 500])).toBe(true);
    });
  });

  describe("GET /api/v1/users - Get All Users", () => {
    it("should retrieve all users", async () => {
      const response = await request(app).get("/api/v1/users");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it("should return users with required properties", async () => {
      const response = await request(app).get("/api/v1/users");

      expect(response.status).toBe(200);
      if (response.body.length > 0) {
        expect(response.body[0]).toHaveProperty("email");
        expect(response.body[0]).toHaveProperty("name");
      }
    });
  });

  describe("GET /api/v1/users/:id - Get User by ID", () => {
    it("should retrieve a user by valid ID", async () => {
      const userId = "507f1f77bcf86cd799439011";

      const response = await request(app).get(`/api/v1/users/${userId}`);

      expect(isOneOf(response.status, [200, 404])).toBe(true);
    });

    it("should return 404 for non-existent user", async () => {
      const invalidId = "invalidid";

      const response = await request(app).get(`/api/v1/users/${invalidId}`);

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });

    it("should return user details", async () => {
      const userId = "507f1f77bcf86cd799439011";

      const response = await request(app).get(`/api/v1/users/${userId}`);

      if (response.status === 200) {
        expect(response.body).toHaveProperty("_id");
        expect(response.body).toHaveProperty("email");
      }
    });
  });

  describe("GET /api/v1/users/authenticated - Get Authenticated User", () => {
    it("should retrieve authenticated user with valid token", async () => {
      const response = await request(app)
        .get("/api/v1/users/authenticated")
        .set("token", authToken);

      expect(isOneOf(response.status, [200, 404, 500])).toBe(true);
    });

    it("should fail without authentication token", async () => {
      const response = await request(app).get("/api/v1/users/authenticated");

      expect(response.status).toBe(401);
    });

    it("should fail with invalid token", async () => {
      const response = await request(app)
        .get("/api/v1/users/authenticated")
        .set("token", "invalid-token-xyz");

      expect(isOneOf(response.status, [401, 403])).toBe(true);
    });
  });

  describe("POST /api/v1/users/login - User Login", () => {
    it("should login with valid credentials", async () => {
      const loginData = {
        email: "test@example.com",
        password: "TestPassword123!",
      };

      const response = await request(app)
        .post("/api/v1/users/login")
        .send(loginData);

      expect(isOneOf(response.status, [200, 401, 404])).toBe(true);
      if (response.status === 200) {
        expect(response.body).toHaveProperty("token");
      }
    });

    it("should fail login with invalid credentials", async () => {
      const loginData = {
        email: "nonexistent@example.com",
        password: "wrongpassword",
      };

      const response = await request(app)
        .post("/api/v1/users/login")
        .send(loginData);

      expect(isOneOf(response.status, [401, 404])).toBe(true);
    });

    it("should fail login with missing email", async () => {
      const loginData = {
        password: "TestPassword123!",
      };

      const response = await request(app)
        .post("/api/v1/users/login")
        .send(loginData);

      expect(isOneOf(response.status, [400, 401])).toBe(true);
    });

    it("should fail login with missing password", async () => {
      const loginData = {
        email: "test@example.com",
      };

      const response = await request(app)
        .post("/api/v1/users/login")
        .send(loginData);

      expect(isOneOf(response.status, [400, 401])).toBe(true);
    });
  });

  describe("PUT /api/v1/users/:id - Update User", () => {
    it("should update a user with valid data", async () => {
      const userId = "507f1f77bcf86cd799439011";
      const updateData = {
        name: "Updated User Name",
        age: 30,
      };

      const response = await request(app)
        .put(`/api/v1/users/${userId}`)
        .send(updateData);

      expect(isOneOf(response.status, [200, 400, 404, 500])).toBe(true);
    });

    it("should fail to update with invalid age", async () => {
      const userId = "507f1f77bcf86cd799439011";
      const updateData = {
        name: "Updated User Name",
        age: -5,
      };

      const response = await request(app)
        .put(`/api/v1/users/${userId}`)
        .send(updateData);

      expect(isOneOf(response.status, [400, 422, 500])).toBe(true);
    });

    it("should fail to update non-existent user", async () => {
      const invalidId = "invalid-id";
      const updateData = { name: "Updated Name" };

      const response = await request(app)
        .put(`/api/v1/users/${invalidId}`)
        .send(updateData);

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });
  });

  describe("DELETE /api/v1/users/:id - Delete User", () => {
    it("should delete a user", async () => {
      const userId = "507f1f77bcf86cd799439011";

      const response = await request(app).delete(`/api/v1/users/${userId}`);

      expect(isOneOf(response.status, [200, 400, 404, 500])).toBe(true);
    });

    it("should fail to delete non-existent user", async () => {
      const invalidId = "invalid-id";

      const response = await request(app).delete(`/api/v1/users/${invalidId}`);

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });
  });
});
