const express = require("express");
const router = express.Router();
const auth = require("../../middlewares/auth.middleware");
const {
  createBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook,
} = require("../../controllers/books/book.controller");

// controllers

router.post("/", auth, createBook);
router.get("/", getBooks);
router.get("/protected", auth, getBooks);
router.get("/:id", getBook);
router.put("/:id", auth, updateBook);
router.delete("/:id", auth, deleteBook);

module.exports = router;
