const express = require("express");
const userRouter = require("./routes/users/user.route");
const bookRouter = require("./routes/books/book.route");
const ticketRouter = require("./routes/tickets/tickets.route");
const courseRouter = require("./routes/courses/course.route");
const dotenv = require("dotenv");
const connectDB = require("./db");
const errorHandler = require("./middlewares/error");
const { fetchFromApi, fetchFromApiWithAxios } = require("./utils/api");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
dotenv.config();

const PORT = process.env.PORT;

const app = express();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: "Too many requests from this IP, please try again after 15 minutes",
  standardHeaders: true,
  legacyHeaders: false,
});

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(limiter);
// app.use(helmet());

// routes
app.use("/api/v1/users", userRouter);
app.use("/api/v1/books", bookRouter);
app.use("/api/v1/tickets", ticketRouter);
app.use("/api/v1/courses", courseRouter);

app.get("/test-400", (req, res, next) => {
  const err = new Error("Custom Bad Request");
  err.statusCode = 400;
  next(err);
});

app.get("/test-external-api", async (req, res, next) => {
  try {
    const data = await fetchFromApi();
    res.json(data);
  } catch (error) {
    console.error("Error fetching from external API:", error);
    next(error);
  }
});
app.get("/test-external-api-axios", async (req, res, next) => {
  try {
    const data = await fetchFromApiWithAxios();
    res.json(data);
  } catch (error) {
    console.error("Error fetching from external API:", error);
    next(error);
  }
});

app.get("/test-500", (req, res, next) => {
  console.log(req);
  // return res.send(req);
  // throw new Error("Boom! Something crashed.");
  return res.send("Test 500");
});

app.use(errorHandler);

app.listen(PORT, async (req, res) => {
  // console.log(req.headers);
  await connectDB();
  console.log(`Server is running on port ${PORT}`);
});

// jest
