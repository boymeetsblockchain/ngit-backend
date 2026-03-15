const User = require("../../models/users/user.model");

const getUser = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "An error occurred while fetching users" });
  }
};

const getUserById = (req, res) => {
  res.send("User route with id: " + req.params.id);
};

const createUser = (req, res) => {
  res.send("User route for creating a user");
};

const updateUser = (req, res) => {
  res.send("User route for updating a user with id: " + req.params.id);
};

module.exports = {
  getUser,
  getUserById,
  createUser,
  updateUser,
};
