import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import User from "./models/user.model.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/student_demo_db";

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- DATABASE CONNECTION ---
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ Successfully connected to MongoDB"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// --- API ROUTES ---

// 1. Home Route - Instruction for students
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Student MongoDB Demo API! 🚀",
    endpoints: {
      getAllUsers: "GET /api/users",
      getOneUser: "GET /api/users/:id",
      createUser: "POST /api/users",
      updateUser: "PUT /api/users/:id",
      deleteUser: "DELETE /api/users/:id",
    },
    tip: "Make sure your MongoDB server is running!",
  });
});

// 2. READ ALL - Fetch all users
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
});

// 3. READ ONE - Fetch user by ID
app.get("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error: error.message });
  }
});

// 4. CREATE - Add a new user
app.post("/api/users", async (req, res) => {
  try {
    const { name, email, age, status, avatar } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const newUser = new User({ name, email, age, status, avatar });
    const savedUser = await newUser.save();

    res.status(201).json({
      message: "User created successfully! 🎉",
      user: savedUser
    });
  } catch (error) {
    res.status(400).json({ message: "Error creating user", error: error.message });
  }
});

// 5. UPDATE - Update user by ID
app.put("/api/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedUser) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      message: "User updated successfully! 🛠️",
      user: updatedUser
    });
  } catch (error) {
    res.status(400).json({ message: "Error updating user", error: error.message });
  }
});

// 6. DELETE - Remove user by ID
app.delete("/api/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      message: "User deleted successfully! 🗑️",
      user: deletedUser
    });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on: http://localhost:${PORT}`);
});
