const Course = require("../../models/courses/course.model");
const User = require("../../models/users/user.model");

const createCourse = async (req, res) => {
  const userId = req.user._id;
  const { title, courseBooks } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Course title is required" });
  }

  const isAnArray = Array.isArray(courseBooks);

  if (courseBooks && !isAnArray) {
    return res
      .status(400)
      .json({ message: "courseBooks must be an array of strings" });
  }

  try {
    const newCourse = new Course({
      title,
      courseBooks: courseBooks || [],
      students: [userId], // Enroll the creator as the first student
    });
    await newCourse.save();

    return res
      .status(201)
      .json({ message: "Course created successfully", course: newCourse });
  } catch (error) {
    console.error("Error creating course:", error);
    return res.status(400).json({ message: "Error creating course" });
  }
};

const getCourses = async (req, res) => {};

const enrollCourse = async (req, res) => {};

const unenrollCourse = async (req, res) => {};

module.exports = {
  createCourse,
  getCourses,

  enrollCourse,
  unenrollCourse,
};
