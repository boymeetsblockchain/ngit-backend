import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    age: {
      type: Number,
      min: [0, "Age cannot be negative"],
      max: [120, "Age cannot be greater than 120"],
    },
    status: {
      type: String,
      enum: ["active", "inactive", "pending", "banned"],
      default: "active",
    },
    avatar: {
      type: String,
      default: "https://api.dicebear.com/7.x/avataaars/svg?seed=user",
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;

const user = {
  id: "hjsbhjdjhdjidhjdhjd",
  name: "John Doe",
  email: "test@gmail.com",
  age: 30,
  status: "active",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=user",
  createdAt: new Date(),
  updatedAt: new Date(),
};
