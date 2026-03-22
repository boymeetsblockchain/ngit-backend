const jwt = require("jsonwebtoken");
const User = require("../models/users/user.model");

const auth = async (req, res, next) => {
  let token;

  token =
    req.headers.token ||
    req.headers["authorization"]?.split(" ")[1] ||
    req.cookies?.token;
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      console.log(decoded);
      req.user = await User.findById(decoded.userId).select("-password");

      next();
    } catch (error) {
      console.error(error);
      res.status(401);
      throw new Error("Not authorized, token failed");
    }
  } else {
    res.status(401);
    throw new Error("Not authorized, no token");
  }
};

module.exports = auth;
