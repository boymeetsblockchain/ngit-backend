const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  courseBooks: [{ type: String }],
  students: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Many Students (Users)
    },
  ],
});

const Course = mongoose.model("Course", courseSchema);

module.exports = Course;
