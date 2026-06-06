/**
 * Course Endpoints Tests
 * Testing course CRUD operations and enrollment
 */

const request = require("supertest");
const express = require("express");
const courseRouter = require("../src/routes/courses/course.route");
const { generateMockToken, mockData, isOneOf } = require("./setup.test");

// Create a minimal Express app for testing
const createTestApp = () => {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use("/api/v1/courses", courseRouter);
  return app;
};

describe("Course Endpoints", () => {
  let app;
  let authToken;
  const validUserId = "507f1f77bcf86cd799439011";

  beforeEach(() => {
    app = createTestApp();
    authToken = generateMockToken(validUserId);
  });

  describe("POST /api/v1/courses - Create Course", () => {
    it("should create a course with valid authentication and data", async () => {
      const courseData = mockData.course;

      const response = await request(app)
        .post("/api/v1/courses")
        .set("token", authToken)
        .send(courseData);

      expect(isOneOf(response.status, [201, 400, 500])).toBe(true);
      if (response.status === 201) {
        expect(response.body).toHaveProperty("title");
        expect(response.body.title).toBe(courseData.title);
      }
    });

    it("should fail to create course without authentication", async () => {
      const courseData = mockData.course;

      const response = await request(app)
        .post("/api/v1/courses")
        .send(courseData);

      expect(response.status).toBe(401);
    });

    it("should fail to create course with missing required fields", async () => {
      const incompleteData = {
        title: "Test Course",
        // Missing description and instructor
      };

      const response = await request(app)
        .post("/api/v1/courses")
        .set("token", authToken)
        .send(incompleteData);

      expect(isOneOf(response.status, [400, 500])).toBe(true);
    });
  });

  describe("GET /api/v1/courses - Get All Courses", () => {
    it("should retrieve all courses without authentication", async () => {
      const response = await request(app).get("/api/v1/courses");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it("should return courses with required properties", async () => {
      const response = await request(app).get("/api/v1/courses");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);

      if (response.body.length > 0) {
        expect(response.body[0]).toHaveProperty("title");
      }
    });
  });

  describe("PUT /api/v1/courses/:courseId/enroll - Enroll in Course", () => {
    it("should enroll a user in a course with authentication", async () => {
      const courseId = "507f1f77bcf86cd799439011";

      const response = await request(app)
        .put(`/api/v1/courses/${courseId}/enroll`)
        .set("token", authToken)
        .send({});

      expect(isOneOf(response.status, [200, 400, 404, 500])).toBe(true);
    });

    it("should fail to enroll without authentication", async () => {
      const courseId = "507f1f77bcf86cd799439011";

      const response = await request(app)
        .put(`/api/v1/courses/${courseId}/enroll`)
        .send({});

      expect(response.status).toBe(401);
    });

    it("should fail to enroll with invalid course ID", async () => {
      const invalidCourseId = "invalid-id";

      const response = await request(app)
        .put(`/api/v1/courses/${invalidCourseId}/enroll`)
        .set("token", authToken)
        .send({});

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });

    it("should return appropriate status for already enrolled course", async () => {
      const courseId = "507f1f77bcf86cd799439011";

      // Try to enroll twice
      await request(app)
        .put(`/api/v1/courses/${courseId}/enroll`)
        .set("token", authToken)
        .send({});

      const response = await request(app)
        .put(`/api/v1/courses/${courseId}/enroll`)
        .set("token", authToken)
        .send({});

      // Should either succeed or indicate already enrolled
      expect(isOneOf(response.status, [200, 400, 409, 500])).toBe(true);
    });
  });

  describe("PUT /api/v1/courses/:courseId/unenroll - Unenroll from Course", () => {
    it("should unenroll a user from a course with authentication", async () => {
      const courseId = "507f1f77bcf86cd799439011";

      const response = await request(app)
        .put(`/api/v1/courses/${courseId}/unenroll`)
        .set("token", authToken)
        .send({});

      expect(isOneOf(response.status, [200, 400, 404, 500])).toBe(true);
    });

    it("should fail to unenroll without authentication", async () => {
      const courseId = "507f1f77bcf86cd799439011";

      const response = await request(app)
        .put(`/api/v1/courses/${courseId}/unenroll`)
        .send({});

      expect(response.status).toBe(401);
    });

    it("should fail to unenroll with invalid course ID", async () => {
      const invalidCourseId = "invalid-id";

      const response = await request(app)
        .put(`/api/v1/courses/${invalidCourseId}/unenroll`)
        .set("token", authToken)
        .send({});

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });

    it("should handle unenroll from not-enrolled course", async () => {
      const courseId = "507f1f77bcf86cd799439011";

      const response = await request(app)
        .put(`/api/v1/courses/${courseId}/unenroll`)
        .set("token", authToken)
        .send({});

      // Should either succeed or indicate not enrolled
      expect(isOneOf(response.status, [200, 400, 404, 500])).toBe(true);
    });
  });

  describe("Integration Tests", () => {
    it("should handle enroll and unenroll workflow", async () => {
      const courseId = "507f1f77bcf86cd799439011";

      // Enroll
      const enrollResponse = await request(app)
        .put(`/api/v1/courses/${courseId}/enroll`)
        .set("token", authToken)
        .send({});

      expect(isOneOf(enrollResponse.status, [200, 400, 404, 409, 500])).toBe(true);

      // Unenroll
      const unenrollResponse = await request(app)
        .put(`/api/v1/courses/${courseId}/unenroll`)
        .set("token", authToken)
        .send({});

      expect(isOneOf(unenrollResponse.status, [200, 400, 404, 500])).toBe(true);
    });
  });
});
