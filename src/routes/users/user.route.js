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
const userRouter = express.Router();

// 1. Static Routes First
userRouter.get("/", getUser);
userRouter.get("/authenticated", auth, getAuthenticatedUser);
userRouter.get("/simulate", runSImulation); // Now this will be caught first

// 2. Dynamic Routes Last
userRouter.get("/:id", getUserById);

// 3. Post/Put/Delete
userRouter.post("/", createUser);
userRouter.post("/login", loginUser);
userRouter.put("/:id", updateUser);
userRouter.delete("/:id", deleteUser);

module.exports = userRouter;
