import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../model/user.model.js";
import sendResponse from "../lib/sendResponse.js";

/**
 * Register a new user
 * POST /api/v1/auth/register
 */
export const register = async (req, res) => {
  try {
    const { username, password, email, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendResponse(res, 400, false, "User already exists", null);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { username, password: hashedPassword, email, role };
    const user = await User.create(newUser);

    if (!user) {
      return sendResponse(res, 500, false, "Failed to create user", null);
    }

    sendResponse(res, 201, true, "User registered successfully", {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error("Register error:", error);
    if (error.code === 11000) {
      return sendResponse(res, 409, false, "Username or email already exists", null);
    }
    sendResponse(res, 500, false, "Internal server error", error.message);
  }
};

/**
 * Login user
 * POST /api/v1/auth/login
 */
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username }).select("+password");
    if (!user) {
      return sendResponse(res, 401, false, "Invalid credentials", null);
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return sendResponse(res, 401, false, "Invalid credentials", null);
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    sendResponse(res, 200, true, "Login successful", {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    sendResponse(res, 500, false, "Internal server error", error.message);
  }
};

/**
 * Logout user
 * POST /api/v1/auth/logout
 */
export const logout = (req, res) => {
  res.clearCookie("token");
  sendResponse(res, 200, true, "Logout successful", null);
};