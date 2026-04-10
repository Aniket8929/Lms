import sendResponse from "../lib/sendResponse.js";
import User from "../model/user.model.js";

/**
 * Get user profile
 * GET /api/v1/user/profile
 */
export const profile = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return sendResponse(res, 404, false, "User not found", null);
    }

    sendResponse(res, 200, true, "Profile fetched successfully", {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error("Get profile error:", error);
    sendResponse(res, 500, false, "Failed to fetch profile", error.message);
  }
};
