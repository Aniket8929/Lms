import express from "express";
import {
  enrollCourse,
  getMyCourses,
  checkEnrollment,
  unenrollCourse,
} from "../controller/enrollmentController.js";
import authMiddleware from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.js";

const router = express.Router();

/**
 * POST /api/v1/enroll
 * Enroll in a course (student only)
 */
router.post("/", authMiddleware, authorizeRoles("student"), enrollCourse);

/**
 * GET /api/v1/enroll/my-courses
 * Get all enrolled courses for the current user
 */
router.get("/my-courses", authMiddleware, authorizeRoles("student"), getMyCourses);

/**
 * GET /api/v1/enroll/check/:courseId
 * Check if user is enrolled in a course
 */
router.get("/check/:courseId", authMiddleware, authorizeRoles("student"), checkEnrollment);

/**
 * DELETE /api/v1/enroll/:courseId
 * Unenroll from a course
 */
router.delete("/:courseId", authMiddleware, authorizeRoles("student"), unenrollCourse);

export default router;
