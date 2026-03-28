const mongoose = require("mongoose");

// relationship between user and book is one to many, one user can have many books but one book can only have one author (user)

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    version: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    // Reference to the User model
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

const Book = mongoose.model("Book", bookSchema);
module.exports = Book;
