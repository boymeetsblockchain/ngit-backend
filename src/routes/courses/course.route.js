const express = require("express");
const {
  createCourse,
  getCourses,
  enrollCourse,
  unenrollCourse,
} = require("../../controllers/courses/course.controller");

const authMiddleware = require("../../middlewares/auth.middleware");

const router = express.Router();

router.post("/", authMiddleware, createCourse);
router.get("/", getCourses);
router.post("/:courseId/enroll", enrollCourse);
router.post("/:courseId/unenroll", unenrollCourse);

module.exports = router;
