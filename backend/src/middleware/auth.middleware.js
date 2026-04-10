import jwt from "jsonwebtoken";

/**
 * Authentication middleware to verify JWT token
 * Extracts token from cookies and validates it
 */
const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied, authentication token missing"
      });
    }

    jwt.verify(token, process.env.JWT_SECRET, (error, user) => {
      if (error) {
        return res.status(403).json({
          success: false,
          message: "Invalid or expired token"
        });
      }

      req.user = user;
      next();
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Authentication error"
    });
  }
};

export default authMiddleware;