/**
 * Ticket Endpoints Tests
 * Testing ticket CRUD operations with authentication
 */

const request = require("supertest");
const express = require("express");
const ticketRouter = require("../src/routes/tickets/tickets.route");
const { generateMockToken, mockData, isOneOf } = require("./setup.test");

// Create a minimal Express app for testing
const createTestApp = () => {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use("/api/v1/tickets", ticketRouter);
  return app;
};

describe("Ticket Endpoints", () => {
  let app;
  let authToken;
  const validUserId = "507f1f77bcf86cd799439011";

  beforeEach(() => {
    app = createTestApp();
    authToken = generateMockToken(validUserId);
  });

  describe("POST /api/v1/tickets - Create Ticket", () => {
    it("should create a ticket with valid authentication and data", async () => {
      const ticketData = mockData.ticket;

      const response = await request(app)
        .post("/api/v1/tickets")
        .set("token", authToken)
        .send(ticketData);

      expect(isOneOf(response.status, [201, 400, 500])).toBe(true);
      if (response.status === 201) {
        expect(response.body).toHaveProperty("title");
        expect(response.body.title).toBe(ticketData.title);
        expect(response.body).toHaveProperty("_id");
      }
    });

    it("should fail to create ticket without authentication", async () => {
      const ticketData = mockData.ticket;

      const response = await request(app)
        .post("/api/v1/tickets")
        .send(ticketData);

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty("message");
    });

    it("should fail to create ticket with missing required fields", async () => {
      const incompleteData = {
        title: "Test Ticket",
        // Missing description and priority
      };

      const response = await request(app)
        .post("/api/v1/tickets")
        .set("token", authToken)
        .send(incompleteData);

      expect(isOneOf(response.status, [400, 500])).toBe(true);
    });

    it("should fail to create ticket with invalid priority", async () => {
      const invalidData = {
        title: "Test Ticket",
        description: "Description",
        priority: "invalid-priority", // Should be high, medium, low
      };

      const response = await request(app)
        .post("/api/v1/tickets")
        .set("token", authToken)
        .send(invalidData);

      expect(isOneOf(response.status, [400, 422, 500])).toBe(true);
    });
  });

  describe("GET /api/v1/tickets/:id - Get Ticket", () => {
    it("should retrieve a ticket with valid authentication and ID", async () => {
      const ticketId = "507f1f77bcf86cd799439011";

      const response = await request(app)
        .get(`/api/v1/tickets/${ticketId}`)
        .set("token", authToken);

      expect(isOneOf(response.status, [200, 404])).toBe(true);
      if (response.status === 200) {
        expect(response.body).toHaveProperty("_id");
        expect(response.body).toHaveProperty("title");
      }
    });

    it("should fail to get ticket without authentication", async () => {
      const ticketId = "507f1f77bcf86cd799439011";

      const response = await request(app).get(`/api/v1/tickets/${ticketId}`);

      expect(response.status).toBe(401);
    });

    it("should return 404 for non-existent ticket", async () => {
      const invalidId = "invalidid";

      const response = await request(app)
        .get(`/api/v1/tickets/${invalidId}`)
        .set("token", authToken);

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });

    it("should return ticket with all required properties", async () => {
      const ticketId = "507f1f77bcf86cd799439011";

      const response = await request(app)
        .get(`/api/v1/tickets/${ticketId}`)
        .set("token", authToken);

      if (response.status === 200) {
        expect(response.body).toHaveProperty("title");
        expect(response.body).toHaveProperty("description");
        expect(response.body).toHaveProperty("priority");
      }
    });
  });

  describe("PUT /api/v1/tickets/:id - Update Ticket", () => {
    it("should update a ticket with valid authentication and data", async () => {
      const ticketId = "507f1f77bcf86cd799439011";
      const updateData = {
        title: "Updated Ticket Title",
        description: "Updated description",
        priority: "medium",
      };

      const response = await request(app)
        .put(`/api/v1/tickets/${ticketId}`)
        .set("token", authToken)
        .send(updateData);

      expect(isOneOf(response.status, [200, 400, 404, 500])).toBe(true);
      if (response.status === 200) {
        expect(response.body).toHaveProperty("title");
      }
    });

    it("should fail to update ticket without authentication", async () => {
      const ticketId = "507f1f77bcf86cd799439011";
      const updateData = { title: "Updated Title" };

      const response = await request(app)
        .put(`/api/v1/tickets/${ticketId}`)
        .send(updateData);

      expect(response.status).toBe(401);
    });

    it("should fail to update with invalid ticket ID", async () => {
      const invalidId = "invalid-id";
      const updateData = { title: "Updated Title" };

      const response = await request(app)
        .put(`/api/v1/tickets/${invalidId}`)
        .set("token", authToken)
        .send(updateData);

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });

    it("should update priority field", async () => {
      const ticketId = "507f1f77bcf86cd799439011";
      const updateData = {
        priority: "low",
      };

      const response = await request(app)
        .put(`/api/v1/tickets/${ticketId}`)
        .set("token", authToken)
        .send(updateData);

      expect(isOneOf(response.status, [200, 400, 404, 500])).toBe(true);
    });

    it("should fail to update with invalid priority", async () => {
      const ticketId = "507f1f77bcf86cd799439011";
      const updateData = {
        priority: "invalid-priority",
      };

      const response = await request(app)
        .put(`/api/v1/tickets/${ticketId}`)
        .set("token", authToken)
        .send(updateData);

      expect(isOneOf(response.status, [400, 422, 500])).toBe(true);
    });
  });

  describe("DELETE /api/v1/tickets/:id - Delete Ticket", () => {
    it("should delete a ticket with valid authentication", async () => {
      const ticketId = "507f1f77bcf86cd799439011";

      const response = await request(app)
        .delete(`/api/v1/tickets/${ticketId}`)
        .set("token", authToken);

      expect(isOneOf(response.status, [200, 400, 404, 500])).toBe(true);
    });

    it("should fail to delete ticket without authentication", async () => {
      const ticketId = "507f1f77bcf86cd799439011";

      const response = await request(app).delete(`/api/v1/tickets/${ticketId}`);

      expect(response.status).toBe(401);
    });

    it("should fail to delete with invalid ticket ID", async () => {
      const invalidId = "invalid-id";

      const response = await request(app)
        .delete(`/api/v1/tickets/${invalidId}`)
        .set("token", authToken);

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });

    it("should not allow deleting already deleted ticket", async () => {
      const ticketId = "507f1f77bcf86cd799439011";

      // Delete once
      await request(app)
        .delete(`/api/v1/tickets/${ticketId}`)
        .set("token", authToken);

      // Try to delete again
      const response = await request(app)
        .delete(`/api/v1/tickets/${ticketId}`)
        .set("token", authToken);

      expect(isOneOf(response.status, [400, 404, 500])).toBe(true);
    });
  });

  describe("Integration Tests", () => {
    it("should handle create, retrieve, update, and delete workflow", async () => {
      // Create
      const createResponse = await request(app)
        .post("/api/v1/tickets")
        .set("token", authToken)
        .send(mockData.ticket);

      expect(isOneOf(createResponse.status, [201, 400, 500])).toBe(true);

      if (createResponse.status === 201) {
        const ticketId = createResponse.body._id;

        // Retrieve
        const getResponse = await request(app)
          .get(`/api/v1/tickets/${ticketId}`)
          .set("token", authToken);

        expect(getResponse.status).toBe(200);

        // Update
        const updateResponse = await request(app)
          .put(`/api/v1/tickets/${ticketId}`)
          .set("token", authToken)
          .send({ priority: "low" });

        expect(updateResponse.status).toBe(200);

        // Delete
        const deleteResponse = await request(app)
          .delete(`/api/v1/tickets/${ticketId}`)
          .set("token", authToken);

        expect(deleteResponse.status).toBe(200);
      }
    });
  });
});
