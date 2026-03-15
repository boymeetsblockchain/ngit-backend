const express = require("express");
const userRouter = require("./routes/users/user.route");
const dotenv = require("dotenv");
const connectDB = require("./db");
dotenv.config();

const PORT = process.env.PORT;

const app = express();

// routes
app.use("/api/v1/users", userRouter);

// routes
app.use("/api/v1/users", userRouter);

app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server is running on port ${PORT}`);
});
