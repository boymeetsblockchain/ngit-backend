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

const getCourses = async (req, res) => {
  const courses = await Course.find().populate("students", "name email");
  return res.status(200).json(courses);
};

const enrollCourse = async (req, res) => {
  const courseId = req.params.courseId;
  const userId = req.user._id;

  if (!courseId) {
    return res.status(400).json({ message: "Course ID is required" });
  }

  if (!userId) {
    return res.status(400).json({ message: "User ID is required" });
  }

  try {
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const isUserAlreadyEnrolled = course.students.includes(userId);
    if (isUserAlreadyEnrolled) {
      return res
        .status(400)
        .json({ message: "User is already enrolled in this course" });
    }

    const updatedCourse = await Course.findByIdAndUpdate(
      courseId,
      { $push: { students: userId } },

      { new: true },
    );

    return res.status(200).json({
      message: "Enrolled in course successfully",
      course: updatedCourse,
    });
  } catch (error) {
    console.error("Error enrolling in course:", error);
    return res.status(400).json({ message: "Error enrolling in course" });
  }
};

const unenrollCourse = async (req, res) => {
  const { courseId } = req.params;
  const userId = req.user._id; // Mongoose ObjectIds work fine in queries

  try {
    // 1. Find the course
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // 2. Check enrollment safely
    // ObjectIds must be compared using the .equals() method
    const isUserAlreadyEnrolled = course.students.some((id) =>
      id.equals(userId),
    );

    if (!isUserAlreadyEnrolled) {
      return res
        .status(400)
        .json({ message: "User is not enrolled in this course" });
    }

    // 3. Use findByIdAndUpdate with $pull
    const updatedCourse = await Course.findByIdAndUpdate(
      courseId,
      { $pull: { students: userId } }, // $pull removes the specific ID from the array
      { new: true },
    );

    return res.status(200).json({
      message: "Unenrolled from course successfully",
      course: updatedCourse,
    });
  } catch (error) {
    console.error("Error unenrolling from course:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createCourse,
  getCourses,

  enrollCourse,
  unenrollCourse,
};
