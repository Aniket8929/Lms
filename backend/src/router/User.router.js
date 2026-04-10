import { Router } from "express";
import { profile } from "../controller/User.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = Router();

/**
 * GET /api/v1/user/profile
 * Get user profile (must be authenticated)
 */
router.get("/profile", authMiddleware, profile);

export default router;

