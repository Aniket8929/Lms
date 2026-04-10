import { Router } from "express";
import { login, register, logout } from "../controller/auth.controller.js";

const router = Router();

/**
 * POST /api/v1/auth/register
 * Register a new user
 */
router.post("/register", register);

/**
 * POST /api/v1/auth/login
 * Login user
 */
router.post("/login", login);

/**
 * POST /api/v1/auth/logout
 * Logout user
 */
router.post("/logout", logout);

export default router;
