import Enrollment from "../model/Enrollment.model.js";
import Course from "../model/course.model.js";
import sendResponse from "../lib/sendResponse.js";

/**
 * Enroll a student in a course
 * POST /api/v1/enroll
 */
export const enrollCourse = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.body;

    if (!courseId) {
      return sendResponse(res, 400, false, "Course ID is required", null);
    }

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return sendResponse(res, 404, false, "Course not found", null);
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      user: userId,
      course: courseId,
    });

    if (existingEnrollment) {
      return sendResponse(res, 409, false, "You are already enrolled in this course", null);
    }

    // Create enrollment
    const enrollment = await Enrollment.create({
      user: userId,
      course: courseId,
    });

    sendResponse(res, 201, true, "Enrolled in course successfully", enrollment);
  } catch (error) {
    console.error("Enroll course error:", error);
    sendResponse(res, 500, false, "Failed to enroll in course", error.message);
  }
};

/**
 * Get all enrolled courses for the current user
 * GET /api/v1/enroll/my-courses
 */
export const getMyCourses = async (req, res) => {
  try {
    const userId = req.user.id;
    const enrollments = await Enrollment.find({ user: userId })
      .populate("course")
      .populate("user", "username email");

    sendResponse(res, 200, true, "Enrolled courses fetched successfully", enrollments);
  } catch (error) {
    console.error("Get my courses error:", error);
    sendResponse(res, 500, false, "Failed to fetch enrolled courses", error.message);
  }
};

/**
 * Check if user is enrolled in a course
 * GET /api/v1/enroll/check/:courseId
 */
export const checkEnrollment = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.params;

    const enrollment = await Enrollment.findOne({
      user: userId,
      course: courseId,
    });

    sendResponse(res, 200, true, "Enrollment status retrieved", {
      isEnrolled: !!enrollment,
    });
  } catch (error) {
    console.error("Check enrollment error:", error);
    sendResponse(res, 500, false, "Failed to check enrollment", error.message);
  }
};

/**
 * Unenroll a student from a course
 * DELETE /api/v1/enroll/:courseId
 */
export const unenrollCourse = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.params;

    const enrollment = await Enrollment.findOneAndDelete({
      user: userId,
      course: courseId,
    });

    if (!enrollment) {
      return sendResponse(res, 404, false, "Enrollment not found", null);
    }

    sendResponse(res, 200, true, "Unenrolled from course successfully", null);
  } catch (error) {
    console.error("Unenroll course error:", error);
    sendResponse(res, 500, false, "Failed to unenroll from course", error.message);
  }
};