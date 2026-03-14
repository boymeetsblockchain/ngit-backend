const express = require("express");
const userRouter = require("./routes/users/user.route");
const dotenv = require("dotenv");
dotenv.config();

const PORT = process.env.PORT;

console.log(PORT);

const app = express();

// routes
app.use("/api/v1/users", userRouter);

app.listen(PORT, () => {
  console.log("served is ready to go");
});
