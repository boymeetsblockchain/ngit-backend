import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/user.model.js";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/student_demo_db";

const sampleUsers = [
    {
        name: "John Doe",
        email: "john@example.com",
        age: 28,
        status: "active",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    },
    {
        name: "Alice Smith",
        email: "alice@example.com",
        age: 24,
        status: "active",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
    },
    {
        name: "Bob Johnson",
        email: "bob@example.com",
        age: 32,
        status: "inactive",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
    },
];

const seedDatabase = async () => {
    try {
        console.log("Connecting to MongoDB...");
        await mongoose.connect(MONGODB_URI);

        console.log("Clearing existing users...");
        await User.deleteMany({});

        console.log("Seeding sample data...");
        await User.insertMany(sampleUsers);

        console.log("✅ Database seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("❌ Seeding error:", error.message);
        process.exit(1);
    }
};

seedDatabase();
