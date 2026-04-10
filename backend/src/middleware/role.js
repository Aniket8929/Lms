/**
 * Authorization middleware to check user roles
 * Restricts access to endpoints based on user role
 * @param {...string} allowedRoles - Roles that are allowed to access the endpoint
 */
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      const userRole = req.user?.role;

      if (!userRole || !allowedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: `Access denied. Required role(s): ${allowedRoles.join(", ")}`
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Authorization error"
      });
    }
  };
};