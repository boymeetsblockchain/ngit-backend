const express = require("express");
// const userController = require("../../controllers/user/user.controller");
const {
  getUser,
  getUserById,
  createUser,
  updateUser,
} = require("../../controllers/user/user.controller");

const userRouter = express.Router();

userRouter.get("/", getUser);

userRouter.get("/:id", getUserById);

userRouter.post("/", createUser);

userRouter.put("/:id", updateUser);

module.exports = userRouter;
