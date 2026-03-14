const getUser = (req, res) => {
  res.send("Users route");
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
