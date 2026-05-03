const bcrypt = require("bcryptjs");
const User = require("../../models/users/user.model");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv").config();
const JWT_TOKEN = process.env.JWT_TOKEN || "eheeewhwwjhhdud";
const saltRounds = 10;
const hashedDataFunction = require("../../utils/data");
const generateSecureImageAccess = require("../../utils/aws");

const getUser = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "An error occurred while fetching users" });
  }
};

const getUserById = async (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
      res.status(400).json({ error: "User ID is required" });
      return;
    }

    const user = await User.findById(id);

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    } else {
      res.json(user);
    }
  } catch (error) {
    console.error("Error fetching user by ID:", error);
    res
      .status(500)
      .json({ error: "An error occurred while fetching the user" });
  }
};

const createUser = async (req, res) => {
  try {
    const { name, email, age, password, imageUrl, authToken } = req.body;
    console.log(req.body);

    if (age < 0 || age > 120) {
      res.status(400).json({ error: "Age must be between 0 and 120" });
      return;
    }

    if (password < 6) {
      res
        .status(400)
        .json({ error: "Password must be at least 6 characters long" });
      return;
    }

    const { hashedPassword, hashedAuthToken, hashedImageUrl } =
      await hashedDataFunction(password, authToken, imageUrl);

    console.log("Hashed Password:", hashedPassword);
    console.log("Hashed Auth Token:", hashedAuthToken);
    console.log("Hashed Image URL:", hashedImageUrl);

    // http://localhost:3000/api/v1/users/login

    // u2yy24u24u4ui4244248939

    const userEmailExist = await User.findOne({ email });

    if (userEmailExist) {
      res.status(400).json({ error: "Email already exists" });
      return;
    }

    const newUser = new User({
      name,
      email,
      age,
      password: hashedPassword,
      imageUrl: hashedImageUrl,
      authToken: hashedAuthToken,
    });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    console.error("Error creating user:", error);
    res
      .status(500)
      .json({ error: "An error occurred while creating the user" });
  }
};

const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      res.status(400).json({ error: "User ID is required" });
      return;
    }

    const user = await User.findOneAndUpdate({ _id: id }, req.body, {
      new: true,
    });

    return res.json(user);
  } catch (error) {
    console.error("Error updating user:", error);
    res
      .status(500)
      .json({ error: "An error occurred while updating the user" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
      res.status(400).json({ error: "User ID is required" });
      return;
    }

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      res.status(404).json({ error: "User not found" });
      return;
    } else {
      res.json({ message: "User deleted successfully" });
    }
  } catch (error) {
    console.error("Error deleting user:", error);
    res
      .status(500)
      .json({ error: "An error occurred while deleting the user" });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const userEmailExist = await User.findOne({ email });

    if (!userEmailExist) {
      res.status(400).json({ error: "User doesn't exist" });

      return;
    }

    if (password < 6) {
      res
        .status(400)
        .json({ error: "Password must be at least 6 characters long" });
      return;
    }

    const comparePassword = await bcrypt.compare(
      password,
      userEmailExist.password,
    );

    if (!comparePassword) {
      res.status(401).json({
        message: "Invalid credentials",
      });
      return;
    }

    let token;

    if (userEmailExist && comparePassword) {
      token = jwt.sign({ userId: userEmailExist._id }, JWT_TOKEN, {
        expiresIn: "1h",
      });
    }

    console.log(token);
    res.status(200).json({
      message: "User Logged in Successfully",
      token,
    });
  } catch (error) {
    console.error("Error Logining user:", error);
    res
      .status(500)
      .json({ error: "An error occurred while logining the user" });
  }
};

const getAuthenticatedUser = async (req, res) => {
  // const user = await User.findById(req.user._id);
  return res.status(200).json(req.user);
};

const readImageAuthenticated = async (accessSignature, publicUrl) => {
  try {
    const isValidSignature = await bcrypt.compare(publicUrl, accessSignature);

    console.log("Access Signature:", accessSignature);
    console.log("Public URL:", publicUrl);
    console.log("Is Valid Signature:", isValidSignature);
    if (isValidSignature) {
      return {
        status: 200,
        message: "Access Granted",
        data: {
          imageStream: `[Binary Data for ${publicUrl}]`, // Simulated binary data
          metadata: { size: "2MB", type: "image/jpeg" },
        },
      };
    } else {
      return {
        status: 403,
        message: "Access Denied",
      };
    }
  } catch (error) {
    return {
      status: 500,
      message: "An error occurred while validating access",
      error: error.message,
    };
  }
};

const runSImulation = async (req, res) => {
  const imageUrl = "https://example.com/image.jpg";

  const { publicUrl, accessSignature } =
    await generateSecureImageAccess(imageUrl);

  const accessResult = await readImageAuthenticated(accessSignature, publicUrl);

  res.status(accessResult.status).json({
    message: accessResult.message,
    data: accessResult.data,
  });
};

module.exports = {
  getUser,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
  getAuthenticatedUser,
  runSImulation,
};
