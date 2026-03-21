const express = require("express");
const userRouter = require("./routes/users/user.route");
const dotenv = require("dotenv");
const connectDB = require("./db");
const errorHandler = require("./middlewares/error");
dotenv.config();

const PORT = process.env.PORT;

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(errorHandler);

app.use("/api/v1/users", userRouter);

app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server is running on port ${PORT}`);
});
