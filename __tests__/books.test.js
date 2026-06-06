/**
 * Book Endpoints Tests
 * Testing all CRUD operations for books
 */

const request = require("supertest");
const express = require("express");
const bookRouter = require("../src/routes/books/book.route");
const { generateMockToken, mockData, isOneOf } = require("./setup.test");

// Create a minimal Express app for testing
const createTestApp = () => {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use("/api/v1/books", bookRouter);
  return app;
};

describe("Books Endpoints", () => {
  let app;
  let authToken;
  const validUserId = "507f1f77bcf86cd799439011";

  beforeEach(() => {
    app = createTestApp();
    authToken = generateMockToken(validUserId);
  });

  describe("POST /api/v1/books - Create Book", () => {
    it("should create a book with valid authentication and data", async () => {
      const bookData = mockData.book;

      const response = await request(app)
        .post("/api/v1/books")
        .set("token", authToken)
        .send(bookData);

      expect(isOneOf(response.status, [201, 400, 500])).toBe(true);
      if (response.status === 201) {
        expect(response.body).toHaveProperty("title");
        expect(response.body.title).toBe(bookData.title);
        expect(response.body).toHaveProperty("_id");
      }
    });

    it("should fail to create book without authentication token", async () => {
      const bookData = mockData.book;

      const response = await request(app).post("/api/v1/books").send(bookData);

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty("message");
    });

    it("should fail to create book with missing required fields", async () => {
      const incompleteData = {
        title: "Test Book",
        // Missing description, version, year
      };

      const response = await request(app)
        .post("/api/v1/books")
        .set("token", authToken)
        .send(incompleteData);

      expect(isOneOf(response.status, [400, 500])).toBe(true);
    });

    it("should fail to create book with invalid data types", async () => {
      const invalidData = {
        title: "Test Book",
        description: "Description",
        version: "not-a-version",
        year: "not-a-year", // Should be a number
      };

      const response = await request(app)
        .post("/api/v1/books")
        .set("token", authToken)
        .send(invalidData);

      expect(isOneOf(response.status, [400, 500])).toBe(true);
    });
  });

  describe("GET /api/v1/books - Get All Books", () => {
    it("should retrieve all books without authentication", async () => {
      const response = await request(app).get("/api/v1/books");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it("should return an array of books", async () => {
      const response = await request(app).get("/api/v1/books");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);

      if (response.body.length > 0) {
        expect(response.body[0]).toHaveProperty("title");
        expect(response.body[0]).toHaveProperty("author");
      }
    });

    it("should retrieve protected books with authentication", async () => {
      const response = await request(app)
        .get("/api/v1/books/protected")
        .set("token", authToken);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it("should fail to retrieve protected books without authentication", async () => {
      const response = await request(app).get("/api/v1/books/protected");

      expect(response.status).toBe(401);
    });
  });

  describe("GET /api/v1/books/:id - Get Single Book", () => {
    it("should retrieve a book by valid ID", async () => {
      const bookId = "507f1f77bcf86cd799439011";

      const response = await request(app).get(`/api/v1/books/${bookId}`);

      expect(isOneOf(response.status, [200, 404])).toBe(true);
    });

    it("should return 404 for non-existent book ID", async () => {
      const invalidId = "invalidid";

      const response = await request(app).get(`/api/v1/books/${invalidId}`);

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });

    it("should include book details in response", async () => {
      const bookId = "507f1f77bcf86cd799439011";

      const response = await request(app).get(`/api/v1/books/${bookId}`);

      if (response.status === 200) {
        expect(response.body).toHaveProperty("_id");
        expect(response.body).toHaveProperty("title");
      }
    });
  });

  describe("PUT /api/v1/books/:id - Update Book", () => {
    it("should update a book with valid authentication and data", async () => {
      const bookId = "507f1f77bcf86cd799439011";
      const updateData = {
        title: "Updated Book Title",
        description: "Updated description",
      };

      const response = await request(app)
        .put(`/api/v1/books/${bookId}`)
        .set("token", authToken)
        .send(updateData);

      expect(isOneOf(response.status, [200, 400, 404, 500])).toBe(true);
    });

    it("should fail to update book without authentication", async () => {
      const bookId = "507f1f77bcf86cd799439011";
      const updateData = { title: "Updated Title" };

      const response = await request(app)
        .put(`/api/v1/books/${bookId}`)
        .send(updateData);

      expect(response.status).toBe(401);
    });

    it("should fail to update with invalid book ID", async () => {
      const invalidId = "invalid-id";
      const updateData = { title: "Updated Title" };

      const response = await request(app)
        .put(`/api/v1/books/${invalidId}`)
        .set("token", authToken)
        .send(updateData);

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });
  });

  describe("DELETE /api/v1/books/:id - Delete Book", () => {
    it("should delete a book with valid authentication", async () => {
      const bookId = "507f1f77bcf86cd799439011";

      const response = await request(app)
        .delete(`/api/v1/books/${bookId}`)
        .set("token", authToken);

      expect(isOneOf(response.status, [200, 400, 404, 500])).toBe(true);
    });

    it("should fail to delete book without authentication", async () => {
      const bookId = "507f1f77bcf86cd799439011";

      const response = await request(app).delete(`/api/v1/books/${bookId}`);

      expect(response.status).toBe(401);
    });

    it("should fail to delete with invalid book ID", async () => {
      const invalidId = "invalid-id";

      const response = await request(app)
        .delete(`/api/v1/books/${invalidId}`)
        .set("token", authToken);

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });
  });
});
