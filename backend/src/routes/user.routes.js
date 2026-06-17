import express from "express";
import { registerUser, getUserByEmail, authenticateUser} from "../controllers/user.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/get-user", getUserByEmail);
router.get("/authenticate", authMiddleware, authenticateUser);

export default router;
