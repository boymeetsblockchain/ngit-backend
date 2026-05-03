const express = require("express");
// const userController = require("../../controllers/user/user.controller");
const {
  getUser,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
  getAuthenticatedUser,
  runSImulation,
} = require("../../controllers/user/user.controller");

const auth = require("../../middlewares/auth.middleware");

const userRouter = express.Router();

userRouter.get("/", getUser);

// authenticated routes

userRouter.get("/authenticated", auth, getAuthenticatedUser);

userRouter.get("/:id", getUserById);

userRouter.post("/", createUser);
userRouter.post("/login", loginUser);

userRouter.put("/:id", updateUser);

userRouter.delete("/:id", deleteUser);

userRouter.get("/simulate", auth, runSImulation);

module.exports = userRouter;
