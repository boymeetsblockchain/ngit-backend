const express = require("express");

const userRouter = express.Router();

userRouter.get("/", (req, res) => {
  res.send("Users route");
});

userRouter.get("/:id", (req, res) => {
  res.send("User route with id: " + req.params.id);
});

module.exports = userRouter;
