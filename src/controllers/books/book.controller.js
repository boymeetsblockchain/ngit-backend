const User = require("../../models/users/user.model");
const Book = require("../../models/books/book.model");

const createBook = async (req, res) => {
  const userid = req.user._id;

  console.log("=========1=========");
  if (!userid) {
    return res.status(400).json({ message: "User ID is required" });
  }

  const userExist = await User.findById(userid);

  if (!userExist) {
    return res.status(404).json({ message: "User not found" });
  }

  try {
    const { title, description, version, year } = req.body;

    if (!title || !description || !version || !year) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newBook = new Book({
      title,
      description,
      version,
      year,
      author: userid,
    });

    const savedBook = await newBook.save();

    return res.status(201).json(savedBook);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error creating book" });
  }
};

const getBooks = async (req, res) => {
  const books = await Book.find()
    .populate("author", "name email status avatar")
    .sort({ createdAt: -1 });

  return res.status(200).json(books);
};

const getBook = async (req, res) => {};

const updateBook = async (req, res) => {};

const deleteBook = async (req, res) => {};

module.exports = {
  createBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook,
};
