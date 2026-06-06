/**
 * Test Setup and Utilities
 * Common setup for all tests
 */

const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

// Mock database connection for testing
beforeAll(async () => {
  // Disable mongoose connection warnings for tests
  mongoose.set("strictQuery", false);
});

afterAll(async () => {
  // Clean up after tests
  await mongoose.disconnect();
});

// Helper function to generate valid JWT token (mock)
const generateMockToken = (userId = "507f1f77bcf86cd799439011") => {
  const jwt = require("jsonwebtoken");
  const JWT_TOKEN = process.env.JWT_TOKEN || "eheeewhwwjhhdud";

  const token = jwt.sign(
    {
      userId: userId,
      email: "test@example.com",
    },
    JWT_TOKEN,
    { expiresIn: "24h" },
  );

  return token;
};

// Mock data generators
const mockData = {
  user: {
    name: "Test User",
    email: "test@example.com",
    age: 25,
    password: "TestPassword123!",
    imageUrl: "https://example.com/image.jpg",
  },
  book: {
    title: "Test Book",
    description: "A test book description",
    version: "1.0.0",
    year: 2024,
  },
  course: {
    title: "Test Course",
    description: "A test course description",
    instructor: "Test Instructor",
  },
  ticket: {
    title: "Test Ticket",
    description: "A test ticket description",
    priority: "high",
  },
};

// Helper to check if value is in array (for flexible assertions)
const isOneOf = (value, array) => array.includes(value);

module.exports = {
  generateMockToken,
  mockData,
  isOneOf,
};
