import express from "express";
import {
  createCourse,
  getCourses,
  getCourse,
  deleteCourse,
} from "../controller/courseController.js";
import authMiddleware from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.js";

const router = express.Router();

/**
 * POST /api/v1/courses
 * Create a new course (instructor only)
 */
router.post("/", authMiddleware, authorizeRoles("instructor"), createCourse);

/**
 * GET /api/v1/courses
 * Get all courses
 */
router.get("/", getCourses);

/**
 * GET /api/v1/courses/:id
 * Get a single course by ID
 */
router.get("/:id", getCourse);

/**
 * DELETE /api/v1/courses/:id
 * Delete a course (instructor only)
 */
router.delete("/:id", authMiddleware, authorizeRoles("instructor"), deleteCourse);

export default router;

