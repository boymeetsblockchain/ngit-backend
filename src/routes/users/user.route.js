const express = require("express");
const {
  getUser,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
  getAuthenticatedUser,
  runSImulation, // Note: Watch the spelling here (capital 'I')
} = require("../../controllers/user/user.controller");

const auth = require("../../middlewares/auth.middleware");

const { body, validationResult } = require("express-validator");

const rateLimit = require("express-rate-limit");
const userRouter = express.Router();

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minutes
  max: 5,
  message: "Too many requests to this endpoint, please try again later.",
});

// 1. Static Routes First
userRouter.get("/", getUser);
userRouter.get("/authenticated", auth, getAuthenticatedUser);
userRouter.get("/simulate", runSImulation); // Now this will be caught first

// 2. Dynamic Routes Last
userRouter.get("/:id", getUserById);

// 3. Post/Put/Delete
userRouter.post(
  "/",
  [
    body("email")
      .isEmail()
      .withMessage("Invalid email format")
      .normalizeEmail(),

    body("name").notEmpty().withMessage("Name is required").trim().escape(),

    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
  ],
  createUser,
);

userRouter.post("/login", limiter, loginUser);
userRouter.put("/:id", updateUser);
userRouter.delete("/:id", deleteUser);

module.exports = userRouter;
