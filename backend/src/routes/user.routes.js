import { Router } from "express";
import { getAllUsers, getUserById } from "../controllers/user.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.use(protect);

router.get("/", getAllUsers);
router.get("/:id", getUserById);

export default router;
