import Course from "../model/course.model.js";
import sendResponse from "../lib/sendResponse.js";

/**
 * Create a new course
 * POST /api/v1/courses
 * Only instructors can create courses
 */
export const createCourse = async (req, res) => {
  try {
    const userId = req.user.id;
    const { title, description, price, thumbnail } = req.body;

    // Validation
    if (!title || !description || !price) {
      return sendResponse(res, 400, false, "Title, description, and price are required", null);
    }

    const course = await Course.create({
      title,
      description,
      price,
      thumbnail,
      instructor: userId,
    });

    sendResponse(res, 201, true, "Course created successfully", course);
  } catch (error) {
    console.error("Create course error:", error);
    sendResponse(res, 500, false, "Failed to create course", error.message);
  }
};

/**
 * Get all courses with instructor details
 * GET /api/v1/courses
 */
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find({}).populate("instructor", "username email");
    sendResponse(res, 200, true, "Courses fetched successfully", courses);
  } catch (error) {
    console.error("Get courses error:", error);
    sendResponse(res, 500, false, "Failed to fetch courses", error.message);
  }
};

/**
 * Get a single course by ID
 * GET /api/v1/courses/:id
 */
export const getCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await Course.findById(id).populate("instructor", "username email");

    if (!course) {
      return sendResponse(res, 404, false, "Course not found", null);
    }

    sendResponse(res, 200, true, "Course fetched successfully", course);
  } catch (error) {
    console.error("Get course error:", error);
    sendResponse(res, 500, false, "Failed to fetch course", error.message);
  }
};

/**
 * Delete a course
 * DELETE /api/v1/courses/:id
 * Only the course instructor can delete
 */
export const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const course = await Course.findById(id);

    if (!course) {
      return sendResponse(res, 404, false, "Course not found", null);
    }

    if (course.instructor.toString() !== userId) {
      return sendResponse(res, 403, false, "You are not authorized to delete this course", null);
    }

    await Course.findByIdAndDelete(id);

    sendResponse(res, 200, true, "Course deleted successfully", null);
  } catch (error) {
    console.error("Delete course error:", error);
    sendResponse(res, 500, false, "Failed to delete course", error.message);
  }
};