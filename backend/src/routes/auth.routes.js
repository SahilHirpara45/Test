import { Router } from "express";
import { register, login, logout, getMe } from "../controllers/auth.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import handleUpload from "../middleware/upload.middleware.js";

const router = Router();

// Public routes
router.post("/register", handleUpload, register);
router.post("/login", login);

// Protected routes
router.post("/logout", protect, logout);
router.get("/me", protect, getMe);

export default router;
