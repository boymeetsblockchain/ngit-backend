# MongoDB Express CRUD Demo 🚀

This is a simple Node.js/Express application demonstrating how to connect to **MongoDB** using **Mongoose** and perform basic CRUD (Create, Read, Update, Delete) operations.

## 📖 What Students Will Learn
- How to connect a Node.js app to MongoDB.
- How to define a **Mongoose Schema** and **Model**.
- How to use `async/await` for database operations.
- How to handle HTTP requests (GET, POST, PUT, DELETE) in Express.
- How to manage environment variables using `.env`.

## 🛠️ Prerequisites
- [Node.js](https://nodejs.org/) installed.
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally, OR a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account.

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup Environment Variables:**
   - Open the `.env` file.
   - Ensure the `MONGODB_URI` matches your local MongoDB instance or Atlas connection string.

3. **Run the server:**
   ```bash
   # Using nodemon for development (auto-restarts on save)
   npm run dev
   
   # Or using standard node
   npm start
   ```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET** | `/` | API Information & Status |
| **GET** | `/api/users` | Get all users |
| **GET** | `/api/users/:id` | Get a specific user by ID |
| **POST** | `/api/users` | Create a new user (requires JSON body) |
| **PUT** | `/api/users/:id` | Update a user by ID (requires JSON body) |
| **DELETE** | `/api/users/:id` | Delete a user by ID |

## 📝 Sample JSON Body for POST/PUT
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "age": 25,
  "status": "active"
}
```

## 📂 Project Structure
- `index.js`: Main server file with routes and DB connection logic.
- `models/user.model.js`: Mongoose schema for the "User" collection.
- `.env`: Configuration file for sensitive data like DB URIs.
